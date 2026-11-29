import {
  type InfiniteData,
  useQueryClient,
} from '@tanstack/react-query';
import * as React from 'react';

import { conversationKey } from '@/hooks/api/useConversation';
import { withoutMessage } from '@/hooks/api/useDeleteMessage';
import { messagesKey } from '@/hooks/api/useMessages';
import { applyTranscript, type TranscriptEvent } from '@/lib/chatTranscript';
import { applyTranslated, type TranslatedEvent } from '@/lib/readerLangs';
import { applyTeamReading, type TeamReadingEvent } from '@/lib/teamReading';
import { getSocket } from '@/lib/socket';
import { useAuthStore } from '@/store/auth';
import type { Conversation, Message, MessageReaction } from '@dk/shared';

interface TypingState {
  userId: string;
  userName: string;
  at: number;
}

export function useConversationSocket(conversationId: string | null) {
  const qc = useQueryClient();
  const token = useAuthStore((s) => s.token);
  const [typing, setTyping] = React.useState<TypingState | null>(null);

  const applyReceipt = React.useCallback(
    (field: 'deliveredTo' | 'readBy' | 'notifiedTo', userId: string, ids: string[]) => {
      if (!conversationId || ids.length === 0) return;
      const idSet = new Set(ids);
      qc.setQueryData<InfiniteData<Message[]>>(
        messagesKey(conversationId),
        (curr) => {
          if (!curr) return curr;
          return {
            ...curr,
            pages: curr.pages.map((page) =>
              page.map((m) => {
                if (!idSet.has(m.id)) return m;
                const arr = m[field] ?? [];
                if (arr.includes(userId)) return m;
                return { ...m, [field]: [...arr, userId] };
              }),
            ),
          };
        },
      );
    },
    [conversationId, qc],
  );

  React.useEffect(() => {
    if (!conversationId) return;
    const socket = getSocket();
    if (!socket) return;

    socket.emit('conversation:join', conversationId);

    const onMessage = (payload: {
      message: Message;
      conversation: Conversation;
    }) => {
      if (payload.message.conversationId !== conversationId) return;
      const key = messagesKey(conversationId);
      qc.setQueryData<InfiniteData<Message[]>>(key, (curr) => {
        if (!curr) {
          return { pages: [[payload.message]], pageParams: [undefined] };
        }
        // Skip if already present (avoids duplicating optimistic + server echo).
        const exists = curr.pages.some((p) =>
          p.some((m) => m.id === payload.message.id),
        );
        if (exists) return curr;
        // If this is our own message echoing back, strip any optimistic tmp-* placeholder
        // first so the bubble doesn't appear twice (and out of order until refresh).
        const authState = useAuthStore.getState();
        const currentUserId = authState.user?.id ?? authState.admin?.id;
        const isOwnEcho =
          !!currentUserId && payload.message.senderId === currentUserId;
        const pages = isOwnEcho
          ? curr.pages.map((p) => p.filter((m) => !m.id.startsWith('tmp-')))
          : curr.pages.slice();
        const last = pages[pages.length - 1] ?? [];
        pages[pages.length - 1] = [...last, payload.message];
        return { ...curr, pages };
      });
      qc.setQueryData(conversationKey(conversationId), payload.conversation);

      // The conversation is open in the inbox, so the other party's message is
      // read on arrival.
      const authState = useAuthStore.getState();
      const currentUserId = authState.user?.id ?? authState.admin?.id;
      if (currentUserId && payload.message.senderId !== currentUserId) {
        socket.emit('read', {
          conversationId,
          messageIds: [payload.message.id],
        });
      }
    };

    // Replace the message's reaction set wholesale with the server's
    // authoritative array — idempotent, so the optimistic-toggle echo is safe.
    const onReaction = (payload: {
      conversationId: string;
      messageId: string;
      reactions: MessageReaction[];
    }) => {
      if (payload.conversationId !== conversationId) return;
      qc.setQueryData<InfiniteData<Message[]>>(
        messagesKey(conversationId),
        (curr) => {
          if (!curr) return curr;
          return {
            ...curr,
            pages: curr.pages.map((page) =>
              page.map((m) =>
                m.id === payload.messageId
                  ? { ...m, reactions: payload.reactions }
                  : m,
              ),
            ),
          };
        },
      );
    };

    // The server listened to a voice note and saved what was said on it. The open thread
    // drops a repeated `message:new` as a duplicate, so this event is the only way the
    // words reach a thread that is already showing the note. Idempotent: a repeat, or a
    // note this thread does not hold, changes nothing.
    const onTranscript = (payload: TranscriptEvent) => {
      if (payload.conversationId !== conversationId) return;
      qc.setQueryData<InfiniteData<Message[]>>(
        messagesKey(conversationId),
        (curr) => {
          if (!curr) return curr;
          const pages = applyTranscript(curr.pages, payload);
          return pages === curr.pages ? curr : { ...curr, pages };
        },
      );
    };

    // A super admin deleted a message: it leaves this open thread at once.
    const onDeleted = (payload: { conversationId: string; messageId: string }) => {
      if (payload.conversationId !== conversationId) return;
      qc.setQueryData<InfiniteData<Message[]>>(
        messagesKey(conversationId),
        (curr) => withoutMessage(curr, payload.messageId),
      );
    };

    // The server read a dealer's Odia words for the team and the English reading is ready. The
    // open thread drops a repeated `message:new` as a duplicate, so this event is how the bubble
    // learns it. Idempotent: a repeat, or a message this thread does not hold, changes nothing.
    const onTeamReading = (payload: TeamReadingEvent) => {
      if (payload.conversationId !== conversationId) return;
      qc.setQueryData<InfiniteData<Message[]>>(
        messagesKey(conversationId),
        (curr) => {
          if (!curr) return curr;
          const pages = applyTeamReading(curr.pages, payload);
          return pages === curr.pages ? curr : { ...curr, pages };
        },
      );
    };

    // The server translated words the team typed, for the readers of an optional language. The
    // message is already in the thread as typed; this puts the stored translation on it, so the
    // "Sent in Bengali as: ..." line under it appears without a reload. Idempotent: a repeat, or a
    // message this thread does not hold, changes nothing.
    const onTranslated = (payload: TranslatedEvent) => {
      if (payload.conversationId !== conversationId) return;
      qc.setQueryData<InfiniteData<Message[]>>(
        messagesKey(conversationId),
        (curr) => {
          if (!curr) return curr;
          const pages = applyTranslated(curr.pages, payload);
          return pages === curr.pages ? curr : { ...curr, pages };
        },
      );
    };

    const onTyping = (payload: {
      conversationId: string;
      userId: string;
      userName: string;
    }) => {
      if (payload.conversationId !== conversationId) return;
      setTyping({
        userId: payload.userId,
        userName: payload.userName,
        at: Date.now(),
      });
    };

    const onDelivered = (payload: {
      conversationId: string;
      userId: string;
      messageIds: string[];
    }) => {
      if (payload.conversationId !== conversationId) return;
      applyReceipt('deliveredTo', payload.userId, payload.messageIds);
    };

    // A notification for it reached the phone's push service (ADR 0040 §2).
    const onNotified = (payload: {
      conversationId: string;
      userId: string;
      messageIds: string[];
    }) => {
      if (payload.conversationId !== conversationId) return;
      applyReceipt('notifiedTo', payload.userId, payload.messageIds);
    };

    const onRead = (payload: {
      conversationId: string;
      userId: string;
      messageIds: string[];
    }) => {
      if (payload.conversationId !== conversationId) return;
      applyReceipt('deliveredTo', payload.userId, payload.messageIds);
      applyReceipt('readBy', payload.userId, payload.messageIds);
    };

    socket.on('message:new', onMessage);
    socket.on('message:reaction', onReaction);
    socket.on('message:transcript', onTranscript);
    socket.on('message:deleted', onDeleted);
    socket.on('message:teamReading', onTeamReading);
    socket.on('message:translated', onTranslated);
    socket.on('typing', onTyping);
    socket.on('delivered', onDelivered);
    socket.on('notified', onNotified);
    socket.on('read', onRead);

    return () => {
      socket.off('message:new', onMessage);
      socket.off('message:reaction', onReaction);
      socket.off('message:transcript', onTranscript);
      socket.off('message:deleted', onDeleted);
      socket.off('message:teamReading', onTeamReading);
      socket.off('message:translated', onTranslated);
      socket.off('typing', onTyping);
      socket.off('delivered', onDelivered);
      socket.off('notified', onNotified);
      socket.off('read', onRead);
      socket.emit('conversation:leave', conversationId);
    };
    // `token` is a dependency even though the effect never reads it: a token
    // change is the one event that can swap the instance `getSocket()` returns
    // out from under these listeners, and a listener on a discarded socket is
    // a thread that has silently stopped updating.
  }, [conversationId, qc, applyReceipt, token]);

  // Auto-clear typing indicator after 3s.
  React.useEffect(() => {
    if (!typing) return;
    const t = window.setTimeout(() => setTyping(null), 3000);
    return () => window.clearTimeout(t);
  }, [typing]);

  const markRead = React.useCallback(
    (messageIds: string[]) => {
      if (!conversationId || messageIds.length === 0) return;
      const socket = getSocket();
      socket?.emit('read', { conversationId, messageIds });
    },
    [conversationId],
  );

  return { typing, markRead };
}
