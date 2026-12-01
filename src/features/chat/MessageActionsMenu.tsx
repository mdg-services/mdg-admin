import { CheckCircle2, Copy, Download, Info, Reply, Sparkles, Trash2, Undo2 } from 'lucide-react';
import * as React from 'react';

import { Portal } from '@/components/ui/Portal';
import { Sheet } from '@/components/ui/Sheet';
import { useToast } from '@/components/ui/Toast';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useOverlayEntry } from '@/hooks/useOverlayStack';
import { isAnswerableMessage } from '@/lib/chatAsk';
import { copyText } from '@/lib/clipboard';
import { cn } from '@/lib/cn';
import { downloadAttachment } from '@/lib/downloadAttachment';
import type { Attachment, Message } from '@dk/shared';
import { QUICK_REACTIONS } from '@dk/shared';

/** Viewport point the menu opens at (chevron corner, cursor, or press point). */
export interface MenuAnchor {
  x: number;
  y: number;
}

interface MessageActionsMenuProps {
  message: Message;
  anchor: MenuAnchor;
  currentUserId: string;
  onReply: (message: Message) => void;
  onToggleReaction: (message: Message, emoji: string) => void;
  onOpenInfo: (message: Message) => void;
  /**
   * Mark a dealer's picture or file received for one of their open requests
   * (ADR 0019). Optional: a surface that cannot act on requests omits both and
   * the two rows are not drawn.
   */
  onMarkReceived?: (message: Message) => void;
  /** Send a dealer's answer back with a reason. Paired with `onMarkReceived`. */
  onSendBack?: (message: Message) => void;
  /** Delete the message for everyone. Passed only to a super admin; absent, the row is not drawn. */
  onDelete?: (message: Message) => void;
  /**
   * Have the AI answer this dealer message now, optionally with an instruction only the
   * team sees. Drawn on a dealer's message only; absent, the row is not drawn.
   */
  onAskAi?: (message: Message) => void;
  onClose: () => void;
}

const VIEWPORT_MARGIN = 8;

function MenuRow({
  icon,
  label,
  onClick,
  danger = false,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cn(
        'flex min-h-11 w-full items-center gap-2.5 px-3 py-2 text-left text-sm hover:bg-surface-2 md:min-h-0',
        danger ? 'text-danger' : 'text-text',
      )}
    >
      <span className={cn('shrink-0', danger ? 'text-danger' : 'text-text-muted')}>{icon}</span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
    </button>
  );
}

/**
 * Message context menu. A fixed-position popover anchored to the opening point
 * at `≥ md` (unchanged), and a full-width bottom sheet below `md` so it clears
 * the thumb zone and never overflows a 360px screen (§3.3).
 */
