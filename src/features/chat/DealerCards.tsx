import {
  Camera,
  Check,
  ChevronRight,
  ClipboardList,
  Clock,
  Eye,
  KeyRound,
  ListChecks,
  Lock,
  PlayCircle,
  Siren,
  Wrench,
  X,
} from 'lucide-react';
import * as React from 'react';

import { Spinner } from '@/components/ui/Spinner';
import { cn } from '@/lib/cn';
import { formatYmd } from '@/lib/format';
import { completionWords } from '@/lib/outletDetails';
import {
  DEALER_LANGUAGES,
  GST_STATES,
  OIL_COMPANIES,
  OIL_COMPANY_NAMES,
  PORTAL_NAMES,
  canResetPortalPassword,
  guidedResetUrl,
  isCompanyPortal,
  TANKER_PORTAL,
  langEntry,
  sayIn,
  type ComplaintDealerView,
  type ComplaintStep,
  type DeclarationScreen,
  type DeclarationsAdminView,
  type Message,
  type MockDrillAdminView,
  type MockDrillScreen,
  type OilCompanyId,
  type OutletDetailsView,
  type OutletSetupAdmin,
  type PortalId,
  type PerLang,
  type PortalLoginState,
  type SetupBilling,
  type SetupCardKind,
  type SetupStage,
  type YourVideosAdminView,
} from '@dk/shared';

import {
  GST_STATE_HI,
  GST_STATE_OR,
  dealerWord,
  istToday,
  longDay,
  pairLang,
  rupees,
  shortDay,
  type DealerLang,
  type ThreadWords,
} from './dealerView';
import { OwnWordsPicture } from './FlowCardPreview';

/**
 * WHAT THE DEALER SEES UNDER AN MDG MESSAGE, drawn read-only in the inbox.
 *
 * The dealer's app draws a request's buttons, the portal login box and the setup
 * cards (company, bill details, the bill) inside MDG's bubble. The inbox used to
 * reduce each to a one-line label, so an admin could not tell what the dealer was
 * actually being shown — three company buttons or a tick, an empty form or saved
 * details. These copy the app's cards (`mdg-client/src/features/setup/*`,
 * `PortalLoginBox`, the ask footer in `MessageBubble`) mark for mark, drawn from
 * what the inbox knows about the outlet.
 *
 * Nothing here can be pressed or typed into: they are pictures of the dealer's
 * screen. Buttons are spans and boxes are empty, so a click lands on the bubble
 * (and its menu) as before.
 */

/** What the thread knows about the outlet, for the cards. Provided by MessageList. */
export interface DealerViewValue {
  lang: DealerLang;
  /** The outlet's setup. `undefined` while loading; `null` for an outlet with none (not onboarding v2). */
  setup: OutletSetupAdmin | null | undefined;
  /** The outlet's portal logins. `undefined` while loading or not asked for. */
  portalLogins: PortalLoginState[] | undefined;
  /** The portal logins could not be fetched: each block says so instead of spinning. */
  portalLoginsFailed: boolean;
  /** The outlet's Mock Drill view. `undefined` while loading or not asked for; `null` when it could not be read. */
  mockDrill: MockDrillAdminView | null | undefined;
  /** The outlet's Declarations view. `undefined` while loading or not asked for; `null` when it could not be read. */
  declarations: DeclarationsAdminView | null | undefined;
  /** The outlet's complaint boxes as the dealer sees them. `undefined` while loading or not asked for; `null` when they could not be read. */
  complaints: { complaints: ComplaintDealerView[]; lang: string } | null | undefined;
  /** The outlet's Pump details form. `undefined` while loading or not asked for; `null` when it could not be read. */
  outletDetails: OutletDetailsView | null | undefined;
  /** The outlet's "your videos" list as the team sees it. `undefined` while loading or not asked for; `null` when it could not be read. */
  videoList: YourVideosAdminView | null | undefined;
  /** The thread's primary member is an owner: the cards are the editable ones. A manager sees them read-only. */
  canEdit: boolean;
  /** A group thread (the manager's, with the owners in it): dealer-side bubbles carry their sender's name. */
  group: boolean;
  /**
   * The thread's dealer-side members. Ticks on MDG's messages count only these
   * people, since every admin who opens a thread is stamped as a reader too.
   * `undefined` when unknown: then only my own messages carry ticks.
   */
  dealerIds: ReadonlySet<string> | undefined;
}

export const DealerViewContext = React.createContext<DealerViewValue>({
  lang: 'hi',
  setup: undefined,
  portalLogins: undefined,
  portalLoginsFailed: false,
  mockDrill: undefined,
  declarations: undefined,
  complaints: undefined,
  outletDetails: undefined,
  videoList: undefined,
  canEdit: true,
  group: false,
  dealerIds: undefined,
});

const PREVIEW_TITLE = 'What the dealer sees. Only they can use it, in their app.';

/** A button in the dealer's look that does nothing here. */
function FakeButton({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span aria-hidden className={cn('cursor-default select-none', className)}>
      {children}
    </span>
  );
}

const PRIMARY_BUTTON =
  'flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-wa-accent px-3 text-[15px] font-medium text-white';
const SECONDARY_BUTTON =
  'flex h-11 w-full items-center justify-center rounded-lg border border-wa-divider bg-wa-chip px-3 text-[15px] font-medium text-wa-bubble-text';
const LINK_BUTTON =
  'flex min-h-11 shrink-0 items-center rounded-md px-2 text-[14px] font-medium text-wa-accent-strong';
const FIELD_BOX =
  'block h-11 w-full rounded-md border border-wa-divider bg-wa-in px-2.5 text-[16px] leading-[2.6rem] text-wa-meta';

function Block({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('rounded-md bg-wa-row-active px-2.5 py-2', className)}>{children}</div>;
}

function Note({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('text-[13px] leading-snug text-wa-meta', className)}>{children}</p>;
}

function CardBox({ kind, children }: { kind: string; children: React.ReactNode }) {
  return (
    <div data-setup-card={kind} title={PREVIEW_TITLE} className="mt-1 flex flex-col gap-1.5">
      {children}
    </div>
  );
}

function FieldPreview({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <span className="mb-0.5 block text-[12px] leading-tight text-wa-meta">{label}</span>
      <span className={cn(FIELD_BOX, value && 'truncate text-wa-bubble-text')}>{value ?? ''}</span>
    </div>
  );
}

// ── A request MDG posted (`message.ask`) ───────────────────────────────────

/**
 * Where a request stands, as far as the inbox can tell. `open` and `sent` come
 * from the outlet's open requests. A request that is no longer open was either
 * received or withdrawn — the inbox is not told which — so it draws nothing
 * under the words (`none`), as does every older post of the same request.
 */
export type AskPreviewPhase = 'open' | 'sent' | 'none';

/** The request's title and day, on the pale inset above the words. */
export function AskHeader({ ask }: { ask: NonNullable<Message['ask']> }) {
  return (
    <div data-ask-ref={ask.ref} className="mb-1 rounded-md bg-wa-row-active px-2.5 py-2">
      <p className="break-words text-[14px] font-medium leading-snug">{ask.title}</p>
      {ask.periodLabel ? (
        <p className="text-[13px] leading-snug text-wa-meta">{ask.periodLabel}</p>
      ) : null}
    </div>
  );
}

