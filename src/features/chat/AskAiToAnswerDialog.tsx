import { Sparkles } from 'lucide-react';
import * as React from 'react';

import { Button } from '@/components/ui/Button';
import { Callout } from '@/components/ui/Callout';
import { Dialog } from '@/components/ui/Dialog';
import { Label } from '@/components/ui/Label';
import { Textarea } from '@/components/ui/Textarea';
import { useToast } from '@/components/ui/Toast';
import {
  AI_INSTRUCTION_MAX,
  askAiOutcomeLine,
  useAskAiToAnswer,
} from '@/hooks/api/useAskAiToAnswer';
import { ApiError } from '@/lib/api';
import type { Message } from '@dk/shared';

export interface AskAiToAnswerDialogProps {
  /** The dealer's message to answer; null keeps the dialog closed. */
  message: Message | null;
  onClose: () => void;
}

/**
 * "Ask AI to answer": the AI answers this dealer message now, so nobody has to ask the
 * dealer to send it again.
 *
 * THE INSTRUCTION IS FOR THE AI ONLY. The dealer sees MDG's reply (quoting their
 * message) and never these words: "File a complaint: UPS not working since morning"
 * becomes the AI saying the request is noted and asking only what is still missing.
 * Left empty, the AI simply answers the message as if it had just arrived.
 */
export function AskAiToAnswerDialog({ message, onClose }: AskAiToAnswerDialogProps) {
  const toast = useToast();
  const ask = useAskAiToAnswer();
  const [instruction, setInstruction] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);

  // Words typed for one message never carry over to the next.
  React.useEffect(() => {
    setInstruction('');
    setError(null);
  }, [message?.id]);

  async function handleAsk(): Promise<void> {
    if (!message) return;
    setError(null);
    try {
      const result = await ask.mutateAsync({
        conversationId: message.conversationId,
        messageId: message.id,
        ...(instruction.trim() ? { instruction: instruction.trim() } : {}),
      });
      const line = askAiOutcomeLine(result);
      if (line.ok) {
        toast.success(line.text);
        onClose();
      } else {
        setError(line.text);
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not ask the AI');
    }
  }

  const quoted = (message?.body ?? '').trim();

  return (
    <Dialog
      open={message !== null}
      onClose={ask.isPending ? () => undefined : onClose}
      size="md"
      title="Ask AI to answer"
      description="The AI replies to this message in the chat now. The dealer sees only the reply."
      footerBelow="row"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={ask.isPending}>
            Cancel
          </Button>
          <Button
            onClick={() => void handleAsk()}
            loading={ask.isPending}
            leftIcon={ask.isPending ? null : <Sparkles width={16} height={16} strokeWidth={1.75} />}
          >
            {ask.isPending ? 'AI is writing…' : 'Ask AI'}
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <blockquote className="rounded-md border-l-2 border-border bg-surface-2 px-3 py-2 text-sm text-text">
          {quoted.length > 0 ? (
            <span className="line-clamp-4 whitespace-pre-wrap">{quoted}</span>
          ) : (
            <span className="text-text-muted">A photo, file or voice note with no words</span>
          )}
        </blockquote>
        <div>
          <Label htmlFor="ask-ai-instruction">Instruction for the AI (optional)</Label>
          <Textarea
            id="ask-ai-instruction"
            value={instruction}
            rows={3}
            maxLength={AI_INSTRUCTION_MAX}
            disabled={ask.isPending}
            placeholder="e.g. File a complaint: UPS not working since this morning"
            onChange={(e) => {
              setInstruction(e.target.value);
              setError(null);
            }}
          />
          <p className="mt-1 text-xs text-text-muted">
            Only the team sees this. The AI follows it in its own words and asks the dealer only
            for what is still missing. Leave it empty to have the AI answer the message as usual.
          </p>
        </div>
        {error ? <Callout intent="warning">{error}</Callout> : null}
      </div>
    </Dialog>
  );
}
