/**
 * The AI first line on dealer support.
 *
 * A dealer sends a message. Today an unassigned ticket appears and a person
 * answers it, often forty minutes later. The first line is a machine that reads
 * the message, looks the answer up in MDG's own records, and either replies in
 * about three seconds or steps aside and leaves the ticket exactly where a human
 * would have found it.
 *
 * THE THREE PROPERTIES THIS FILE EXISTS TO ENFORCE
 * ------------------------------------------------
 * 1. THE ROUTER CANNOT WRITE, AND THE WRITER CANNOT READ. The routing model's
 *    entire output is {@link AiPlan}: labels out of {@link AI_FIRSTLINE_INTENTS}
 *    and a few scalars. There is no field on it a sentence fits in. Code maps
 *    each label to a lookup, runs it, and only THEN hands the facts to a second
 *    model that writes the reply — a model with no tools, no database, and
 *    nothing in front of it but this turn's own figures. So no sentence a dealer
 *    writes can point a lookup at another outlet: the parameter does not exist.
 * 2. AN AI MESSAGE IS AN ADMIN MESSAGE. There is no `'ai'` sender role — see
 *    {@link MessageAiMeta} for the screen that would break if there were.
 * 3. AN AI THREAD IS AN ORDINARY OPEN THREAD. There is no fourth
 *    `ConversationStatus`; the machine's state lives in the optional
 *    {@link ConversationAiState} block instead. A fifth status would drop the
 *    thread out of every inbox tab and four of the five counts while the dealer
 *    sat waiting.
 *
 * WHAT V2 CHANGED, AND WHAT IT DID NOT
 * ------------------------------------
 * v1 could only emit one of about thirty sentences a person wrote, so two
 * different questions that landed on the same fact got the SAME sentence, word
 * for word. That happened at a live outlet on the first real conversation and it
 * is what this version exists to fix. The templates did not go anywhere: they
 * are now the FALLBACK. If the written reply fails any check in `fence.ts`, the
 * hand-written sentence for that same fact is posted instead and the dealer is
 * told nothing. That is the hinge of the whole design — it is what lets the
 * fence be brutally strict, because being strict costs a nicer sentence and
 * never an answer.
 *
 * Nothing here reaches a dealer until that dealer's own
 * {@link DealerFirstLineMode} is switched on, and it is `'OFF'` for everybody
 * until somebody at MDG says otherwise.
 */

/**
 * The languages the dealer app speaks, and therefore the only ones the first line
 * may answer in: `hi` (Hindi, and Hindi in English letters), `en` and `or` (Odia,
 * ଓଡ଼ିଆ — added with the fourth reader language).
 *
 * NOT `ASSIST_LANGS`. That list belongs to the landing-page assistant, whose
 * audience is an anonymous visitor on mdgservices.in; this one belongs to a
 * logged-in dealer. They held the same two values until Odia was added here (the
 * marketing widget stays Hindi and English), and importing one into the other
 * would tie a dealer's support reply to a decision made about a marketing widget.
 *
 * It is also NOT `User.lang`, which is the language the dealer set in the app.
 * This is the language of THIS message: an owner whose app is in English still
 * types "aaj ka DSR aaya kya" and should be answered the way they asked.
 */
export const AI_FIRSTLINE_LANGS = ['hi', 'en', 'or'] as const;
export type AiFirstLineLang = (typeof AI_FIRSTLINE_LANGS)[number];

/**
 * Which machine answered a turn.
 *
 * `router` is the v2 pipeline: a model picks closed labels, code runs the
 * lookups those labels name, a second model phrases the result. `brief` reads a
 * whole briefing of the dealer's records — filtered for who can read the thread
 * — and answers from it in one call. `agent` is the owners'-chat agent with
 * tools (ADR 0041 §6): it looks things up and acts through tools, a few calls a
 * turn, and its words pass the same fence. Recorded per turn so they can be
 * compared on the same screen.
 */
export const AI_FIRSTLINE_ENGINES = ['router', 'brief', 'agent'] as const;
export type AiFirstLineEngine = (typeof AI_FIRSTLINE_ENGINES)[number];

/**
 * Who a reply may be read by, which decides what it may contain.
 *
 * A reply is cleared for the LOWEST-clearance person who can read the thread:
 * an owner's own support thread is `owner`; the manager's group thread, which
 * the manager and every owner read, is `manager`.
 */
export const AI_AUDIENCES = ['owner', 'manager'] as const;
export type AiAudience = (typeof AI_AUDIENCES)[number];

/**
 * Every label the model is allowed to emit, and nothing else.
 *
 * The list is derived from what the lookups can ACTUALLY answer, not from what a
 * dealer might plausibly ask. That direction matters: a label with no lookup
 * behind it is a promise the code cannot keep, and the failure it produces is
 * the worst kind — a confident reply about a service the dealer is not even on.
 * When the machine cannot place a message on this list it emits `other`, which
 * is a handoff, which is a person. Giving up is a supported outcome here, not an
 * error path.
 *
 * The comment on each label is the question a dealer actually types, in the
 * words they actually use.
 */