/** Under a request: its two buttons while it is the dealer's turn, a line once answered. */
export function AskFooterPreview({
  ask,
  phase,
  lang,
}: {
  ask: NonNullable<Message['ask']>;
  phase: AskPreviewPhase;
  lang: DealerLang;
}) {
  if (phase === 'none') return null;
  const signLetter = ask.variant === 'sign-letter';
  if (phase === 'sent') {
    return (
      <>
        <p className="mt-1.5 flex items-center gap-1.5 px-0.5 text-[13px] text-wa-meta">
          <Clock width={14} strokeWidth={2} className="shrink-0" aria-hidden />
          {dealerWord(lang, 'askSent')}
        </p>
        {signLetter ? <AdminCaption>{SIGN_LETTER_CAPTION}</AdminCaption> : null}
      </>
    );
  }
  return (
    <div title={PREVIEW_TITLE} className="mt-1.5 flex flex-col gap-1.5">
      {signLetter ? <SignLetterSteps lang={lang} /> : null}
      <FakeButton className={PRIMARY_BUTTON}>
        <Camera width={18} strokeWidth={2} className="shrink-0" aria-hidden />
        {dealerWord(lang, 'askSendPhoto')}
      </FakeButton>
      <FakeButton className={SECONDARY_BUTTON}>
        {dealerWord(lang, ask.acceptsFile ? 'askChooseFile' : 'askChooseGallery')}
      </FakeButton>
      {signLetter ? <AdminCaption>{SIGN_LETTER_CAPTION}</AdminCaption> : null}
    </div>
  );
}

// ── The calibration claim's two cards (ADR 0029) ───────────────────────────

/**
 * A line for the ADMIN, under a card whose look alone does not say what it is.
 * Everything else in this file is a picture of the dealer's screen; this one line
 * is the inbox naming it, in English, so a thread reads "login box sent" rather
 * than an unlabelled form. The dealer never sees it.
 */
function AdminCaption({ children }: { children: React.ReactNode }) {
  return <p className="px-0.5 text-[12px] italic leading-snug text-wa-meta">{children}</p>;
}

const SIGN_LETTER_CAPTION = 'Signed letter requested';
const WEMMIS_LOGIN_CAPTION = 'eMaaptaul login box sent';

/**
 * The few strings these two cards add. Kept here, in the file that draws them,
 * rather than in `dealerView.ts`'s table: they are the app's wording for one
 * service and nothing else in the thread uses them.
 */
const CALIBRATION_WORDS = {
  wemmisTitle: { en: 'eMaaptaul login', hi: 'eMaaptaul लॉगिन', or: 'eMaaptaul ଲଗଇନ୍' },
  wemmisForgot: { en: 'Forgot password?', hi: 'पासवर्ड भूल गए?', or: 'ପାସୱାର୍ଡ ଭୁଲିଗଲେ?' },
  letterStep1: { en: 'Download the letter', hi: 'पत्र डाउनलोड करें', or: 'ଲେଟର୍ ଡାଉନଲୋଡ୍ କରନ୍ତୁ' },
  letterStep2: {
    en: 'Print it, then sign and stamp it',
    hi: 'प्रिंट निकालें, फिर साइन और मोहर लगाएँ',
    or: 'ପ୍ରିଣ୍ଟ୍ କରନ୍ତୁ, ତାପରେ ସାଇନ୍ କରି ମୋହର ଲଗାନ୍ତୁ',
  },
  letterStep3: {
    en: 'Send back a photo or scan of it',
    hi: 'उसकी फ़ोटो या स्कैन वापस भेजें',
    or: 'ଏହାର ଫଟୋ ବା ସ୍କାନ୍ ଫେରାଇ ପଠାନ୍ତୁ',
  },
} as const satisfies Record<string, ThreadWords>;

function SignLetterSteps({ lang }: { lang: DealerLang }) {
  const steps = ['letterStep1', 'letterStep2', 'letterStep3'] as const;
  return (
    <ol data-sign-letter className="flex flex-col gap-1 rounded-md bg-wa-row-active px-2.5 py-2">
      {steps.map((key, i) => (
        <li key={key} className="flex gap-2 text-[14px] leading-snug">
          <span className="shrink-0 font-medium text-wa-meta">{i + 1}.</span>
          <span className="min-w-0 break-words">{sayIn(CALIBRATION_WORDS[key], lang)}</span>
        </li>
      ))}
    </ol>
  );
}

/**
 * The eMaaptaul login box (`message.wemmisLogin`): user ID and password, or
 * "Forgot password?", which resets it with a one-time code sent to the registered
 * mobile. Drawn empty — what the owner types goes to the outlet's record and is
 * never a message. A manager sees only that the owner fills it.
 */
export function WemmisLoginPreview({ canEdit, lang }: { canEdit: boolean; lang: DealerLang }) {
  return (
    <div data-wemmis-login title={PREVIEW_TITLE} className="mt-1 flex flex-col gap-1.5">
      <div className="rounded-md bg-wa-row-active px-2.5 py-2">
        <p className="flex min-w-0 items-center gap-1.5 break-words text-[14px] font-medium leading-snug">
          <Lock width={14} strokeWidth={2} className="shrink-0 text-wa-meta" aria-hidden />
          {sayIn(CALIBRATION_WORDS.wemmisTitle, lang)}
        </p>
        {canEdit ? (
          <div className="mt-2 flex flex-col gap-2">
            <FieldPreview label={dealerWord(lang, 'portalUserId')} />
            <div>
              <span className="mb-0.5 block text-[12px] leading-tight text-wa-meta">
                {dealerWord(lang, 'portalPassword')}
              </span>
              <span className={cn(FIELD_BOX, 'relative pr-11')}>
                <span className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-wa-meta">
                  <Eye width={18} strokeWidth={1.75} aria-hidden />
                </span>
              </span>
            </div>
            <FakeButton className={cn(PRIMARY_BUTTON, 'opacity-60')}>
              <Lock width={16} strokeWidth={2} className="shrink-0" aria-hidden />
              {dealerWord(lang, 'portalSave')}
            </FakeButton>
            <FakeButton className={LINK_BUTTON}>{sayIn(CALIBRATION_WORDS.wemmisForgot, lang)}</FakeButton>
            <p className="text-[12px] leading-snug text-wa-meta">
              {dealerWord(lang, 'portalKeptSafe')}
            </p>
          </div>
        ) : (
          <p className="mt-1 text-[13px] leading-snug text-wa-meta">
            {dealerWord(lang, 'portalOwnerFills')}
          </p>
        )}
      </div>
      <AdminCaption>{WEMMIS_LOGIN_CAPTION}</AdminCaption>
    </div>
  );
}

// ── The Mock Drill box (`message.mockDrill`) ───────────────────────────────

const MOCK_DRILL_CAPTION = 'Mock drill box sent. It shows the outlet’s state now.';

/**
 * What the owner's box says for each screen, in the dealer's own wording (English
 * only: the admin app is English, and this is a one-line picture, not the box).
 */
const MOCK_DRILL_SCREEN_WORDS: Record<MockDrillScreen, { title: string; button?: string }> = {
  start: { title: 'Did your outlet do a mock drill? Send two photos and we will file the report.', button: 'Start' },
  choose: { title: 'Same drill as last time, or a new kind?', button: 'Same as last time' },
  collect: { title: 'The owner is giving the details.' },
  waiting: { title: 'Sent. We are checking it and will file it with IndianOil.' },
  done: { title: 'Submitted to IndianOil. The Field Officer approves it next.' },
  blocked: { title: 'IndianOil already has a mock drill report waiting for approval.' },
  failed: { title: 'The report could not be filed. MDG has been told.' },
};

