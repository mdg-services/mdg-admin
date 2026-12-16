import type { ConversationAiState, MessageAiMeta } from './aiFirstLine';
import type { MessageAnnouncement } from './announcement';
import type { MessageWemmisLogin } from './calibrationClaim';
import type { MessageAsk } from './chatAsk';
import type { MessageComplaint } from './complaints';
import type { DealerLang, SomeDealerWords } from './dealerLanguage';
import type { MessageDeclarations } from './declarations';
import type { MessageDsrMonthTotal } from './dsrMonthTotal';
import type { MessageDuOtpAck } from './duOtpAck';
import type { MessageFlowCard } from './flowCard';
import type { FuelOrderCard, MessageFuelIndent } from './fuelIndent';
import type { MessageMockDrill } from './mockDrill';
import type { MessageOutletDetails } from './outletDetails';
import type { MessageSetupCard } from './outletSetup';
import type { MessagePortalLogin } from './portalLogin';
import type { ReportData } from './reportData';
import type { TicketDealerView } from './ticket';
import type { UserRole } from './user';
import type { MessageWorkPermit } from './workPermits';
import type { MessageVideoList } from './yourVideos';

export type ConversationStatus = 'OPEN' | 'ASSIGNED' | 'RESOLVED';

/**
 * What kind of thread a conversation is:
 *  - 'support' : a dealer member's private thread with the MDG admin support
 *                pool — the classic 1:1 chat; `userId` is that member.
 *  - 'manager' : the manager's group thread — the manager (`userId`, a
 *                `dealer-staff`) plus EVERY owner of the dealer, together with the
 *                admin pool. Owners join as participants, not as the primary member.
 */
export type ConversationKind = 'support' | 'manager';

/**
 * A dealer-side participant of a conversation, decorated for display. The MDG
 * admin support pool is implicit and never appears in this list.
 */
export interface ConversationParticipant {
  userId: string;
  name?: string;
  role?: UserRole;
  title?: string;
}

/** Ticket priority for the admin/CRM side. Hidden from dealers. */
export type TicketPriority = 'low' | 'normal' | 'high' | 'urgent';
export const TICKET_PRIORITIES: TicketPriority[] = ['low', 'normal', 'high', 'urgent'];

/** Coarse ticket category for triage/reporting. Hidden from dealers. */
export type TicketCategory =
  | 'general'
  | 'sales'
  | 'compliance'
  | 'billing'
  | 'technical'
  | 'onboarding';
export const TICKET_CATEGORIES: TicketCategory[] = [
  'general',
  'sales',
  'compliance',
  'billing',
  'technical',
  'onboarding',
];

/**
 * Reply-SLA thresholds, in minutes since the client's oldest unanswered message.
 * A waiting client turns the ticket yellow at WARN and red at URGENT so the whole
 * support team notices. (The separate 20-minute auto-unassign is server-side.)
 */
export const TICKET_FLAG_WARN_MINUTES = 90;
export const TICKET_FLAG_URGENT_MINUTES = 180;

export type TicketFlagLevel = 'none' | 'warn' | 'urgent';

/**
 * Derive the escalation level for a waiting ticket from `awaitingReplySince`.
 * `nowMs` is the current epoch (pass `Date.now()`) so the level advances live
 * as the client keeps waiting, without needing a server round-trip.
 */
export function ticketFlagLevel(
  awaitingReplySince: string | null | undefined,
  nowMs: number,
): TicketFlagLevel {
  if (!awaitingReplySince) return 'none';
  const since = new Date(awaitingReplySince).getTime();
  if (Number.isNaN(since)) return 'none';
  const mins = (nowMs - since) / 60_000;
  if (mins >= TICKET_FLAG_URGENT_MINUTES) return 'urgent';
  if (mins >= TICKET_FLAG_WARN_MINUTES) return 'warn';
  return 'none';
}