export const AI_FIRSTLINE_INTENTS = [
  /** "namaste", "hello sir", "kaise ho" — an opening with no question in it yet. */
  'greeting',
  /** "aaj ka DSR aaya?" — is today's Daily Sales Report ready. */
  'dsr_status',
  /** "22 tarikh ka DSR bhejo" — the report for one named day. */
  'dsr_for_date',
  /** "DSR dobara bhej do, delete ho gaya" — send the same report again. */
  'dsr_reshare',
  /** "aaj ki density kya hai" — the density reading recorded for today. */
  'density_today',
  /** "density kyun nahi aayi" — why is a day's density figure missing. */
  'density_missing',
  /** "kal ki density batao" — the reading for an earlier named day. */
  'density_backdate',
  /** "last density kab ki hai" — the most recent reading, whenever it was. */
  'density_latest',
  /** "kya kya bhejna hai" — what Kavach is currently waiting on from the dealer. */
  'kavach_asks',
  /** "fire extinguisher kab check hua tha" — when a task was last verified. */
  'kavach_last_verified',
  /** "is mahine ke total points kitne hue" — the team's points for a month. */
  'staff_total',
  /** "Ramesh ke kitne points hain" — one named employee's points. */
  'staff_person',
  /** "Suresh ki chhutti lagi hai kya" — whether an employee is marked on leave. */
  'staff_leave',
  /** "points kab submit hue the" — when the last batch was finalised. */
  'staff_last_batch',
  /**
   * "water ingress ka status kya hai", "kal pani ki jaanch hui thi kya" — where
   * their own tank-water checks stand for a day.
   *
   * THE BIGGEST SINGLE HOLE THE FIRST REAL PRODUCTION LOG FOUND. Two dealers
   * asked this in eleven turns and both went to a person as `no_intent`: the
   * router understood the question perfectly and had no label to put it on,
   * because the label set is derived from what the lookups can answer and there
   * was no lookup. What a dealer may be told is COUNTS AND THEIR OWN SCHEDULE —
   * how many of a day's windows are recorded out of how many the day has, and
   * which window is open right now. A percentage, a named missed window from a
   * past day and any compliance finding are NOT on that list; see
   * `tools.ts::waterIngressDay`, which is where the line is actually drawn.
   */
  'water_ingress_status',
  /**
   * "hamara GST number kya hai", "explosive licence kab tak valid hai", "pump ka
   * SAP code batao" — one fact off their own outlet's registration file.
   *
   * The twenty-five fields an admin fills in on the Info tab, plus whatever
   * pairs an admin has added by hand and marked as the dealer's to see. These
   * are facts the dealer FILED — their own GSTIN, their own licence number —
   * and the commonest reason a pump owner opens a chat window is that the paper
   * with it on is at home and the tanker driver is at the gate.
   *
   * WHAT DECIDES WHAT MAY BE SAID IS THE CATALOG, NOT THIS COMMENT. Every field
   * carries `dealerVisible` in `dealer/profile.ts`, and the lookup filters on
   * it. An admin-authored pair is OFF until somebody turns it on, because a pair
   * somebody typed by hand is as likely to be MDG's note about a dealer as it is
   * to be a fact belonging to them.
   */
  'outlet_profile',
  /** "hamari kaunsi services chalu hain" — which services this outlet is on. */
  'services_list',
  /** "aaj ka kaam hua kya" — whether a named service ran, and what it did. */
  'service_log',
  /**
   * "purane papers kahan hain", "kaunsa paper expire ho raha hai", "meri fire
   * NOC kab tak valid hai", "papers ki tarikh batao" — what is on file for this
   * outlet, and how long each of it is still good for.
   *
   * ONE LABEL FOR BOTH HALVES OF THAT QUESTION, NOT TWO. "What do I hold" and
   * "when does it run out" are the same sentence to a dealer, and a second
   * label would mean the router picking between them on wording — which is
   * exactly how one licence comes to have two answers depending on how it was
   * asked about.
   *
   * WHERE THE DATE COMES FROM, AND WHY IT CANNOT DISAGREE WITH `outlet_profile`.
   * The validity lives on the FILED PAPER. Accepting a paper of a kind that
   * names a `profileFieldKey` writes that date onto the outlet file's matching
   * field, one way and never back — so for the three catalog licences the Info
   * tab is a COPY of what this label reads, and the two paths are quoting one
   * number. A paper whose kind names no profile field (a Fire NOC) has no entry
   * on the Info tab to disagree with.
   */
  'records_list',
  /**
   * "wo licence wali file bhej do", "fire NOC bhej do" — send one filed
   * document back into the chat.
   *
   * NO LONGER A PERMANENT HANDOFF, and the one thing that changed is that the
   * plan can now say WHICH paper: {@link AiPlanAsk.documentKindHint}. Until it
   * could, the only available behaviours were "guess" and "stand down", and
   * re-sending the WRONG filed document is a data-handling incident rather
   * than a bad answer — nothing in this product can recall a message.
   *
   * IT STILL STANDS DOWN ON ANYTHING BUT A CLEAN MATCH. One paper of that kind
   * on file sends; none, or more than one, is a person. That is the line
   * `matchEmployee` draws for two Rameshes, applied to a certificate.
   */
  'record_send',
  /** "kya kya paper baaki hai" — which papers MDG is still waiting for. */
  'docs_pending',
  /** "kisi se baat karao", "call me" — an explicit request for a person. */
  'talk_to_human',
  /**
   * "ab kya karna hai", "kuch pending hai kya", "what do I need to do now" —
   * what is outstanding, either way.
   *
   * The label the production incident was missing. "What do I need to do now?"
   * is an ordinary follow-up and v1 had nothing to place it on, so it fell to
   * `other` and the thread went to a person on the dealer's second message.
   */
  'todo',
  /** "thank you", "shukriya", "theek hai", "ok ji" — an acknowledgement with no question in it. */
  'thanks',
  /** Friendly talk with no question about their outlet in it. */
  'smalltalk',
  /**
   * None of the above.
   *
   * The give-up label, and it must stay cheap to reach. A model that is rewarded
   * for always finding a label is a model that answers a complaint about a
   * pending payment with last Tuesday's density reading.
   */
  'other',
] as const;
export type AiFirstLineIntent = (typeof AI_FIRSTLINE_INTENTS)[number];