/**
 * The Mock Drill box (`message.mockDrill`): a compact card with the screen the
 * owner is on now. The box carries nothing of its own; the app reads the outlet's
 * live state, so this reads the same view and never shows a stale picture.
 */
export function MockDrillPreview({ mockDrill }: { mockDrill: MockDrillAdminView | null | undefined }) {
  const words = mockDrill ? MOCK_DRILL_SCREEN_WORDS[mockDrill.screen] : undefined;
  return (
    <div data-mock-drill title={PREVIEW_TITLE} className="mt-1 flex flex-col gap-1.5">
      <Block>
        <p className="flex min-w-0 items-center gap-1.5 break-words text-[14px] font-medium leading-snug">
          <Siren width={14} strokeWidth={2} className="shrink-0 text-wa-meta" aria-hidden />
          Mock drill
        </p>
        {mockDrill === undefined ? (
          <div className="mt-2 flex items-center">
            <Spinner />
          </div>
        ) : words ? (
          <>
            <p className="mt-1 text-[13px] leading-snug text-wa-bubble-text">{words.title}</p>
            {words.button ? (
              <FakeButton className={cn(PRIMARY_BUTTON, 'mt-2 opacity-60')}>{words.button}</FakeButton>
            ) : null}
          </>
        ) : (
          <Note className="mt-1">The outlet’s mock drill state could not be read.</Note>
        )}
      </Block>
      <AdminCaption>{MOCK_DRILL_CAPTION}</AdminCaption>
    </div>
  );
}

// ── The Declarations box (`message.declarations`) ──────────────────────────

const DECLARATIONS_CAPTION = 'Declarations box sent. It shows the outlet’s state now.';

/**
 * What the owner's box says for each screen (English only: the admin app is
 * English, and this is a one-line picture, not the box). `idle` is worded from
 * the view, since it names the dates.
 */
const DECLARATIONS_SCREEN_WORDS: Record<
  Exclude<DeclarationScreen, 'idle'>,
  { title: string; button?: string }
> = {
  collect: {
    title: 'IndianOil needs 2 photos of your washroom this week: one outside, one inside.',
    button: 'Send',
  },
  waiting: { title: 'Photos received. We are filing it on IndianOil’s portal.' },
  done: { title: 'Filed on IndianOil’s portal.' },
  failed: { title: 'We could not file it. Our team is looking into it.' },
};

function declarationsIdleLine(view: DeclarationsAdminView): string {
  const last = view.lastWashroomFiledDay
    ? `Washroom declaration last filed ${formatYmd(view.lastWashroomFiledDay)}`
    : 'Washroom declaration not filed by MDG yet';
  const next = view.nextWashroomDueDay ? `; next due ${formatYmd(view.nextWashroomDueDay)}` : '';
  return `Nothing needed now. ${last}${next}.`;
}

/**
 * The Declarations box (`message.declarations`): a compact card with the screen
 * the owner is on now. The box carries nothing of its own; the app reads the
 * outlet's live state, so this reads the same view and never shows a stale
 * picture.
 */
export function DeclarationsPreview({
  declarations,
}: {
  declarations: DeclarationsAdminView | null | undefined;
}) {
  const screen = declarations?.screen;
  const words = !declarations
    ? undefined
    : screen === 'idle'
      ? { title: declarationsIdleLine(declarations), button: undefined }
      : screen
        ? DECLARATIONS_SCREEN_WORDS[screen]
        : undefined;
  return (
    <div data-declarations title={PREVIEW_TITLE} className="mt-1 flex flex-col gap-1.5">
      <Block>
        <p className="flex min-w-0 items-center gap-1.5 break-words text-[14px] font-medium leading-snug">
          <ListChecks width={14} strokeWidth={2} className="shrink-0 text-wa-meta" aria-hidden />
          Declarations
        </p>
        {declarations === undefined ? (
          <div className="mt-2 flex items-center">
            <Spinner />
          </div>
        ) : words ? (
          <>
            <p className="mt-1 text-[13px] leading-snug text-wa-bubble-text">{words.title}</p>
            {words.button ? (
              <FakeButton className={cn(PRIMARY_BUTTON, 'mt-2 opacity-60')}>{words.button}</FakeButton>
            ) : null}
          </>
        ) : (
          <Note className="mt-1">The outlet’s declarations state could not be read.</Note>
        )}
      </Block>
      <AdminCaption>{DECLARATIONS_CAPTION}</AdminCaption>
    </div>
  );
}

// ── The Pump details box (`message.outletDetails`) ─────────────────────────

const OUTLET_DETAILS_CAPTION = 'Pump details form sent. It shows the outlet’s answers now.';

/**
 * The Pump details form (`message.outletDetails`): a compact card that says whether the
 * outlet has answered it. The message carries nothing of its own; the app draws the form
 * from the outlet's answers now, so this reads the same view and never shows a stale
 * picture. It names no question and counts none, because the questions belong to the
 * server and change without a release: only how many are still open.
 */
export function OutletDetailsPreview({
  outletDetails,
}: {
  outletDetails: OutletDetailsView | null | undefined;
}) {
  return (
    <div data-outlet-details title={PREVIEW_TITLE} className="mt-1 flex flex-col gap-1.5">
      <Block>
        <p className="flex min-w-0 items-center gap-1.5 break-words text-[14px] font-medium leading-snug">
          <ClipboardList width={14} strokeWidth={2} className="shrink-0 text-wa-meta" aria-hidden />
          Pump details form
        </p>
        {outletDetails === undefined ? (
          <div className="mt-2 flex items-center">
            <Spinner />
          </div>
        ) : outletDetails ? (
          <p className="mt-1 text-[13px] leading-snug text-wa-bubble-text">
            {completionWords(outletDetails)}
          </p>
        ) : (
          <Note className="mt-1">The outlet’s answers could not be read.</Note>
        )}
      </Block>
      <AdminCaption>{OUTLET_DETAILS_CAPTION}</AdminCaption>
    </div>
  );
}

// ── The "your videos" list (`message.videoList`) ───────────────────────────

const VIDEO_LIST_CAPTION =
  'The dealer’s Your videos list: a video for each service, the sentences to type to it, and a tick on each one they have watched. Each person’s ticks are their own.';

/**
 * The "your videos" list (`message.videoList`): a compact card that says how many of the
 * list's videos anyone at this outlet has watched. The ticks and names are on the outlet's
 * Services tab; this is the thread's one-line answer to "did they open it?". It draws no
 * rows of its own, so a video added to the list needs no change here.
 */