export function MessageActionsMenu({
  message,
  anchor,
  currentUserId,
  onReply,
  onToggleReaction,
  onOpenInfo,
  onMarkReceived,
  onSendBack,
  onDelete,
  onAskAi,
  onClose,
}: MessageActionsMenuProps) {
  const toast = useToast();
  const isMd = useMediaQuery('(min-width: 768px)');
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState<{ left: number; top: number } | null>(
    null,
  );

  // Desktop only: measure after render, then place below the anchor when it
  // fits, above otherwise, clamped inside the viewport. The mobile sheet ignores
  // the anchor.
  React.useLayoutEffect(() => {
    if (!isMd) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    let left = anchor.x;
    let top = anchor.y + 4;
    if (left + rect.width > window.innerWidth - VIEWPORT_MARGIN) {
      left = window.innerWidth - rect.width - VIEWPORT_MARGIN;
    }
    if (top + rect.height > window.innerHeight - VIEWPORT_MARGIN) {
      top = anchor.y - rect.height - 4;
    }
    setPos({
      left: Math.max(VIEWPORT_MARGIN, left),
      top: Math.max(VIEWPORT_MARGIN, top),
    });
  }, [anchor.x, anchor.y, message.id, isMd]);

  // The desktop popover is an entry on the shared overlay stack, as `Menu`'s
  // is: Escape reaches it only while it is the top overlay, and any history
  // navigation closes it (`dismissOnPop`), since it is anchored to a view that
  // has gone. Below md the `Sheet` registers itself instead.
  useOverlayEntry(isMd, onClose, { dismissOnPop: true });

  // Desktop only. Below md the shared `Sheet` owns dismissal — backdrop
  // pointerdown, Escape and Back — and a document-level pointerdown handler
  // keyed on `cardRef` (which the sheet branch no longer sets) would close the
  // sheet on the first tap *inside* it. Escape is the stack's, above.
  React.useEffect(() => {
    if (!isMd) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!cardRef.current?.contains(e.target as Node)) onClose();
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    // The popover follows the anchor, so a scroll/resize invalidates it.
    const onScroll = () => onClose();
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onClose);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onClose);
    };
  }, [onClose, isMd]);

  const isTemp = message.id.startsWith('tmp-');
  // A dealer's picture or file only — not MDG's own message, not a notice, not a
  // bare voice note. The same test decides whether the thread draws the
  // "Answer to" chip, so the menu and the chip cannot disagree.
  const canActOnAnswer = isAnswerableMessage(message);
  const ownEmoji = message.reactions?.find(
    (r) => r.userId === currentUserId,
  )?.emoji;

  // `copyText` and not the clipboard API alone: in the WebView the API is
  // often missing or refused, and its second rung (the document's own copy)
  // works exactly there.
  async function handleCopy() {
    onClose();
    if (await copyText(message.body ?? '')) toast.success('Copied');
    else toast.error('Could not copy');
  }

  async function handleDownload(attachment: Attachment) {
    onClose();
    try {
      await downloadAttachment(attachment);
    } catch {
      toast.error('Download failed');
    }
  }

  // A notice MDG's services posted (a report card, a login box, an ask) takes no
  // reaction in MDG's name. It can still be replied to: a team member quoting the box
  // or the card in their own answer ("fill the box above") is a person speaking.
  const notice = !!message.system;

  const content = (
    <>
      {!isTemp && !notice ? (
        <>
          <div className="flex items-center justify-between gap-0.5 px-2 pb-1.5 pt-1">
            {QUICK_REACTIONS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                aria-label={`React ${emoji}`}
                aria-pressed={ownEmoji === emoji}
                onClick={() => {
                  onClose();
                  onToggleReaction(message, emoji);
                }}
                className={cn(
                  'flex h-11 w-11 items-center justify-center rounded-full text-2xl hover:bg-surface-2 md:h-8 md:w-8 md:text-lg',
                  ownEmoji === emoji && 'bg-brand-soft ring-1 ring-brand',
                )}
              >
                {emoji}
              </button>
            ))}
          </div>
          <div className="my-1 border-t border-border" />
        </>
      ) : null}
      {!isTemp ? (
        <MenuRow
          icon={<Reply width={15} height={15} strokeWidth={1.75} />}
          label="Reply"
          onClick={() => {
            onClose();
            onReply(message);
          }}
        />
      ) : null}
      {message.body ? (
        <MenuRow
          icon={<Copy width={15} height={15} strokeWidth={1.75} />}
          label="Copy"
          onClick={() => void handleCopy()}
        />
      ) : null}
      {message.attachments.map((a) => (
        <MenuRow
          key={a.storageKey}
          icon={<Download width={15} height={15} strokeWidth={1.75} />}
          label={
            message.attachments.length > 1 ? `Download ${a.filename}` : 'Download'
          }
          onClick={() => void handleDownload(a)}
        />
      ))}
      {canActOnAnswer && onMarkReceived ? (
        <MenuRow
          icon={<CheckCircle2 width={15} height={15} strokeWidth={1.75} />}
          label="Mark received…"
          onClick={() => {
            onClose();
            onMarkReceived(message);
          }}
        />
      ) : null}
      {canActOnAnswer && onSendBack ? (
        <MenuRow
          icon={<Undo2 width={15} height={15} strokeWidth={1.75} />}
          label="Send back…"
          onClick={() => {
            onClose();
            onSendBack(message);
          }}
        />
      ) : null}
      {/* A dealer's message only: MDG's own lines are never answered by the AI. */}
      {!isTemp && onAskAi && message.senderRole !== 'admin' ? (
        <MenuRow
          icon={<Sparkles width={15} height={15} strokeWidth={1.75} />}
          label="Ask AI to answer…"
          onClick={() => {
            onClose();
            onAskAi(message);
          }}
        />
      ) : null}
      {/* Every message, not only your own: a card MDG posted, a teammate's
          reply, a dealer's message — who has seen it and when. */}
      {!isTemp ? (
        <MenuRow
          icon={<Info width={15} height={15} strokeWidth={1.75} />}
          label="Message info"
          onClick={() => {
            onClose();
            onOpenInfo(message);
          }}
        />
      ) : null}
      {!isTemp && onDelete ? (
        <>
          <div className="my-1 border-t border-border" />
          <MenuRow
            danger
            icon={<Trash2 width={15} height={15} strokeWidth={1.75} />}
            label="Delete message…"
            onClick={() => {
              onClose();
              onDelete(message);
            }}
          />
        </>
      ) : null}
    </>
  );

  // Mobile: the shared bottom sheet. This used to be a hand-rolled copy of it
  // that had drifted — no `max-h-[85dvh]`, no internal scroll — so a message
  // with five attachments (one Download row each) grew past the screen and the
  // trailing "Message info" row could not be reached at all.
  if (!isMd) {
    return (
      <Sheet open onClose={onClose}>
        <div role="menu" aria-label="Message actions">
          {content}
        </div>
      </Sheet>
    );
  }

  // Desktop: anchored popover. Portalled and on the shared overlay token like
  // every other overlay, rather than a `fixed` box with a literal `z-50` inside
  // the message list: a `position: fixed` element resolves against the nearest
  // transformed ancestor, and this one was the only overlay outside the ladder.
  // The position is viewport coordinates either way, so nothing moves.
  return (
    <Portal>
      <div
        ref={cardRef}
        role="menu"
        aria-label="Message actions"
        style={{
          position: 'fixed',
          left: pos?.left ?? anchor.x,
          top: pos?.top ?? anchor.y,
          visibility: pos ? 'visible' : 'hidden',
        }}
        className="z-[var(--z-overlay)] w-60 rounded-md border border-border bg-surface py-1 shadow-md"
      >
        {content}
      </div>
    </Portal>
  );
}