/**
 * A fuel grade, in the vocabulary the rest of the platform already speaks.
 *
 * Deliberately the four keys `dsr/products.ts` and `tt/materials.ts` both
 * produce — `MS`, `HSD`, `XP`, `XG` — so a hint the model emits joins straight
 * onto a product row without a translation table nobody maintains.
 *
 * It is a closed list rather than a free string for the same reason everything
 * else here is: a grade name the model invented would go into a lookup, miss,
 * and turn into a handoff at best. A dealer asking about a grade outside this
 * list simply produces no hint, and the answer then covers every grade the
 * outlet takes — which is the right answer to an ambiguous question anyway.
 */
export const AI_PRODUCT_HINTS = ['MS', 'HSD', 'XP', 'XG'] as const;
export type AiProductHint = (typeof AI_PRODUCT_HINTS)[number];

/**
 * ONE thing the dealer asked about, with the scalars that belong to THAT ask.
 *
 * The scalars are per-ask and not on the plan, and that is not tidiness. "22
 * tarikh ka DSR bhejo aur aaj ki density batao" carries two different days; a
 * flat `date` forces one of them onto both lookups, and the answer then names a
 * day the lookup never read. That is the authoritative-figure fault in
 * miniature — a sentence saying a figure matters while the calculation read
 * another — and this codebase has been audited for it once already.
 */
export interface AiPlanAsk {
  intent: AiFirstLineIntent;
  /**
   * An IST calendar day, `YYYY-MM-DD`. IST days are strings everywhere in this
   * codebase and this is no exception: the moment a business day becomes a
   * `Date` it acquires a timezone it does not have.
   */
  date?: string;
  /** An IST calendar month, `YYYY-MM`. */
  month?: string;
  /**
   * An employee's name as the dealer typed it — "Ramesh", "ramesh kumar".
   *
   * A string, and the only one, but NOT a hole in the rule above. It is a LOOKUP
   * KEY, never output: it is matched against the dealer's own employee list, and
   * what a dealer reads back is the name stored on that employee record. A value
   * that matches nobody is a `tool_refused` handoff, not a guess. The schema caps
   * it at a length and a shape a name fits in and a sentence does not.
   */
  personName?: string;
  /** Which grade the question was about, when it named one. */
  productHint?: AiProductHint;
  /**
   * WHICH outlet-profile field an `outlet_profile` ask named, when it named one.
   *
   * A SHAPED STRING AND NOT A CLOSED ENUM, and it is the second such field on
   * this object after `personName` — for exactly the reason that one gives, and
   * with exactly the same guarantee. It is a LOOKUP KEY, never output: it is
   * matched against the keys THIS OUTLET actually holds, and what a dealer reads
   * back is the label stored on that record. A value that matches nothing is not
   * a guess, it is the unspecific answer — the list of what is on file.
   *
   * IT CANNOT BE AN ENUM, because half the fields it addresses do not exist at
   * build time. Twenty-five come from the catalog and are keys any enum could
   * carry; the rest are pairs an admin typed for one dealer, whose keys are
   * slugs of their own labels. An enum over the catalog alone would mean ticking
   * "the dealer may ask about this" on a custom pair bought nothing at all — the
   * label would be listed as held and could never be retrieved.
   *
   * THE SHAPE IS THE GUARD. Letters, digits and hyphens, sixty characters: a
   * catalog key (`explosiveLicenceNo`) and a slug (`fire-noc`) both fit, and a
   * sentence does not. A value shaped like prose is evidence the model is trying
   * to write, and the right answer to that is to reject the plan.
   *
   * IT IS ALSO WHAT KEEPS THE FENCE FROM COSTING AN ANSWER. `templates.ts` may
   * not name a field it was not told about, so without this a refused reply
   * about a GSTIN would fall back to a sentence that answers nothing, and this
   * subsystem's governing promise — a fence failure costs fluency, never an
   * answer — would stop being true for one whole label.
   */
  profileFieldHint?: string;
  /**
   * WHICH filed paper a `records_list` or `record_send` ask named — the
   * `DocumentKind` code, `fire-noc`.
   *
   * THE FIELD THAT UNBLOCKS SENDING A DOCUMENT, and it is worth saying what it
   * does NOT do. `record_send` stood down on every message for one reason: the
   * plan carried nothing that said which paper, so the only two behaviours
   * available were to guess and to stand down. This does not make guessing
   * safe; it makes the ambiguity VISIBLE, so code can refuse it. One paper of
   * that kind on file sends. None, or more than one, is a person.
   *
   * A LOOKUP KEY, NEVER OUTPUT, exactly like the two strings above it. It is
   * matched — exactly, never fuzzily — against the codes of the papers THIS
   * OUTLET actually holds, and what a dealer reads back is the title stored on
   * the catalog row. Fuzzy matching is how the wrong certificate gets sent, and
   * nothing here can be recalled.
   *
   * SHAPED, NOT ENUMERATED, for the same reason `profileFieldHint` is: document
   * kinds are database rows an admin adds without a deploy, so no build-time
   * enum can carry them. The shape is the guard, and it happens to be the SAME
   * shape — every seeded code (`fire-noc`, `dto-trade-licence`) is already the
   * slug of its own title, which is also what `route.ts` already teaches the
   * model to emit for a name it does not recognise. A value shaped like prose
   * is evidence the model is trying to write, and the answer to that is to
   * reject the plan.
   *
   * A KEY THAT MATCHES NOTHING IS NOT A GUESS. On `records_list` it produces
   * the unspecific answer — everything on file, with where each stands — and
   * never "MDG does not hold your fire NOC", which would assert more than we
   * know and could contradict the outlet file. On `record_send` it stands down.
   */
  documentKindHint?: string;
}