export function YourVideosPreview({ videoList }: { videoList: YourVideosAdminView | null | undefined }) {
  const total = videoList?.rows.length ?? 0;
  const watched = videoList?.rows.filter((r) => r.watchedBy.length > 0).length ?? 0;
  return (
    <div data-your-videos title={PREVIEW_TITLE} className="mt-1 flex flex-col gap-1.5">
      <Block>
        <p className="flex min-w-0 items-center gap-1.5 break-words text-[14px] font-medium leading-snug">
          <PlayCircle width={14} strokeWidth={2} className="shrink-0 text-wa-meta" aria-hidden />
          Your videos
        </p>
        {videoList === undefined ? (
          <div className="mt-2 flex items-center">
            <Spinner />
          </div>
        ) : videoList ? (
          <p className="mt-1 text-[13px] leading-snug text-wa-bubble-text">
            {watched === 0
              ? `Nobody has watched a video yet (${total} in the list).`
              : `${watched} of ${total} videos watched by someone at this outlet.`}
          </p>
        ) : (
          <Note className="mt-1">The videos watched could not be read.</Note>
        )}
      </Block>
      <AdminCaption>{VIDEO_LIST_CAPTION}</AdminCaption>
    </div>
  );
}

// ── The portal login box (`message.portalLogin`) ───────────────────────────

function StatusChip({
  status,
  notNeeded,
  lang,
}: {
  status: PortalLoginState['status'];
  notNeeded: boolean;
  lang: DealerLang;
}) {
  if (notNeeded) {
    return (
      <span className="rounded-full bg-black/[0.08] px-2 py-0.5 text-[12px] font-medium leading-tight text-wa-meta">
        {dealerWord(lang, 'portalNotNeeded')}
      </span>
    );
  }
  if (status === 'saved') {
    return (
      <span className="flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[12px] font-medium leading-tight text-wa-bubble-text">
        <Check width={13} strokeWidth={2.5} className="shrink-0 text-success" aria-hidden />
        {dealerWord(lang, 'portalSaved')}
      </span>
    );
  }
  if (status === 'refused') {
    return (
      <span className="rounded-full bg-wa-notice px-2 py-0.5 text-[12px] font-medium leading-tight text-wa-bubble-text">
        {dealerWord(lang, 'portalRefused')}
      </span>
    );
  }
  return (
    <span className="rounded-full bg-black/[0.08] px-2 py-0.5 text-[12px] font-medium leading-tight text-wa-meta">
      {dealerWord(lang, 'portalNeeded')}
    </span>
  );
}

function PortalRowPreview({
  portal,
  state,
  canEdit,
  failed,
  lang,
}: {
  portal: PortalId;
  state: PortalLoginState | undefined;
  canEdit: boolean;
  failed: boolean;
  lang: DealerLang;
}) {
  const name = PORTAL_NAMES[portal];
  const notNeeded = !!state && state.needed === false && state.status !== 'saved';
  const formOpen = !!state && !notNeeded && canEdit && state.status !== 'saved';
  const savedDate = state?.savedAt ? shortDay(state.savedAt, lang) : '';
  // "Forgot password?" where the app draws it (`PortalLoginBox.tsx`): SDMS with its SAP
  // code on record (the OTP reset), the old SDMS and IRAS (the same OTP reset, by user ID),
  // IndianOil Partners (its reset robot) and IOC XtraPower (the guided reset). Under the form; for a saved login, SDMS's only once
  // the owner taps Change, the others' straight under the row.
  const hasForgot =
    !!state &&
    !notNeeded &&
    canEdit &&
    ((portal === 'sdms' && !!state.resetPossible) ||
      // The old SDMS and IRAS always draw it: with no ID on record the app asks the owner to
      // type the user ID first, so the button is there either way.
      portal === 'sdmsOld' ||
      portal === 'iras' ||
      canResetPortalPassword(portal) ||
      !!guidedResetUrl(portal));
  const forgotShown = hasForgot && (formOpen || (state?.status === 'saved' && portal !== 'sdms'));
  return (
    <div data-portal={portal} className="rounded-md bg-wa-row-active px-2.5 py-2">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <p className="flex min-w-0 items-center gap-1.5 break-words text-[14px] font-medium leading-snug">
          <Lock width={14} strokeWidth={2} className="shrink-0 text-wa-meta" aria-hidden />
          {isCompanyPortal(portal) ? name : dealerWord(lang, 'portalTitle', { portal: name })}
        </p>
        {state ? (
          <StatusChip status={state.status} notNeeded={notNeeded} lang={lang} />
        ) : failed ? null : (
          <Spinner size={14} />
        )}
      </div>

      {!state && failed ? (
        <p className="mt-1 text-[13px] leading-snug text-wa-meta">
          {dealerWord(lang, 'askStateFailed')}
        </p>
      ) : null}

      {state && !canEdit && !notNeeded && state.status !== 'saved' ? (
        <p className="mt-1 text-[13px] leading-snug text-wa-meta">
          {dealerWord(lang, 'portalOwnerFills')}
        </p>
      ) : null}

      {state && state.status === 'saved' ? (
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <div className="min-w-0 text-[13px] leading-snug text-wa-meta">
            <span className="break-words">
              {savedDate
                ? dealerWord(lang, 'portalSavedOn', { date: savedDate })
                : dealerWord(lang, 'portalSaved')}
            </span>
            {state.savedBy === 'mdg' ? (
              <span className="block break-words">{dealerWord(lang, 'filledByMdg')}</span>
            ) : null}
          </div>
          {canEdit ? (
            <FakeButton className={LINK_BUTTON}>{dealerWord(lang, 'portalChange')}</FakeButton>
          ) : null}
        </div>
      ) : null}

      {formOpen ? (
        <div className="mt-2 flex flex-col gap-2">
          <FieldPreview label={dealerWord(lang, 'portalUserId')} />
          <div>
            <span className="mb-0.5 block text-[12px] leading-tight text-wa-meta">
              {dealerWord(lang, 'portalPassword')}
            </span>
            <span className={cn(FIELD_BOX, 'relative pr-11')}>
              <span className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-wa-meta">
                <Eye width={18} strokeWidth={1.75} aria-hidden />
              </span>
            </span>
          </div>
          {/* The app's Save stays dimmed until both boxes have something in them. */}
          <FakeButton className={cn(PRIMARY_BUTTON, 'opacity-60')}>
            <Lock width={16} strokeWidth={2} className="shrink-0" aria-hidden />
            {dealerWord(lang, 'portalSave')}
          </FakeButton>
          <p className="text-[12px] leading-snug text-wa-meta">
            {dealerWord(lang, 'portalKeptSafe')}
          </p>
        </div>
      ) : null}

      {forgotShown ? (
        <FakeButton className={cn(LINK_BUTTON, 'mt-1 gap-1.5 px-1')}>
          <KeyRound width={15} strokeWidth={2} className="shrink-0" aria-hidden />
          {dealerWord(lang, 'portalForgot')}
        </FakeButton>
      ) : null}
    </div>
  );
}

/**
 * "Which password?" (`MessagePortalLogin.pick`), as the owner first sees it: the
 * outlet's logins with where each stands, then eMaaptaul when offered, then the app.
 */