export interface Conversation {
  id: string;
  dealerId: string;
  /**
   * The dealer's code, for the admin inbox's thread list. Populated only for
   * admin callers: a dealer already knows which outlet they are, and this rides
   * on `/conversations/mine` and every socket fan-out.
   */
  dealerCode?: string;
  /**
   * The PRIMARY member (User) this thread belongs to — the owner for a 'support'
   * thread, the manager for a 'manager' thread. Exactly one per thread (a unique
   * index enforces it); additional dealer participants live in `participantUserIds`.
   */
  userId: string;
  /** Primary member display name, populated by the API. */
  memberName?: string;
  /** Primary member role (dealer-owner / dealer-staff), populated by the API. */
  memberRole?: UserRole;
  /** Primary member display title (e.g. "Owner", "Manager"), populated by the API. */
  memberTitle?: string;
  /** Thread kind — a 1:1 support thread or the manager's group thread. Defaults 'support'. */
  kind?: ConversationKind;
  /**
   * Authoritative set of dealer-side participant user ids, INCLUDING the primary
   * `userId`. A 'support' thread has just `[userId]`; a 'manager' thread has
   * `[managerId, ...ownerIds]`. The admin pool is implicit and not listed. Backs
   * "conversations I'm a participant of" and realtime fan-out to every member.
   */
  participantUserIds?: string[];
  /** Decorated participant list (name/role/title), populated by the API for display. */
  participants?: ConversationParticipant[];
  status: ConversationStatus;
  /** Admin-only triage fields; never surfaced to dealers. */
  priority?: TicketPriority;
  category?: TicketCategory;
  assignedAdminId?: string | null;
  assignedAdminName?: string | null;
  /**
   * ISO timestamp of the client's oldest still-unanswered message, or null when
   * the client isn't waiting on a reply (last message was the support team's, or
   * the thread is resolved). Drives the reply-SLA flag colour (`ticketFlagLevel`)
   * and the server-side 20-minute auto-unassign sweep.
   */
  awaitingReplySince?: string | null;
  /**
   * Admin-only. While this is in the future the AI posts nothing in this chat:
   * a person replied (or picked it up) and is in a live conversation. Set by a
   * typed reply to now + the quiet window, never shortened by one; cleared by
   * "Let AI answer". A past value means nothing — every reader compares it with
   * the clock, so it needs no job to end it.
   */
  replyQuietUntil?: string | null;
  /** Who started the current quiet window, for "AI quiet until 4:10 pm · Asha replied". */
  replyQuietByName?: string | null;
  /**
   * True when an ASSIGNED ticket was auto-returned to the unassigned pool because
   * the assigned admin left the client waiting past the auto-unassign SLA.
   * Cleared on the next pickup, reply, or resolve.
   */
  flagged?: boolean;
  lastMessageAt?: string;
  lastMessagePreview?: string;
  /**
   * ADMIN ONLY. What an Odia dealer's last message says, in English, for the MDG team
   * (nobody on the team reads Odia). `for` is the exact `lastMessagePreview` it was made
   * from, so a newer message, which rewrites that line, makes this stale and it is simply
   * not shown. Never sent to a dealer's app.
   */
  lastMessagePreviewTeam?: { for: string; text: string };
  unreadByAdmin: boolean;
  /** Coarse "any dealer participant has unread" flag (admin-side display + legacy). */
  unreadByDealer: boolean;
  /**
   * Which dealer participants currently have unread messages. Per-participant so a
   * group thread shows unread for the manager but not an owner who's caught up.
   * The client computes its own badge from whether this includes the viewer.
   */
  unreadDealerUserIds?: string[];
  /**
   * How many messages in this thread the VIEWER has not read yet — the number
   * in the green pill on the dealer's chat list.
   *
   * Set only on the dealer's own list (`GET /conversations/mine`), counted for
   * the member who asked. Absent everywhere else, and in particular on the
   * socket's `conversation:updated`, which goes to every participant of a group
   * thread at once and so cannot carry one reader's count. A client keeps the
   * last number it knew when a payload arrives without one.
   */
  unreadCount?: number;
  /**
   * Where this thread stands with the AI first line. Absent on every thread the
   * machine has never touched, which is most of them.
   *
   * An optional block rather than a fourth `ConversationStatus` — see
   * `ConversationAiState` for the four places a fifth status would have made an
   * AI-handled thread disappear from the inbox while a dealer waited on it.
   */
  ai?: ConversationAiState;
  /**
   * Tickets on this thread: every OPEN one, plus any resolved in the last
   * seven days. The dealer's bubble reads this to show "sent to MDG / MDG is
   * looking / closed" under the message that raised it. Dealer-safe by type —
   * state and times only.
   */
  tickets?: TicketDealerView[];
  /** Open tickets on this thread. Admin inbox only. */
  openTicketCount?: number;
  createdAt: string;
  updatedAt: string;
}