/**
 * The router model's ENTIRE output. There is still no field on this object a
 * sentence fits in, and `aiPlanSchema` is `.strict()` at BOTH levels.
 *
 * WHAT CHANGED AND WHAT DID NOT. v1 carried one label; this carries up to three.
 * That widens what the machine may SELECT, not what it may SAY. The sentence a
 * dealer reads is written by a SECOND call that has no tools and no database,
 * and these labels are what decides which facts that call is allowed to see.
 *
 * Adding a `note`, a `summary`, an `answer` or a `reason` string HERE would
 * still be the mistake it always was: it would let the routing call — the one
 * that reads the dealer's raw text — put words in a reply, bypassing every fact
 * lookup and every fence downstream of it.
 */
export interface AiPlan {
  /** The language THIS message was written in, which is the language to answer in. */
  lang: AiFirstLineLang;
  /** Ordered, 1..{@link AI_PLAN_MAX_ASKS}. `asks[0]` is the primary; the reply leads with it. */
  asks: AiPlanAsk[];
}

/**
 * Three. The bound is the WRITER's attention, not the database's.
 *
 * Lookups run in parallel, so four cost the latency of the slowest and not the
 * sum. What bounds this is that a writer handed five unrelated fact blocks
 * starts attaching one block's date to another block's subject, and NO FENCE
 * CATCHES THAT — the date is sourced, it is merely on the wrong noun.
 */
export const AI_PLAN_MAX_ASKS = 3;

/**
 * What became of one turn of the first line.
 *
 * `SUPPRESSED` and `SUPERSEDED` are the two silences and they are not the same
 * thing. Suppressed means the machine declined to act at all (the dealer's mode
 * is off, the kill switch is down, the thread is already assigned to a person).
 * Superseded means it was acting and the world moved underneath it — most often
 * the dealer sent another message, or an admin picked the ticket up, while the
 * model was still thinking. Keeping them apart is what lets somebody read the
 * turn log and tell "we chose not to" from "we lost the race".
 *
 * `SHADOW` is a turn that ran end to end and posted nothing, because the dealer
 * is in `'SHADOW'` mode. It is its own outcome rather than a flag on `ANSWERED`
 * so that no count of what the machine said can ever accidentally include a week
 * of dress rehearsal.
 */
export const AI_TURN_OUTCOMES = [
  'ANSWERED',
  'HANDED_OFF',
  'SUPPRESSED',
  'SUPERSEDED',
  'SHADOW',
] as const;
export type AiTurnOutcome = (typeof AI_TURN_OUTCOMES)[number];

/**
 * Why a thread went to a person. A closed list, and it stays closed.
 *
 * THERE IS NO CONFIDENCE SCORE ANYWHERE IN THIS STACK, and that is a decision
 * rather than an omission: `generateContent` as this codebase calls it returns
 * no logprobs, so any number we printed next to "confidence" would be one we
 * made up. So handing off is not a threshold — it is an enumeration of things
 * that HAPPENED. Every entry below is an event somebody can point at.
 *
 * That is also the cheaper design and by a long way the easier one to explain.
 * An admin at nine at night reading "the dealer attached a photo" understands
 * immediately why the machine stood down. "Confidence 0.62" tells them nothing
 * they can act on and invites an argument about the threshold.
 */