function PasswordPickerPreview({
  portals,
  states,
  withWemmis,
  lang,
}: {
  portals: readonly PortalId[];
  states: PortalLoginState[] | undefined;
  withWemmis: boolean;
  lang: DealerLang;
}) {
  const rows: Array<{ key: string; label: string; note: string | null; refused: boolean }> = [
    ...portals
      .filter((p) => !states || states.some((s) => s.portal === p))
      .map((p) => {
        const s = states?.find((x) => x.portal === p);
        return {
          key: p,
          label: isCompanyPortal(p) ? PORTAL_NAMES[p] : dealerWord(lang, 'portalTitle', { portal: PORTAL_NAMES[p] }),
          note: !s
            ? null
            : dealerWord(lang, s.status === 'refused' ? 'portalRefused' : s.status === 'saved' ? 'portalSaved' : 'portalNeeded'),
          refused: s?.status === 'refused',
        };
      }),
    ...(withWemmis ? [{ key: 'wemmis', label: dealerWord(lang, 'pickerWemmis'), note: null, refused: false }] : []),
    { key: 'app', label: dealerWord(lang, 'pickerApp'), note: null, refused: false },
  ];
  return (
    <div data-password-picker title={PREVIEW_TITLE} className="mt-1 flex flex-col gap-1.5">
      {rows.map((r) => (
        <div key={r.key} data-choice={r.key} className="flex min-h-11 items-center gap-2 rounded-md bg-wa-row-active px-2.5 py-2">
          <Lock width={14} strokeWidth={2} className="shrink-0 text-wa-meta" aria-hidden />
          <span className="min-w-0 flex-1">
            <span className="block break-words text-[14px] font-medium leading-snug">{r.label}</span>
            {r.note ? (
              <span className={cn('block text-[12px] leading-snug', r.refused ? 'font-medium' : 'text-wa-meta')}>
                {r.note}
              </span>
            ) : null}
          </span>
          <ChevronRight width={16} strokeWidth={2} className="shrink-0 text-wa-meta" aria-hidden />
        </div>
      ))}
    </div>
  );
}

/**
 * The login box: one block per portal the message asked for, each showing that
 * login as it stands now. An outlet that needs a company portal (BPCL, HPCL) is
 * shown only those — the app hides the SDMS and IRAS rows on such a pump.
 */
export function PortalLoginPreview({
  portals,
  states,
  failed,
  canEdit,
  lang,
  pick = false,
  withWemmis = false,
}: {
  portals: readonly PortalId[];
  states: PortalLoginState[] | undefined;
  failed: boolean;
  canEdit: boolean;
  lang: DealerLang;
  /** "Which password?": the list the owner chooses from first. */
  pick?: boolean;
  withWemmis?: boolean;
}) {
  if (pick) return <PasswordPickerPreview portals={portals} states={states} withWemmis={withWemmis} lang={lang} />;
  const companyPump = !!states?.some((p) => isCompanyPortal(p.portal) && p.needed);
  const asked = companyPump ? portals.filter(isCompanyPortal) : portals;
  // The app grows an Indian Oil box by the IndianOil Partners row once the owner says
  // they run a tanker (or a login is saved): the preview shows what the owner sees.
  const partners = states?.find((p) => p.portal === TANKER_PORTAL);
  const growsPartners =
    !companyPump &&
    !asked.includes(TANKER_PORTAL) &&
    asked.some((p) => p === 'sdms' || p === 'iras') &&
    !!partners &&
    (partners.needed || partners.status === 'saved');
  const shown = growsPartners ? [...asked, TANKER_PORTAL] : asked;
  if (shown.length === 0) return null;
  return (
    <div data-portal-login title={PREVIEW_TITLE} className="mt-1 flex flex-col gap-1.5">
      {shown.map((portal) => (
        <PortalRowPreview
          key={portal}
          portal={portal}
          state={states?.find((p) => p.portal === portal)}
          canEdit={canEdit}
          failed={failed}
          lang={lang}
        />
      ))}
    </div>
  );
}

// ── The setup cards (`message.setupCard`) ──────────────────────────────────

/**
 * Which kinds draw something under their words. `welcome` is only words and
 * `logins` is the login box (carried separately); `services` is retired.
 */
export function setupCardHasBody(card: SetupCardKind): boolean {
  return card === 'company' || card === 'billing' || card === 'payment' || card === 'started';
}

/** The retired "which services?" question: the app draws no such message at all. */
export function isRetiredSetupCard(message: Pick<Message, 'setupCard'>): boolean {
  return message.setupCard?.card === 'services';
}

/** The stages an outlet is still on its way in. Past them (live, lost) the app draws no card. */
const OPEN_STAGES: readonly SetupStage[] = [
  'sign_in',
  'company',
  'billing',
  'payment',
  'logins',
  'setup',
  'watch',
];

function companyLabel(company: OilCompanyId, lang: DealerLang): string {
  const n = OIL_COMPANY_NAMES[company];
  return `${n[pairLang(lang)]} (${n.short})`;
}

function stateLabel(code: string, lang: DealerLang): string {
  const en = GST_STATES[code] ?? code;
  // Only Hindi and Odia have a list of state names; every other language reads the English one.
  const own = lang === 'hi' ? GST_STATE_HI[code] : lang === 'or' ? GST_STATE_OR[code] : undefined;
  return own ? `${own} (${en})` : en;
}

function CompanyCardPreview({
  setup,
  canEdit,
  lang,
}: {
  setup: OutletSetupAdmin;
  canEdit: boolean;
  lang: DealerLang;
}) {
  const saved = setup.company;
  const open = setup.stage !== 'watch' && setup.stage !== 'live' && setup.stage !== 'lost';
  const canChange = canEdit && open;
  if (!(canChange && !saved)) {
    if (!saved) {
      return canEdit ? null : (
        <CardBox kind="company">
          <Note>{dealerWord(lang, 'ownerFills')}</Note>
        </CardBox>
      );
    }
    return (
      <CardBox kind="company">
        <Block>
          <div className="flex items-center justify-between gap-2">
            <p className="flex min-w-0 items-center gap-1.5 break-words text-[14px] font-medium leading-snug">
              <Check width={14} strokeWidth={2.5} className="shrink-0 text-success" aria-hidden />
              {companyLabel(saved, lang)}
            </p>
            {canChange ? (
              <FakeButton className={LINK_BUTTON}>{dealerWord(lang, 'change')}</FakeButton>
            ) : null}
          </div>
          {setup.doneBy.company?.by === 'mdg' ? (
            <Note>{dealerWord(lang, 'filledByMdg')}</Note>
          ) : null}
          {!open ? <Note>{dealerWord(lang, 'companyLocked')}</Note> : null}
        </Block>
      </CardBox>
    );
  }
  return (
    <CardBox kind="company">
      <p className="text-[14px] font-medium leading-snug">{dealerWord(lang, 'companyQuestion')}</p>
      <div className="flex flex-col gap-1.5">
        {OIL_COMPANIES.map((company) => {
          const names = OIL_COMPANY_NAMES[company];
          return (
            <FakeButton
              key={company}
              className="flex min-h-14 w-full items-center justify-between gap-2 rounded-lg border-2 border-wa-divider bg-wa-in px-3 py-1.5 text-left text-wa-bubble-text"
            >
              <span className="min-w-0">
                <span className="block break-words text-[16px] font-medium leading-snug">
                  {names[pairLang(lang)]}
                </span>
                <span className="block text-[12px] leading-tight text-wa-meta">{names.short}</span>
              </span>
            </FakeButton>
          );
        })}
      </div>
    </CardBox>
  );
}

function SavedBillingLines({ billing, lang }: { billing: SetupBilling; lang: DealerLang }) {
  return (
    <div className="mt-1 flex flex-col gap-0.5 text-[14px] leading-snug">
      <p className="break-words font-medium">{billing.name}</p>
      <p className="break-words">{billing.address}</p>
      <p>{stateLabel(billing.stateCode, lang)}</p>
      <p className="tracking-wide">{billing.gstin ?? dealerWord(lang, 'noGstGiven')}</p>
    </div>
  );
}