export type AttachmentKind = 'image' | 'file' | 'audio';

/**
 * The fixed quick-reaction set offered by every chat UI and accepted by the
 * API (server validates against this list). One reaction per user per message.
 */
export const QUICK_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🙏'] as const;
export type QuickReaction = (typeof QUICK_REACTIONS)[number];

/** One user's emoji reaction to a message. */
export interface MessageReaction {
  userId: string;
  /** Display name, decorated by the API at read time. */
  userName?: string;
  /** Typed as string (not QuickReaction) so future emoji don't break old clients. */
  emoji: string;
  createdAt: string;
}

/**
 * Denormalized snapshot of the message a reply quotes, embedded on the reply
 * at send time (server-built) so the quote renders without a second fetch and
 * survives the original paging out.
 */
export interface MessageReplyContext {
  messageId: string;
  senderId: string;
  senderName?: string;
  /** Original body, truncated server-side to REPLY_SNIPPET_MAX chars. */
  body?: string;
  /** Kind of the original's first attachment, so the quote can show an icon. */
  attachmentKind?: AttachmentKind;
  /** Filename of the original's first attachment (file quotes). */
  attachmentName?: string;
  /** Voice-note length of the original, for a "0:42" quote label. */
  durationMs?: number;
  /** Storage key of the original's first image, for the quote thumbnail. */
  imageStorageKey?: string;
  /** Signed thumbnail URL, populated by the API at read time. */
  imageUrl?: string;
}

/**
 * One hit from searching the text of a thread
 * (`GET /conversations/:id/messages/search?q=`), newest first.
 *
 * Only the words of a message are searched — the body, never a filename or a
 * picture — the same as WhatsApp's search inside a chat.
 */
export interface MessageSearchHit {
  messageId: string;
  senderId: string;
  createdAt: string;
  /** The body around the first match, trimmed to about 140 characters. */
  snippet: string;
}

/** Tabs of the per-conversation media gallery. */
export type ConversationMediaTab = 'media' | 'docs' | 'links';
export const CONVERSATION_MEDIA_TABS: ConversationMediaTab[] = ['media', 'docs', 'links'];

/**
 * One gallery item: an attachment (media/docs tabs) or the links extracted
 * from one message's body (links tab).
 */
export interface ConversationMediaItem {
  messageId: string;
  senderId: string;
  senderName?: string;
  createdAt: string;
  /** Present for 'media' and 'docs' items. */
  attachment?: Attachment;
  /** Present for 'links' items: URLs extracted from the message body. */
  urls?: string[];
  /**
   * The message's words: on the links tab a short excerpt giving the link
   * some context; on the media and docs tabs the caption sent with the file.
   */
  bodySnippet?: string;
}

export interface Attachment {
  storageKey: string;
  filename: string;
  contentType: string;
  size: number;
  kind: AttachmentKind;
  /**
   * Length of the clip in milliseconds. Set for `audio` attachments (voice
   * notes), and for a video MDG sends (a `file` whose `contentType` is
   * `video/*`), so the UI can show the duration before playback.
   */
  durationMs?: number;
  /**
   * Where a guide video should start playing, in seconds: the chapter the chat
   * assistant matched to the question (video library). Absent = the beginning.
   */
  startSec?: number;
  /**
   * What a voice note says, written down once MDG's first line has listened to it.
   * Set only on an `audio` attachment, only after the note was understood, and
   * never sent by a client. Both apps draw it under the player (small, muted;
   * hi "लिखा हुआ" / en "Transcript"); until it is saved the bubble has none.
   */
  transcript?: string;
  /**
   * ADMIN ONLY. A MACHINE TRANSLATION, into English, of `transcript` when the dealer spoke a
   * language the MDG team cannot read (Odia): `transcript` stays exactly what was heard. `from`
   * is the language it was spoken in. Shown under the player labelled "Translated", with the
   * original one tap away; never sent to a dealer's app (`Message.teamReading` is the same thing
   * for typed words).
   */
  transcriptTeam?: { en: string; from: DealerLang };
  /** Signed download URL, populated by the API when returning messages. */
  url?: string;
}