export const AI_HANDOFF_REASONS = [
  /** The dealer sent a file the first line does not read, or a voice note it could not make out (or is not listening to). */
  'attachment',
  /** A manager's group thread — several people are talking, so a machine should not. */
  'group_thread',
  /** They asked for a person, in any language. Always granted, never argued with. */
  'asked_for_human',
  /** The input guard stopped it before the model saw it (abuse, an injection attempt). */
  'guard_in',
  /** This dealer has used their turns for the day. */
  'quota',
  /** The first line's own daily budget is spent. Its own purse — see the AiTurn cost fields. */
  'budget',
  /** The machine has already answered this thread more times than it should have. */
  'repeat',
  /**
   * @deprecated Emitted by v1 only. The premise it stood on — a second message
   * means the first answer missed — is false in a conversational product, and it
   * fired on "What do I need to do now?" on the very first real conversation.
   * Replaced by `dissatisfied`, `repeat_miss`, `same_answer` and the
   * `quickFollowUp` review flag. Never emitted again; never removed either — a
   * month of production rows carry it and the admin log renders a label per
   * reason, so deleting the value would blank those rows.
   */
  'follow_up',
  /**
   * The dealer said the answer was wrong, in words that judge the ANSWER.
   *
   * Matched against a code-side bilingual phrase list before any model call, and
   * only on a thread the machine had just answered. A bare "nahi" is NOT on that
   * list and must never be: "abhi tak nahi aaya" means "it hasn't arrived yet",
   * which is a question, not a complaint.
   */
  'dissatisfied',
  /**
   * Two turns running the machine failed to produce a fact.
   *
   * `streak` counts successes and a handoff resets it to zero, so under v1 an
   * endlessly failing thread tripped nothing at all. Nobody gets three apologies.
   */
  'repeat_miss',
  /**
   * The body about to be posted is byte-identical to one we posted here inside
   * half an hour.
   *
   * This is the production incident turned into its own permanent detector: two
   * different questions produced the same sentence because both resolved to the
   * same underlying fact. Accurate; reads as the machine not listening.
   */
  'same_answer',
  /** The model returned `other`, or no label the code could place. */
  'no_intent',
  /** The lookup ran and declined — no such employee, no report for that day, service not on. */
  'tool_refused',
  /** The lookup threw. A person answers; nobody gets an apology from a machine. */
  'tool_error',
  /** The output guard rejected the finished template before it was posted. */
  'guard_out',
  /** The model returned something that is not a valid plan. Malformed JSON, an unknown label. */
  'bad_router_output',
  /** The model call itself failed. */
  'model_error',
  /** The vendor was busy or too slow, and a dealer waiting on a spinner is worse than a person. */
  'vendor_busy',
  /**
   * The briefing engine read the dealer's records and decided a person must
   * handle this — money, a dispute, a change only MDG can make. Not a failure:
   * the machine did its job, and a ticket was raised.
   */
  'escalated',
  /**
   * The briefing engine wrote an answer and the fence could not account for
   * every figure, date or name in it — twice. The answer was not sent; a ticket
   * was raised instead.
   */
  'could_not_verify',
  /**
   * Only "ok", "thanks", "ji", a thumbs-up — nothing to answer. No reply, no
   * ticket, and the reply clock is not started by it.
   */
  'ack',
  /**
   * A person at MDG replied in this chat less than the quiet window ago
   * (`Conversation.replyQuietUntil`), so the machine stayed out of a live
   * conversation. The message was added to the open ticket, if there is one.
   */
  'quiet_reply',
  /**
   * A person is "on it" for the open ticket (`Ticket.promise`) and the message
   * was about that matter, or the machine could not tell. It stayed out and the
   * message was added to the ticket.
   */
  'on_it',
  /**
   * The message was the dealer's typed answer to a question MDG's complaint box had open
   * (ADR 0052): it was applied to the complaint and the first line stayed out, so the
   * dealer is not answered twice.
   */
  'complaint_answer',
  /**
   * The message was the dealer's typed answer to a question MDG's work-permit box had open
   * (ADR 0053): it was applied to the permit and the first line stayed out.
   */
  'work_permit_answer',
] as const;
export type AiHandoffReason = (typeof AI_HANDOFF_REASONS)[number];

/**
 * What happened to the writer on this turn. ONE enum rather than two booleans,
 * so the states cannot contradict each other, and `'skipped'` carries WHY —
 * a writer that silently degrades to v1 under vendor latency looks exactly like
 * the feature working, because every dealer gets a correct template and nobody
 * complains.
 */
export const AI_WRITER_DISPOSITIONS = [
  /** The writer's sentence was posted. */
  'prose',
  /** The writer ran and the fence (or a timeout, or bad JSON) rejected it. */
  'fallback',
  /** Never called — see {@link AI_WRITER_SKIPS}. */
  'skipped',
  /** The switch or the writer budget. */
  'off',
] as const;
export type AiWriterDisposition = (typeof AI_WRITER_DISPOSITIONS)[number];

/**
 * Why the writer was never called on a turn that could otherwise have used it.
 *
 * A named field rather than an absent one, because "the writer keeps timing out"
 * and "the writer is working perfectly" are indistinguishable from the dealer's
 * side: both produce a correct template and nobody complains.
 */
export const AI_WRITER_SKIPS = [
  /** `thanks` — a template is the whole right answer, and 5 paise of nothing is not. */
  'no_facts',
  /** Less than `AI_FIRSTLINE_WRITER_MIN_MS` of the turn deadline was left. */
  'deadline',
  /** Too many facts, too many numbers, or over 6 KB. */
  'envelope_caps',
  /** The reshare path posts its own message and its own lead-in. */
  'reshare',
  /** The turn is standing down; there is no fact to phrase. */
  'handoff',
  /**
   * The answer IS an identifier, and it has to come out character for character.
   *
   * `outlet_profile` — a GSTIN, a licence reference, a terminal id. There is
   * nothing for a writer to improve about one and everything for it to get
   * wrong, and the fence's rule against restyling covers dates, not codes. Half
   * of these values are also letterless digit runs the fence correctly refuses
   * to source at all, so the writer would be overruled on every second turn and
   * the log would fill with refusals somebody would eventually "fix" by widening
   * a regex. This is the honest version of the same outcome, at half the cost.
   */
  'verbatim_fact',

  /* ── The three ways `writer: 'off'` happens ──────────────────────────── */
  //
  // `'off'` on its own conflates three genuinely different events, and an admin
  // looking at a day of template-only turns needs to know which: a PERSON
  // pressed the middle notch, we RAN OUT OF MONEY, or THE MACHINE TURNED ITS
  // OWN PROSE OFF. The first is a decision, the second is a forecast that was
  // wrong, and the third is a fault. They are not the same conversation.
  /** `AI_FIRSTLINE_WRITER_ENABLED` is false, or the database switch is at "Templates only". */
  'switch_off',
  /** The soft lid. Past ₹150 the templates take over and only variety is lost. */
  'writer_budget',
  /** The writer's own breaker: it has been failing the fence too often. */
  'fallback_breaker',
] as const;
export type AiWriterSkip = (typeof AI_WRITER_SKIPS)[number];