function BillingCardPreview({
  setup,
  canEdit,
  lang,
}: {
  setup: OutletSetupAdmin;
  canEdit: boolean;
  lang: DealerLang;
}) {
  const saved = setup.billing;
  const locked = setup.payment.state === 'paid';
  const canChange = canEdit && !locked;

  if (setup.stage === 'company' && !saved) {
    return (
      <CardBox kind="billing">
        <Note>{dealerWord(lang, 'companyFirst')}</Note>
      </CardBox>
    );
  }
  if (!(canChange && !saved)) {
    if (!saved) {
      return (
        <CardBox kind="billing">
          <Note>{dealerWord(lang, 'ownerFills')}</Note>
        </CardBox>
      );
    }
    return (
      <CardBox kind="billing">
        <Block>
          <p className="flex items-center gap-1.5 text-[14px] font-medium leading-snug">
            <Check width={14} strokeWidth={2.5} className="shrink-0 text-success" aria-hidden />
            {dealerWord(lang, 'billSaved')}
          </p>
          <SavedBillingLines billing={saved} lang={lang} />
          {setup.doneBy.billing?.by === 'mdg' ? (
            <Note className="mt-0.5">{dealerWord(lang, 'filledByMdg')}</Note>
          ) : null}
          <div className="mt-0.5 flex items-center justify-between gap-2">
            {locked ? <Note>{dealerWord(lang, 'billLocked')}</Note> : <span />}
            {canChange ? (
              <FakeButton className={LINK_BUTTON}>{dealerWord(lang, 'change')}</FakeButton>
            ) : null}
          </div>
        </Block>
      </CardBox>
    );
  }
  // The empty form. The app starts the name from the pump's registered name,
  // which the inbox does not hold, so that box is drawn empty here.
  return (
    <CardBox kind="billing">
      <div className="flex flex-col gap-2">
        <FieldPreview label={dealerWord(lang, 'billName')} />
        <FieldPreview label={dealerWord(lang, 'billAddress')} />
        <FieldPreview
          label={dealerWord(lang, 'billState')}
          value={dealerWord(lang, 'billStatePick')}
        />
        <div>
          <FieldPreview label={dealerWord(lang, 'billGstin')} />
          <p className="mt-0.5 text-[13px] leading-snug text-wa-meta">
            {dealerWord(lang, 'gstinHelp')}
          </p>
          <span className="mt-0.5 flex min-h-11 items-center gap-2.5 text-[14px] leading-snug">
            <span
              aria-hidden
              className="h-5 w-5 shrink-0 rounded-[3px] border-2 border-wa-meta bg-wa-in"
            />
            {dealerWord(lang, 'billNoGst')}
          </span>
        </div>
        <FakeButton className={PRIMARY_BUTTON}>{dealerWord(lang, 'billSave')}</FakeButton>
      </div>
    </CardBox>
  );
}

function PaymentCardPreview({ setup, lang }: { setup: OutletSetupAdmin; lang: DealerLang }) {
  const { state, amountPaise, dueOn, paidOn, paymentId } = setup.payment;
  if (state === 'paid') {
    const on = longDay(paidOn, lang);
    return (
      <CardBox kind="payment">
        <Block>
          <p className="flex items-center gap-1.5 text-[14px] font-medium leading-snug">
            <Check width={14} strokeWidth={2.5} className="shrink-0 text-success" aria-hidden />
            {dealerWord(lang, 'payPaid')}
          </p>
          {on ? (
            <p className="text-[13px] leading-snug text-wa-meta">
              {dealerWord(lang, 'payPaidOn', { date: on })}
            </p>
          ) : null}
          {paymentId ? (
            <span className="mt-1 inline-block text-[14px] font-medium text-wa-bubble-text underline decoration-wa-meta underline-offset-2">
              {dealerWord(lang, 'viewReceipt')}
            </span>
          ) : null}
        </Block>
      </CardBox>
    );
  }
  if (state === 'sent' && amountPaise !== null) {
    const due = longDay(dueOn, lang);
    const overdue = /^\d{4}-\d{2}-\d{2}$/.test(dueOn ?? '') && (dueOn as string) < istToday();
    return (
      <CardBox kind="payment">
        <Block>
          <p className="text-[14px] font-medium leading-snug">
            {due
              ? dealerWord(lang, 'billLine', { amount: rupees(amountPaise), date: due })
              : dealerWord(lang, 'billLineNoDate', { amount: rupees(amountPaise) })}
          </p>
          {overdue ? (
            <p className="text-[13px] font-medium leading-snug text-danger">
              {dealerWord(lang, 'billOverdue')}
            </p>
          ) : null}
        </Block>
      </CardBox>
    );
  }
  return (
    <CardBox kind="payment">
      <Block>
        <p className="text-[14px] leading-snug">{dealerWord(lang, 'payPreparing')}</p>
      </Block>
    </CardBox>
  );
}

/**
 * The card inside an MDG setup message, drawn from the outlet's setup as it is
 * NOW — exactly as the app does: a message cannot change, so the card is never
 * what it said when it was posted. An outlet with no setup, or one already live
 * or lost, draws nothing and the message is just its words.
 */
export function SetupCardPreview({
  card,
  setup,
  canEdit,
  lang,
}: {
  card: SetupCardKind;
  setup: OutletSetupAdmin | null | undefined;
  canEdit: boolean;
  lang: DealerLang;
}) {
  if (!setupCardHasBody(card)) return null;
  if (setup === undefined) {
    return (
      <div className="mt-1 flex items-center gap-2 text-wa-meta" role="status">
        <Spinner size={14} />
      </div>
    );
  }
  if (!setup || !OPEN_STAGES.includes(setup.stage)) return null;
  switch (card) {
    case 'company':
      return <CompanyCardPreview setup={setup} canEdit={canEdit} lang={lang} />;
    case 'billing':
      return <BillingCardPreview setup={setup} canEdit={canEdit} lang={lang} />;
    case 'payment':
      return <PaymentCardPreview setup={setup} lang={lang} />;
    case 'started':
      return (
        <CardBox kind="started">
          <Block>
            <p className="flex items-center gap-1.5 text-[14px] font-medium leading-snug">
              <Check width={14} strokeWidth={2.5} className="shrink-0 text-success" aria-hidden />
              {dealerWord(lang, 'started')}
            </p>
          </Block>
        </CardBox>
      );
    default:
      return null;
  }
}

// ── The setup as one card (ADR 0059) ──────────────────────────────────────

/** Hindi, Hinglish and English always; a language with no line of its own reads the English one (`langEntry`). */
type Words3 = PerLang<string>;
const STEP_WORDS: Record<string, Words3> = {
  company: { hi: 'कंपनी', hl: 'Company', en: 'Company' },
  billing: { hi: 'बिल का पता', hl: 'Bill ka pata', en: 'Bill address' },
  payment: { hi: 'भुगतान', hl: 'Payment', en: 'Payment' },
  logins: { hi: 'लॉगिन', hl: 'Login', en: 'Logins' },
  start: { hi: 'शुरू', hl: 'Shuru', en: 'Start' },
};
const JOURNEY_TITLE: Words3 = {
  hi: 'डीलर कवच शुरू करें',
  hl: 'Dealer Kavach shuru karein',
  en: 'Start Dealer Kavach',
};
const progressWords = (done: number, total: number, lang: DealerLang): string =>
  lang === 'hi' ? `${total} में से ${done} पूरे` : `${done} of ${total} done`;