/**
 * What a report message is about (ADR 0055). A report is a card or notice MDG sends
 * that the dealer reads rather than answers: the Today page lists the newest of each
 * kind, and in the chat the message is words only with a button to Today.
 */
export const REPORT_KINDS = [
  'dsr_sales',
  'dsr_variation',
  'credit_dod',
  'water_ingress',
  'ro_supply',
  'stock_check',
  'load_plan',
  'tanker_density',
  'tt_ack',
  'fuel_order',
  'declaration_filed',
  'du_otp',
  'mock_drill',
  'ledger_watch',
  'announcement',
  // Added by ADR 0056: each had a notice or a picture with no kind before.
  'electrical_audit',
  'calibration_claim',
  'paper_expiry',
  // ADR 0063: a tank from one low point to the next.
  'tank_hisaab',
] as const;
export type ReportKind = (typeof REPORT_KINDS)[number];

/** `attention` = the dealer should look (over the limit, a missed window); `info` = nothing to judge. */
export type ReportStatus = 'ok' | 'attention' | 'info';

/**
 * The tag a sender puts on a report message. `day` is the business day the card is
 * about (YYYY-MM-DD, IST); `key` separates several cards of one kind on one day (a
 * vehicle number, an order number).
 */
export interface MessageReport {
  kind: ReportKind;
  status: ReportStatus;
  day?: string;
  key?: string;
  /**
   * The snapshot the app draws the report from (ADR 0056), set by the sender at post
   * time. Absent on every message sent before it existed: those keep their stored
   * pictures and open the old picture viewer.
   */
  data?: ReportData;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderRole: 'admin' | 'dealer-owner' | 'dealer-staff';
  senderName?: string;
  body?: string;
  /**
   * The same message in every language it was written in, when MDG's machinery
   * wrote it once per language (a service notice, a card's caption). Each reader's
   * app shows their own language from here, so co-owners who chose different
   * languages each read theirs, and a change of language changes these too.
   * `body` stays the copy in the chat's planned language (admin inbox, search).
   */
  bodyByLang?: SomeDealerWords;
  /**
   * Set when `bodyByLang` holds a MACHINE TRANSLATION of words a person (or MDG's
   * assistant) wrote: the language they were written in. `body` and
   * `bodyByLang[bodyLang]` are the writer's own words. A reader whose language is
   * different reads their own from `bodyByLang`, labelled "Translated", with a tap
   * back to the original. Absent on MDG's notices, which are WRITTEN in every
   * language rather than translated.
   */
  bodyLang?: DealerLang;
  /**
   * ADMIN ONLY. A MACHINE TRANSLATION, into English, of words a dealer typed in a language
   * the MDG team cannot read (Odia): `body` stays exactly what they typed. `from` is the
   * language it was typed in. The admin inbox shows it labelled "Translated", with a tap back
   * to the original. It is kept apart from `bodyByLang` on purpose: that one is what every
   * reader in the dealer's own chat sees, and what an owner and a manager type to each other
   * stays as typed. Never sent to a dealer's app.
   */
  teamReading?: { en: string; from: DealerLang };
  attachments: Attachment[];
  /**
   * The same pictures drawn in each reader's language (a card drawn once in
   * English and once in Hindi), set when the people who read this chat chose
   * different languages — an English owner and a Hindi manager in the manager
   * group. Each app shows its reader's list, else `attachments`, which is the
   * chat's planned language and what the admin inbox shows.
   */
  attachmentsByLang?: Partial<Record<DealerLang, Attachment[]>>;
  /**
   * Posted by MDG's machinery rather than typed by a person — a shared report,
   * a daily Kavach line, a "Resolved" notice. The dealer app draws it exactly
   * like any other message from MDG (a WhatsApp image or text bubble); the
   * admin inbox still sets it apart. The AI's briefing labels it a notice.
   */
  system?: boolean;
  /** User ids that have received the message on a device (drives the ✓✓ "delivered" tick). */
  deliveredTo?: string[];
  /**
   * User ids whose phone was sent a notification for it that Google or Apple
   * took (ADR 0040 §2): told, but the app not opened since. The admin's ticks
   * show it between "sent" and "delivered". Absent when nobody was notified.
   */
  notifiedTo?: string[];
  /** User ids that have read the message (drives the blue ✓✓ "seen" tick). Includes the sender. */
  readBy: string[];
  /**
   * Set on an MDG message that ASKS the dealer for something (ADR 0019): the
   * dealer's app draws a "Send photo" button on it, and the answer goes back as
   * a reply naming {@link MessageAsk.ref}. An app that predates the field shows
   * the message's words and nothing more.
   */
  ask?: MessageAsk;
  /**
   * Set on an MDG message that asks an owner for the outlet's SDMS / IRAS
   * logins: the dealer's app draws a small user ID + password form inside the
   * bubble. What is typed is saved to the outlet's record over its own route and
   * never becomes a message. See `portalLogin.ts`.
   */
  portalLogin?: MessagePortalLogin;
  /**
   * Set on an MDG message that asks an owner for the outlet's eMaaptaul (Bihar
   * weights and measures) login, for a calibration subsidy claim: the app draws
   * a user ID + password form, or an OTP password reset, inside the bubble.
   * What is typed goes over its own route and never becomes a message. See
   * `calibrationClaim.ts`.
   */
  wemmisLogin?: MessageWemmisLogin;
  /**
   * Set on an MDG message that tells the owners a DU OTP event is waiting on
   * IndianOil's portal (ADR 0033): the app draws the step-by-step box that
   * gathers the reasons, papers and remark, from `GET /me/du-otp` — the outlet's
   * state now. See `duOtpAck.ts`.
   */
  duOtpAck?: MessageDuOtpAck;
  /**
   * Set on an MDG message that carries the Mock Drill box (ADR 0034): the owner
   * picks which emergency was practised, sends two photos and says which day;
   * the app draws it from `GET /me/mock-drill` — the outlet's state NOW. See
   * `mockDrill.ts`.
   */
  mockDrill?: MessageMockDrill;
  /**
   * Set on an MDG message that carries the Declarations box (ADR 0037): the two
   * washroom photos IndianOil's weekly declaration needs. The app draws it from
   * `GET /me/declarations` — the outlet's state NOW. See `declarations.ts`.
   */
  declarations?: MessageDeclarations;
  /**
   * Set on every MDG message about a fuel order (ADR 0041). The app draws nothing
   * from it; it keeps the message out of the WhatsApp backup — fuel-order news
   * goes in the app with a push, never on WhatsApp (owner, 13 Nov 2026).
   */
  fuelIndent?: MessageFuelIndent;
  /**
   * Answers the dealer can TAP instead of typing, under an MDG question (owner,
   * 24 Nov 2026: "give the user an option to select from instead of asking him to
   * type"). A tap sends the option's words, in the reader's language, as an
   * ordinary message from them; the server knows those exact words, so a tapped
   * answer is never misread. Shown only while the question is the newest message.
   */
  replyChoices?: MessageReplyChoices;
  /** Set on a Darpan intake prompt: the dealer app draws repeatable name/mobile rows. */
  darpanForm?: MessageDarpanForm;
  /** A tanker message drawn as a card (ADR 0041). Absent on every other message. */
  fuelCard?: FuelOrderCard;
  /**
   * A living card (ADR 0059): the app paints the card `GET /me/flow-cards/:flow/:ref` returns,
   * on the one message the card names as live, and nothing on the older ones.
   */
  flowCard?: MessageFlowCard;
  /**
   * A maintenance complaint box (ADR 0052): the app draws the live box on the message
   * the complaint's view names; the marker keeps it out of the WhatsApp backup.
   */
  complaint?: MessageComplaint;
  /**
   * A work-permit box (ADR 0053): the app draws the live box on the message the
   * permit's view names; the marker keeps it out of the WhatsApp backup.
   */
  workPermit?: MessageWorkPermit;
  /**
   * Set on an MDG message that carries the Pump details form (पंप की जानकारी):
   * which state the pump is in, and whatever else the server's question list
   * asks. The app draws the form from `GET /me/outlet-details` — the outlet's
   * answers NOW. See `outletDetails.ts`.
   */
  outletDetails?: MessageOutletDetails;
  /**
   * Set on an MDG message that carries the month total box: the dealer's own
   * litres sold this month before our first DSR day, per fuel. The app draws it
   * from `GET /me/dsr-month-total` — the figures NOW. See `dsrMonthTotal.ts`.
   */
  dsrMonthTotal?: MessageDsrMonthTotal;
  /**
   * Set on an MDG message that carries the "your videos" list: a video for each
   * service, with the sentences to type to it and a tick on the ones this reader
   * has watched. The app draws it from `GET /me/your-videos` — the list and the
   * ticks NOW, never what was true when the message was posted. See `yourVideos.ts`.
   */
  videoList?: MessageVideoList;
  /**
   * Set on an MDG message that carries one of the onboarding setup cards
   * (choose services, billing details, the bill, logins). The app draws the
   * card from `GET /me/setup` — the outlet's state NOW — never from what was
   * true when the message was posted, because a message cannot be edited. See
   * `outletSetup.ts`.
   */
  setupCard?: MessageSetupCard;
  /**
   * Set on an MDG announcement (ADR 0039): the title and tone the app draws the
   * card with. The words are in `body`. A message cannot be edited, so nothing
   * about the card is ever read from anywhere but here.
   */
  announcement?: MessageAnnouncement;
  /**
   * Set by the sender on a report message (ADR 0055): what kind of report, whether
   * it needs a look, which business day it is about. Absent on every older message,
   * which `reportOf` (shared/lib/reportKind) recognises from its caption instead. The
   * chat draws a tagged message as words with a "See it on Today" button; the Today
   * page lists it.
   */
  report?: MessageReport;
  /**
   * Set on a DEALER's message that answered one of those requests — the
   * request's ref (`doc:…`, `reg:…`, `kv:…`). It is what lets the admin inbox
   * offer "Mark received" for the right request without guessing.
   */
  answersAsk?: string;
  /** Emoji reactions; at most one per user (server-enforced). */
  reactions?: MessageReaction[];
  /** Set when this message replies to (quotes) another message in the thread. */
  replyTo?: MessageReplyContext;
  /**
   * Set only on a message the AI first line posted. Its presence is the ONLY
   * thing that distinguishes one: the sender is the existing "MDG System" admin
   * user and `senderRole` is `'admin'`, deliberately: an `'ai'` role would be a
   * fourth sender kind every reader of `senderRole` (the admin inbox's side of
   * the thread, the SLA clock, the first line's own "did a person speak" check)
   * would have to learn. A client that predates this field ignores the unknown
   * key and renders an ordinary Support bubble.
   */
  ai?: MessageAiMeta;
  createdAt: string;
}