/**
 * The `ai` block on a Message — the ONLY thing that marks a message as machine-made.
 *
 * WHY THIS IS A NEW OPTIONAL FIELD AND NOT A NEW `senderRole` VALUE
 * ----------------------------------------------------------------
 * `mdg-admin/src/features/chat/MessageBubble.tsx` decides which side of the
 * thread a bubble belongs on with one line:
 *
 *     const adminSide = message.senderRole === 'admin';
 *
 * An unrecognised role is falsy there, so a message sent as `'ai'` would render
 * on the LEFT — visually identical to something the dealer typed, in the one
 * screen whose entire job is telling us from them. The role union is also a
 * Mongo enum that throws a ValidationError on an unknown value, and it is
 * written out four times across the vendored copies of this package.
 *
 * So an AI reply is `senderRole: 'admin'`, `system: false`, sent as the existing
 * "MDG System" user, and carries this block. A client that has never heard of it
 * ignores an unknown JSON key and draws an ordinary Support bubble — correct,
 * merely unlabelled — which is what lets the backend ship, and run a whole
 * shadow week, before any app is updated.
 */
export interface MessageAiMeta {
  /** Joins this message to its {@link AiTurn}. One turn posts at most one message. */
  turnId: string;
  /**
   * What this message IS. `'answer'` is a hand-written template filled with
   * figures; `'written'` is prose the writer model composed from this turn's
   * facts and the fence passed; `'handoff'` is the one warm line before a person
   * takes over; `'reshare'` re-sends something MDG already sent, which is a
   * different act from answering and is counted separately.
   *
   * `'written'` is separate from `'answer'` so that no later count of what the
   * machine said can silently merge template answers with composed ones. The two
   * carry different risk and are reviewed differently.
   */
  kind: 'answer' | 'written' | 'handoff' | 'reshare';
  intent: AiFirstLineIntent;
  /** Which hand-written template filled this message. The wording is auditable from here. */
  templateId: string;
  /**
   * The ticket this message told the dealer about, on an escalation. The bubble
   * looks the ticket up in the conversation's `tickets` to show where it stands
   * — the message itself is written once and never edited.
   */
  ticketId?: string;
  /**
   * Set when this was posted during a shadow run. Absent means live.
   *
   * A message can only be shadow-flagged if the experiment posted it on purpose;
   * ordinary shadow mode posts nothing at all and the TURN records `'SHADOW'`.
   * The flag exists so that if we ever do post during a rehearsal, no later count
   * of "what the machine told dealers" can quietly include it.
   */
  shadow?: boolean;
}

/** Where a thread stands with the machine. Not a conversation status — see below. */
export const AI_CONVERSATION_STATES = ['IDLE', 'ANSWERED', 'HANDED_OFF'] as const;
export type AiConversationState = (typeof AI_CONVERSATION_STATES)[number];

/**
 * The `ai` block on a Conversation.
 *
 * This is deliberately NOT a fourth `ConversationStatus`. `conversations.ts`
 * defines the "all" tab as `{status: {$in: ['OPEN','ASSIGNED']}}`, `/counts` runs
 * five fixed `countDocuments`, and `InboxPage.tsx` hardcodes four filter keys and
 * falls through its if-chain to label anything unknown "Resolved". A fifth status
 * would therefore make an AI-handled thread vanish from every tab and four of the
 * five counts, and appear as resolved in the fifth, while a dealer sat waiting on
 * it. The machine lives entirely inside `OPEN`.
 */
export interface ConversationAiState {
  state: AiConversationState;
  /** The turn that put the thread in this state. */
  turnId?: string;
  /**
   * When the machine last answered on this thread. Read together with `state`
   * to spot the dealer who writes straight back because the answer was wrong.
   */
  lastAnsweredAt?: string;
  /**
   * How many times running the machine has answered this thread with no person in
   * between. Reset when an admin posts. Feeds the `repeat` handoff reason: three
   * machine answers in a row is a conversation, and a conversation is a person's job.
   */
  streak: number;
  /** Why it stood down last, when it did. */
  lastReason?: AiHandoffReason;
  /**
   * Turns in a row the machine FAILED to produce a fact.
   *
   * `streak` counts successes; this counts failures, which is the thing worth
   * counting — a handoff resets `streak` to 0, so under v1 an endlessly failing
   * thread never tripped anything at all. At
   * `AI_FIRSTLINE_MISS_STREAK_MAX` the next dealer message goes straight to a
   * person with no model call at all.
   */
  missStreak: number;
  /**
   * When the run of misses last grew, as an ISO instant.
   *
   * The count alone is a lifetime tally, and read that way the gate above can
   * never lift: only an answer clears the streak, and the gate is what stops an
   * answer being attempted. A thread that reached the limit stayed dead — which
   * is exactly what happened to a dealer who asked twice about water ingress
   * before we had a lookup for it, and was still being refused after we built
   * one. Read together with `AI_FIRSTLINE_MISS_STREAK_WINDOW_MINUTES`, this makes
   * "twice running" mean twice recently. Absent on every thread that predates
   * the field, which correctly reads as long ago.
   */
  missStreakAt?: string;
  /**
   * The last body the machine posted here, truncated.
   *
   * Backs the `same_answer` guard with one string comparison and no second
   * `messages` query per turn.
   */
  lastAnswerBody?: string;
  /**
   * SECURITY OBSERVATIONS, and deliberately NOT `Conversation.flagged`.
   *
   * `flagged` means one thing — an assigned ticket missed its reply SLA — and it
   * is cleared by pickup, by any admin reply, by resolve and by reopen.
   * Storing a security marker there would mean an admin ANSWERING
   * THE DEALER silently erases it. An operational alarm should clear when the
   * work is done; an observation about a person's behaviour must survive being
   * replied to. Cleared by exactly one thing: `POST …/ai-guard/clear`.
   *
   * A counter, not a boolean: one injection attempt is a curious dealer and a
   * pattern is a person's job.
   */
  abuse?: {
    count: number;
    firstAt: string;
    lastAt: string;
    /** Rule NAMES only. Never the dealer's text — that is on the turn row. */
    lastRules: string[];
  };
}