/**
 * The dealer's "डीलर कवच शुरू करें" card as the team sees it: the same five steps, the
 * same "3 of 5 done" bar, the current step's own preview open inside it. Read-only.
 */
export function SetupJourneyPreview({
  setup,
  portalLogins,
  portalLoginsFailed,
  canEdit,
  lang,
}: {
  setup: OutletSetupAdmin;
  portalLogins: PortalLoginState[] | undefined;
  portalLoginsFailed: boolean;
  canEdit: boolean;
  lang: DealerLang;
}) {
  const steps = (setup.strip ?? []).filter((s) => s.step in STEP_WORDS);
  const done = steps.filter((s) => s.state === 'done' || s.state === 'skipped').length;
  const pct = steps.length > 0 ? Math.round((done / steps.length) * 100) : 0;
  const answerOf = (step: string): string | null => {
    if (step === 'company') return setup.company ? companyLabel(setup.company, lang) : null;
    if (step === 'billing') return setup.billing?.name ?? null;
    if (step === 'logins') return setup.loginsNeeded.join(' · ') || null;
    return null;
  };
  return (
    <section
      title={PREVIEW_TITLE}
      data-testid="setup-journey-preview"
      className="w-[340px] max-w-full overflow-hidden rounded-lg border border-wa-divider bg-wa-in text-wa-bubble-text shadow-[0_1px_2px_rgba(15,23,42,0.06),0_4px_12px_rgba(15,23,42,0.05)]"
    >
      <header className="px-3.5 pb-2 pt-2.5">
        <h4 className="text-[16px] font-semibold">{langEntry(JOURNEY_TITLE, lang)}</h4>
        <p className="mt-1 text-[12px] font-medium text-wa-meta">{progressWords(done, steps.length, lang)}</p>
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-wa-divider">
          <div className="h-full rounded-full bg-[#166534]" style={{ width: `${pct}%` }} />
        </div>
      </header>
      <ol>
        {steps.map(({ step, state }, i) => {
          const isDone = state === 'done' || state === 'skipped';
          const answer = isDone ? answerOf(step) : null;
          return (
            <li key={step} data-row={step} data-state={state} className={cn('flex gap-2.5 border-t border-wa-divider px-3.5 py-2', state === 'todo' && 'opacity-60')}>
              <span
                className={cn(
                  'grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-semibold',
                  isDone ? 'bg-[#166534] text-white' : state === 'current' ? 'border-2 border-wa-accent' : 'border border-wa-divider text-wa-meta',
                )}
              >
                {isDone ? <Check width={12} strokeWidth={3} /> : i + 1}
              </span>
              <div className="min-w-0 flex-1">
                {answer ? (
                  <>
                    <p className="text-[12px] text-wa-meta">{langEntry(STEP_WORDS[step]!, lang)}</p>
                    <p className="text-[14px] font-semibold [overflow-wrap:anywhere]">{answer}</p>
                  </>
                ) : (
                  <p className={cn(state === 'todo' ? 'text-[14px] text-wa-meta' : 'text-[14px] font-semibold')}>{langEntry(STEP_WORDS[step]!, lang)}</p>
                )}
                {state === 'current' && step === 'company' ? (
                  <>
                    <CompanyCardPreview setup={setup} canEdit={canEdit} lang={lang} />
                    <div className="mt-2">
                      <OwnWordsPicture lang={lang} />
                    </div>
                  </>
                ) : null}
                {state === 'current' && step === 'billing' ? <BillingCardPreview setup={setup} canEdit={canEdit} lang={lang} /> : null}
                {state === 'current' && step === 'payment' ? <PaymentCardPreview setup={setup} lang={lang} /> : null}
                {state === 'current' && step === 'logins' && setup.loginsNeeded.length > 0 ? (
                  <PortalLoginPreview
                    portals={setup.loginsNeeded}
                    states={portalLogins}
                    failed={portalLoginsFailed}
                    canEdit={canEdit}
                    lang={lang}
                  />
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

// ── The complaint box (`message.complaint`, ADR 0052) ──────────────────────

/** The few words of the box that are the app's own (everything else comes from the complaint, already in the dealer's language). */
const CW = {
  file: { hi: 'शिकायत दर्ज करें', hl: 'Complaint darj karein', en: 'File complaint' },
  change: { hi: 'बदलें', hl: 'Badlein', en: 'Change' },
  leave: { hi: 'रहने दें', hl: 'Rehne do', en: 'Leave it' },
  ack: { hi: 'क्या अब ठीक चल रहा है?', hl: 'Kya ab theek chal raha hai?', en: 'Is it working now?' },
  yes: { hi: 'हाँ, ठीक हो गया', hl: 'Haan, theek ho gaya', en: "Yes, it's fixed" },
  no: { hi: 'नहीं, अभी भी ख़राब है', hl: 'Nahi, abhi bhi kharab hai', en: 'No, still not working' },
  number: { hi: 'शिकायत नंबर', hl: 'Complaint number', en: 'Complaint number' },
  engineer: { hi: 'इंजीनियर', hl: 'Engineer', en: 'Engineer' },
  type: { hi: 'या यहाँ लिखें', hl: 'Ya yahan likhein', en: 'Or type the answer' },
  filing: { hi: 'शिकायत दर्ज हो रही है। एक मिनट लगेगा।', hl: 'Complaint darj ho rahi hai. Ek minute lagega.', en: 'Filing your complaint. This takes a minute.' },
  telling: { hi: 'इंडियन ऑयल को बताया जा रहा है। ज़रा रुकिए।', hl: 'IndianOil ko bataya ja raha hai. Zara rukiye.', en: 'Telling IndianOil. One moment.' },
  checkNow: { hi: 'अभी देखें', hl: 'Abhi dekhein', en: 'Check now' },
} as const;

const COMPLAINT_CAPTION =
  'Complaint box. This is the dealer’s screen now, with the answers they can tap.';
const COMPLAINT_MAIL_CAPTION = 'The dealer also sees the e-mail to send under this.';

function ComplaintSteps({ steps, lang }: { steps: ComplaintStep[]; lang: DealerLang }) {
  if (steps.length === 0) return null;
  return (
    <ol className="m-0 flex list-none flex-col rounded-md bg-wa-in px-2.5 py-2">
      {steps.map((st, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={st.key} data-complaint-step={st.key} data-state={st.state} className="flex gap-2.5">
            <span className="flex flex-col items-center">
              <span
                aria-hidden
                className={cn(
                  'flex size-5 shrink-0 items-center justify-center rounded-full border',
                  st.state === 'done' && 'border-success bg-success text-white',
                  st.state === 'current' && 'border-wa-accent bg-wa-in',
                  st.state === 'todo' && 'border-wa-divider bg-wa-in',
                  st.state === 'failed' && 'border-danger bg-danger text-white',
                )}
              >
                {st.state === 'done' ? <Check width={12} strokeWidth={3} /> : null}
                {st.state === 'failed' ? <X width={12} strokeWidth={3} /> : null}
                {st.state === 'current' ? <span className="size-2 rounded-full bg-wa-accent" /> : null}
              </span>
              {last ? null : (
                <span
                  aria-hidden
                  className={cn('my-0.5 w-px flex-1', st.state === 'done' ? 'bg-success' : 'bg-wa-divider')}
                />
              )}
            </span>
            <span className={cn('flex min-w-0 flex-col pb-2', last && 'pb-0')}>
              <span
                className={cn(
                  'min-w-0 break-words text-[13px] leading-5',
                  st.state === 'current' && 'font-medium',
                  st.state === 'todo' && 'text-wa-meta',
                  st.state === 'failed' && 'font-medium text-danger',
                )}
              >
                {sayIn(st.label, lang)}
              </span>
              {st.at ? (
                <span className="text-[12px] leading-snug text-wa-meta">{shortDay(st.at, lang)}</span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** The open question: its words, then every answer the dealer can tap, as the app draws them. */
function ComplaintQuestionPreview({
  question,
  lang,
}: {
  question: NonNullable<ComplaintDealerView['question']>;
  lang: DealerLang;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="break-words text-[14px] leading-snug">{sayIn(question.prompt, lang)}</p>
      {question.options.map((o) => (
        <FakeButton
          key={o.id}
          className="flex min-h-11 w-full flex-col justify-center rounded-lg border border-wa-divider bg-wa-chip px-3 py-2 text-start text-[15px] text-wa-bubble-text"
        >
          <span className="min-w-0 break-words font-medium leading-snug">{sayIn(o.label, lang)}</span>
          {o.hint ? (
            <span className="min-w-0 break-words text-[12px] font-normal leading-snug text-wa-meta">
              {sayIn(o.hint, lang)}
            </span>
          ) : null}
        </FakeButton>
      ))}
      {question.input ? (
        <span
          aria-hidden
          className="flex h-11 w-full items-center rounded-lg border border-wa-divider bg-wa-in px-3 text-[14px] text-wa-meta"
        >
          {sayIn(CW.type, lang)}
        </span>
      ) : null}
    </div>
  );
}

/**
 * The complaint box under an MDG message (`message.complaint`): the dealer's own box, drawn read-only
 * with the same parts in the same order. Like the app, only the message the complaint names as its live
 * box draws it; every other message of the complaint keeps just its words. The words of the box come
 * from the complaint in the language the dealer reads (`boxes.lang`).
 */
export function ComplaintPreview({
  complaintId,
  messageId,
  boxes,
  fallbackLang,
}: {
  complaintId: string;
  messageId: string;
  boxes: DealerViewValue['complaints'];
  fallbackLang: DealerLang;
}) {
  if (!boxes) return null;
  const view = boxes.complaints.find((c) => c.id === complaintId);
  if (!view || view.liveMessageId !== messageId) return null;
  const lang = (boxes.lang in DEALER_LANGUAGES ? boxes.lang : fallbackLang) as DealerLang;
  const status = sayIn(view.statusLine, lang);
  const screen = view.screen;
  return (
    <div data-complaint data-screen={screen} title={PREVIEW_TITLE} className="mt-1 flex flex-col gap-1.5">
      <Block>
        <div className="flex items-start gap-2">
          <span
            aria-hidden
            className="mt-px flex size-7 shrink-0 items-center justify-center rounded-full bg-wa-in text-wa-accent-strong"
          >
            <Wrench width={15} strokeWidth={2} />
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-[12px] leading-snug text-wa-meta">
              {sayIn(view.routeLabel, lang)}
              {view.number ? ` · ${sayIn(CW.number, lang)} ${view.number}` : ''}
            </span>
            <span className="min-w-0 break-words text-[14px] font-medium leading-snug">
              {sayIn(view.title, lang)}
            </span>
          </div>
        </div>

        <div className="mt-2.5 flex flex-col gap-2">
          {screen === 'asking' || screen === 'ack_reason' ? (
            view.question ? <ComplaintQuestionPreview question={view.question} lang={lang} /> : null
          ) : null}

          {screen === 'confirm' ? (
            <>
              {view.summary?.length ? (
                <dl className="m-0 flex flex-col divide-y divide-wa-divider rounded-md bg-wa-in px-2.5 py-0.5">
                  {view.summary.map((row, i) => (
                    <div key={i} className="flex flex-col gap-0.5 py-1.5">
                      <dt className="text-[12px] leading-snug text-wa-meta">{sayIn(row.label, lang)}</dt>
                      <dd className="m-0 min-w-0 break-words text-[13px] leading-snug">
                        {sayIn(row.value, lang)}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              <FakeButton className={PRIMARY_BUTTON}>{sayIn(CW.file, lang)}</FakeButton>
              <FakeButton className={SECONDARY_BUTTON}>{sayIn(CW.change, lang)}</FakeButton>
              <FakeButton className="flex h-9 w-full items-center justify-center text-[14px] text-wa-accent-strong">
                {sayIn(CW.leave, lang)}
              </FakeButton>
            </>
          ) : null}

          {screen === 'filing' ? <p className="text-[13px] leading-snug text-wa-meta">{status || sayIn(CW.filing, lang)}</p> : null}
          {screen === 'acknowledging' ? (
            <p className="text-[13px] leading-snug text-wa-meta">{status || sayIn(CW.telling, lang)}</p>
          ) : null}

          {screen === 'ack' ? (
            <>
              <ComplaintSteps steps={view.steps} lang={lang} />
              <EngineerLine view={view} lang={lang} />
              <p className="break-words text-[14px] leading-snug">{sayIn(CW.ack, lang)}</p>
              <FakeButton className={PRIMARY_BUTTON}>{sayIn(CW.yes, lang)}</FakeButton>
              <FakeButton className={SECONDARY_BUTTON}>{sayIn(CW.no, lang)}</FakeButton>
            </>
          ) : null}

          {screen === 'tracking' || screen === 'done' || screen === 'failed' || screen === 'cancelled' ? (
            <>
              <ComplaintSteps steps={view.steps} lang={lang} />
              {screen === 'tracking' ? <EngineerLine view={view} lang={lang} /> : null}
              {status ? <p className="break-words text-[13px] leading-snug">{status}</p> : null}
              {screen === 'tracking' && view.question ? (
                <ComplaintQuestionPreview question={view.question} lang={lang} />
              ) : null}
              {screen === 'tracking' && view.canCheckNow ? (
                <span aria-hidden className="self-start text-[13px] font-medium text-wa-accent-strong">
                  {sayIn(CW.checkNow, lang)}
                </span>
              ) : null}
            </>
          ) : null}
        </div>
      </Block>
      <AdminCaption>
        {COMPLAINT_CAPTION}
        {view.vendorMail || view.reminderMail ? ` ${COMPLAINT_MAIL_CAPTION}` : ''}
      </AdminCaption>
    </div>
  );
}

function EngineerLine({ view, lang }: { view: ComplaintDealerView; lang: DealerLang }) {
  const e = view.engineer;
  if (!e || (!e.name && !e.phone && !e.etaHours)) return null;
  return (
    <div className="flex flex-col gap-0.5 rounded-md bg-wa-in px-2.5 py-1.5">
      <span className="text-[12px] leading-snug text-wa-meta">{sayIn(CW.engineer, lang)}</span>
      {e.name ? <span className="break-words text-[13px] font-medium leading-snug">{e.name}</span> : null}
      {e.phone ? <span className="select-text break-all text-[13px] leading-snug tabular-nums">{e.phone}</span> : null}
    </div>
  );
}