export interface PresignUploadResponse {
  uploadUrl: string;
  storageKey: string;
  expiresIn: number;
}

/**
 * `GET/PATCH /admin/me/notification-preferences` — one admin's own phone
 * settings. `dealerMessagePush` off means no buzz for each dealer message;
 * tickets, late tickets and alerts still buzz.
 */
export interface AdminNotificationPrefs {
  dealerMessagePush: boolean;
}

/**
 * The admin inbox's two tabs (ADR 0026). `tickets` lists tickets (`GET /tickets`);
 * `chats` lists every conversation by its last message, whatever its status
 * (`GET /conversations?status=chats`). Old links (`all`, `ai-guard`, `flagged`,
 * `open`, `mine`, `resolved`, `tickets`) still load.
 */
export const INBOX_TABS = ['tickets', 'chats'] as const;
export type InboxTab = (typeof INBOX_TABS)[number];

/** Tap-to-answer buttons under an MDG question (see `Message.replyChoices`). */
export interface MessageReplyChoices {
  /** What the question is about, e.g. `owns_tanker`, `tanker`, `delivery_date`. */
  key: string;
  /** Each answer: the value the server takes, and its words in each dealer language. */
  options: { value: string; label: SomeDealerWords }[];
}

/** Repeatable name/mobile intake rows for a Darpan prompt. */
export interface MessageDarpanForm {
  v: 1;
}