/**
 * Whether the first line runs for one dealer, and how far.
 *
 * `'SHADOW'` runs the whole turn — guard, model, lookup, template — and posts
 * NOTHING. It writes an {@link AiTurn} with outcome `'SHADOW'`, so a week of it
 * produces a reviewable record of exactly what the machine would have said to
 * real dealers about real days, at real cost, with no dealer ever seeing it.
 */
export const DEALER_FIRSTLINE_MODES = ['OFF', 'SHADOW', 'ON'] as const;
export type DealerFirstLineMode = (typeof DEALER_FIRSTLINE_MODES)[number];

/**
 * Off, for everybody, until a named person turns it on for one named dealer.
 *
 * A default of `'ON'` would mean that adding a dealer to the platform silently
 * enrols them in being answered by a machine, and nobody would have decided that
 * about them. Every read of the mode must go through this default rather than
 * treating an absent value as enabled.
 */
export const DEALER_FIRSTLINE_MODE_DEFAULT: DealerFirstLineMode = 'OFF';

/**
 * An admin's judgement on one turn, recorded from the turn log.
 *
 * `'SHOULD_HAVE_HANDED_OFF'` says the answer was not wrong, it was merely the
 * wrong thing to do — the dealer needed a person and got a correct paragraph
 * about density instead.
 *
 * `'POORLY_WORDED'` says EVERY FACT WAS RIGHT AND THE SENTENCE WAS BAD, and it
 * exists because v2's writer composes free prose. Without it a reviewer marking
 * a clumsy-but-true reply has only `WRONG` to reach for, and three of those in a
 * day switch the whole first line off — so a fortnight of careful review would
 * disable the feature for being well supervised. It deliberately does NOT trip
 * the breaker; see {@link aiVerdictTripsBreaker}.
 */
export const AI_TURN_VERDICTS = [
  'RIGHT',
  'WRONG',
  'POORLY_WORDED',
  'SHOULD_HAVE_HANDED_OFF',
] as const;
export type AiTurnVerdict = (typeof AI_TURN_VERDICTS)[number];

export interface AiTurnReview {
  verdict: AiTurnVerdict;
  at: string;
  byAdminId: string;
}

/**
 * Does this verdict count towards tripping the breaker that shuts the first line
 * off? ONLY `'WRONG'`.
 *
 * "This should have been a handoff" is a tuning signal, not evidence the machine
 * lied — the figures it printed were right and traceable, it just should have
 * stayed quiet. `POORLY_WORDED` is the same kind of signal about the new writer:
 * every fact was right and the sentence was bad. Counting either would mean the
 * breaker fires hardest in exactly the week the team is reviewing most carefully
 * and finding the most nuance, and the feature would be switched off for being
 * too well supervised.
 *
 * The three in twenty-four hours is UNCHANGED and stays unchanged. Raising it
 * lets a genuinely lying machine run longer, which is the one thing the breaker
 * exists to prevent. The number was never the problem; the word was becoming
 * ambiguous once answers were freely written, which is what `POORLY_WORDED`
 * fixes.
 *
 * A helper rather than a comparison at the call site because the breaker, the
 * admin's turn list, and any later dashboard must all agree on what "wrong"
 * means, and three copies of a rule is how they stop agreeing.
 */
export function aiVerdictTripsBreaker(verdict: AiTurnVerdict | undefined | null): boolean {
  return verdict === 'WRONG';
}

/**
 * One turn of the first line, as the admin turn log shows it.
 *
 * The money fields are on the TURN because the first line keeps its own purse.
 * `assist/cost.ts` holds the LANDING assistant's daily budget, and the slip
 * reader already refuses to touch it — "a busy morning at one petrol pump can
 * never be the reason a visitor to mdgservices.in is told to leave their number.
 * Two purses, two lids." This is the third purse and it follows the same rule.
 * `istDate` is the day the money was spent, in IST, because that is the window
 * the budget is counted over — not the day the turn was reviewed, and not UTC.
 */
