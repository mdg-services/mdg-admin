import { useMutation } from '@tanstack/react-query';

import { api } from '@/lib/api';

/** The longest instruction the server takes (`TEAM_INSTRUCTION_CHARS` in the backend). */
export const AI_INSTRUCTION_MAX = 1_000;

export interface AskAiToAnswerVars {
  conversationId: string;
  messageId: string;
  /** What the AI should do with the message. The dealer never sees it. */
  instruction?: string;
}

/** What came of the AI's turn (`RerunResult` in the backend). */
export interface AskAiToAnswerResult {
  turnId: string;
  outcome: 'ANSWERED' | 'HANDED_OFF' | 'SUPPRESSED' | 'SUPERSEDED' | string;
  reason?: string;
  outboundMessageId?: string;
  ticketId?: string;
}

/**
 * "Ask AI to answer": the AI answers one dealer message now, optionally following the
 * team's instruction. The request waits while the AI writes (a few seconds); the reply
 * itself arrives in the thread over the socket like any other message.
 */
export function useAskAiToAnswer() {
  return useMutation({
    mutationFn: (vars: AskAiToAnswerVars) =>
      api.post<AskAiToAnswerResult>(
        `/conversations/${vars.conversationId}/messages/${vars.messageId}/ai-answer`,
        vars.instruction ? { instruction: vars.instruction } : {},
      ),
  });
}

/** One plain line for the toast: what the AI did with the message. */
export function askAiOutcomeLine(r: AskAiToAnswerResult): { ok: boolean; text: string } {
  if (r.outcome === 'ANSWERED') return { ok: true, text: 'AI replied in the chat' };
  if (r.outcome === 'HANDED_OFF') {
    return {
      ok: true,
      text: r.outboundMessageId
        ? 'AI replied and passed it to the team as a ticket'
        : 'AI passed it to the team as a ticket',
    };
  }
  const why = r.reason ? NO_REPLY_WHY[r.reason] : undefined;
  return { ok: false, text: why ? `AI did not reply: ${why}` : 'AI did not reply to this message' };
}

/** Why a turn the team asked for posted nothing, for the ones that can still happen. */
const NO_REPLY_WHY: Record<string, string> = {
  guard_in: 'the message tripped the safety check',
  budget: "the AI's budget for today is used up",
  group_thread: 'the AI decided it was not for MDG',
  attachment: 'it could not read the file',
  model_error: 'the AI could not be reached, try again',
  vendor_busy: 'the AI is busy, try again in a minute',
};