export interface AiTurn {
  id: string;
  /** Stable id shared with {@link MessageAiMeta.turnId} and {@link ConversationAiState.turnId}. */
  turnId: string;
  /** Which machine answered. Absent on every turn before the briefing engine — read as `router`. */
  engine?: AiFirstLineEngine;
  /** Who the reply was cleared for. Briefing engine only. */
  audience?: AiAudience;
  /** The ticket this turn raised or added to. */
  ticketId?: string;
  dealerId: string;
  /** The dealer's code, decorated by the API — a dealer IS its code. */
  dealerCode?: string;
  conversationId: string;
  /** The dealer message that started this turn. */
  inboundMessageId: string;
  /** What we posted. Absent for every outcome that posted nothing. */
  outboundMessageId?: string;
  outcome: AiTurnOutcome;
  /**
   * Why it stood down. Always set on `HANDED_OFF`, and also on a `SUPPRESSED`
   * turn that had a nameable cause.
   *
   * A manager's group thread is the case that settles this. It is on the list
   * above, and the machine must stay SILENT there — several people are talking,
   * and a warm line saying a person is coming is still the machine talking — so
   * that turn posts nothing and its outcome is `SUPPRESSED`. If the reason could
   * not ride along, "why does the first line never speak in the manager thread?"
   * would have no answer in the turn log at all, and the alternative is a second
   * vocabulary for the same fifteen facts. `aiTurnListQuerySchema` already
   * filters `outcome` and `reason` independently, which only makes sense if the
   * two are not locked together.
   *
   * The three genuinely reason-less suppressions are the switches: the env flag,
   * the kill switch, and a dealer whose own mode is `'OFF'`. Nothing happened
   * there because nothing was ever switched on.
   */
  reason?: AiHandoffReason;
  /** What the model made of the message. Absent when it never ran. */
  intent?: AiFirstLineIntent;
  lang: AiFirstLineLang;
  /** The whole plan, kept so a bad answer can be traced to the label that caused it. */
  plan?: AiPlan;
  /** Which template was filled, when one was. */
  templateId?: string;
  /** Which lookups ran, in order. Names, not payloads: a turn log is not a data export. */
  toolIds?: string[];
  /**
   * What the dealer asked, and what the machine said back.
   *
   * Both halves, because an admin judging a turn `WRONG` needs both and there is
   * nowhere else to read them together. The outbound half can be found in the
   * thread when there IS one — but a turn that handed off, or that ran in
   * shadow, posted nothing at all, and those are precisely the turns worth
   * reading. Truncated at the server: this is a review record, not a transcript
   * archive.
   */
  question?: string;
  /**
   * ADMIN SCREENS ONLY, joined at read time (never stored on the turn). The English reading of
   * `question` when the dealer typed it in Odia and the team has one (`Message.teamReading`), with
   * any typed login masked. The review card shows it as the question and keeps the Odia words beside it.
   */
  questionTeam?: string;
  answer?: string;
  /** The model id actually called, so a regression can be pinned to a version. */
  model?: string;
  tokensIn?: number;
  tokensOut?: number;
  /**
   * Estimated spend for this turn in paise. Zero is a real value, not a missing
   * one — a `follow_up` handoff costs nothing because no model is called.
   */
  estPaise: number;
  /** Wall-clock time the dealer waited. The whole promise is ~3 seconds. */
  latencyMs?: number;
  /** IST calendar day (`YYYY-MM-DD`) the spend belongs to. */
  istDate: string;
  createdAt: string;
  review?: AiTurnReview;

  /* ── v2: the writer, the fence, and the guard ─────────────────────────── */

  /**
   * Did the writer's prose go out, or did we post a template instead?
   *
   * THE COLUMN THIS WHOLE VERSION IS MEASURED BY. `prose ÷ ANSWERED` below about
   * 70% means nothing has changed: dealers are still reading v1's sentences and
   * we are paying for a writer whose output is being thrown away. Watch it split
   * by `lang`, not only in aggregate — a systematically high rejection rate on
   * Hindi would quietly mean Hindi dealers get templates while English dealers
   * get prose.
   */
  writer?: AiWriterDisposition;
  /** Why the writer was skipped, when `writer` is `'skipped'`. */
  writerSkip?: AiWriterSkip;
  /**
   * Which fence rules refused the prose. RULE NAMES ONLY — never the offending
   * number, the same doctrine `verify.ts` states for its own detail field: the
   * value is the thing we have just decided we cannot account for, and a log
   * line is not a safer place for it than a chat bubble.
   */
  fenceFailure?: string[];
  /**
   * What the writer produced when it was refused.
   *
   * Precisely the text a reviewer needs to judge whether the fence was right,
   * and it exists nowhere else — the dealer never saw it and it was never
   * posted. Absent on a turn whose prose went out, because that text is already
   * in `answer`.
   */
  writerProse?: string;
  /**
   * The dealer wrote again on this thread within
   * `AI_FIRSTLINE_QUICK_FOLLOWUP_MINUTES` of a machine answer.
   *
   * CHANGES NO BEHAVIOUR. It is the dispute window's real value — the evidence —
   * kept, while the handoff that used to destroy the answer is gone. Under v1
   * this rate was unmeasurable, because the window handed off instead of
   * recording.
   */
  quickFollowUp?: boolean;
  /** An ask was refused or dropped, and the reply carries the `partial` line. */
  partial?: boolean;
  /**
   * A guard fired. Written for every turn that hit anything, blocking or
   * advisory, and it carries rule NAMES and never the dealer's text.
   */
  guard?: {
    stage: 'input' | 'writer';
    rules: string[];
    action: 'handoff' | 'fallback' | 'advisory';
    at: string;
  };
  /**
   * The agent's turn (engine `agent`, ADR 0041 §6): its skill, how many model calls
   * it made, and every tool call in order. Absent on every other engine's turn.
   */
  agent?: { skill: string; steps: number; calls: AiAgentCall[] };
}

/** One tool call the agent made, as the turn log shows it. Admin-only, like the question. */
export interface AiAgentCall {
  name: string;
  /** Plain words: "Looked at the pump's fuel orders". */
  label?: string;
  /** The model's arguments, as it gave them. */
  args?: Record<string, unknown>;
  /** False when the tool refused or failed. */
  ok: boolean;
  ms?: number;
  /**
   * What the call came to, trimmed (ADR 0041 robustness pass): the error or the
   * refusal's reason, and the ids it touched or the message it posted. Absent on
   * turns logged before it existed.
   */
  outcome?: AiAgentCallOutcome;
}

/** A tool call's result as the trail keeps it: never the full facts, only what explains the turn. */
export interface AiAgentCallOutcome {
  ok: boolean;
  /** Clipped to 200 characters. */
  error?: string;
  reason?: string;
  /** The message id the call posted, when it posted one. */
  posted?: string;
  [k: string]: unknown;
}
