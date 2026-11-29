import { Select } from '@/components/ui/Select';
import { cn } from '@/lib/cn';
import {
  LANG_FILTER_OPTIONS,
  chipSpeech,
  chipText,
  chipTitle,
  groupState,
  langGroups,
  readerOf,
  type LangFilter,
  type LangGroup,
  type LangReader,
  type ReadersLookup,
} from '@/lib/readerLangs';
import { DEALER_LANGUAGES, type User } from '@dk/shared';

/*
 * The language chip: the language the dealer's people read, in its own script ("বাংলা",
 * "اردو"), so a dealer who finds it on a screen the team shares recognises it.
 *
 * The chip never relies on colour. A language somebody chose is a solid outline; a default one is
 * dashed and says "default" in words; a group of readers who disagree says "some default". The
 * tooltip has the English name and who chose what, and a screen reader hears the same in English
 * (the script itself is hidden from it: a reader that cannot pronounce Bengali would only spell it).
 */

export interface LangChipProps {
  group: LangGroup;
  /** Name the readers in the tooltip: for a chip that stands for people the row does not name. */
  names?: boolean;
  /** Say "default" beside the name when it was not chosen (on by default; `false` for a cramped cell). */
  spell?: boolean;
  className?: string;
}

/** One language and the people who read it. */
export function LangChip({ group, names = false, spell = true, className }: LangChipProps) {
  const info = DEALER_LANGUAGES[group.lang];
  const state = groupState(group);
  return (
    <span
      title={chipTitle(group, { names })}
      data-testid={`lang-chip-${group.lang}`}
      data-chosen={state}
      className={cn(
        'inline-flex h-[22px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 text-xs font-medium',
        state === 'chosen'
          ? 'border-border-strong bg-surface-2 text-text'
          : 'border-dashed border-border-strong text-text-muted',
        className,
      )}
    >
      {/* `lang` and `dir`: the browser shapes each script with its own font, and Urdu runs right to left. */}
      <span aria-hidden lang={info.htmlLang} dir={info.dir}>
        {chipText(group.lang)}
      </span>
      {spell && state !== 'chosen' ? (
        <span aria-hidden className="text-[11px] font-normal">
          · {state === 'mixed' ? 'some default' : 'default'}
        </span>
      ) : null}
      <span className="sr-only">{chipSpeech(group, { names })}</span>
    </span>
  );
}

export interface ReaderLangChipsProps {
  /** What the page knows: loading, failed, or the readers. */
  lookup?: ReadersLookup;
  /** The readers directly, for a place that already has them (a member row, a user). */
  readers?: readonly LangReader[];
  /** Name the readers in each chip's tooltip. */
  names?: boolean;
  spell?: boolean;
  /** Chips drawn before the rest fold into "+N". */
  max?: number;
  className?: string;
}

/**
 * One chip per distinct language among some readers (an outlet's members; a chat's participants).
 * Loading and failed lookups say so quietly, so a row never claims a language it has not read.
 */
export function ReaderLangChips({
  lookup,
  readers,
  names = true,
  spell = true,
  max = 3,
  className,
}: ReaderLangChipsProps) {
  if (lookup && lookup.state === 'loading') {
    return (
      <span className={cn('text-xs text-text-subtle', className)} aria-busy="true">
        <span aria-hidden>…</span>
        <span className="sr-only">Reading the language</span>
      </span>
    );
  }
  if (lookup && lookup.state === 'failed') {
    return (
      <span className={cn('text-xs text-text-subtle', className)} title="The language could not be read just now">
        <span aria-hidden>—</span>
        <span className="sr-only">The language could not be read</span>
      </span>
    );
  }
  const list = readers ?? (lookup?.state === 'ready' ? lookup.readers : []);
  const groups = langGroups(list);
  if (groups.length === 0) {
    return (
      <span className={cn('text-xs text-text-subtle', className)} title="No active owner or manager">
        <span aria-hidden>—</span>
        <span className="sr-only">No active owner or manager</span>
      </span>
    );
  }
  const shown = groups.slice(0, max);
  const rest = groups.slice(max);
  return (
    <span className={cn('inline-flex flex-wrap items-center gap-1', className)}>
      {shown.map((g) => (
        <LangChip key={g.lang} group={g} names={names} spell={spell} />
      ))}
      {rest.length > 0 ? (
        <span
          className="inline-flex h-[22px] items-center rounded-full border border-border-strong px-2 text-xs font-medium text-text-muted"
          title={rest.map((g) => chipTitle(g, { names })).join(' · ')}
        >
          <span aria-hidden>+{rest.length}</span>
          <span className="sr-only">
            {`${rest.length} more ${rest.length === 1 ? 'language' : 'languages'}: ${rest
              .map((g) => DEALER_LANGUAGES[g.lang].english)
              .join(', ')}`}
          </span>
        </span>
      ) : null}
    </span>
  );
}

/**
 * One person's language, as a chip: for a row that IS the person (a member of an outlet, a user in
 * the users list). It names no one in the tooltip, the row already does.
 */
export function UserLangChip({
  user,
  className,
}: {
  user: Pick<User, 'id' | 'name' | 'lang' | 'langChosenAt'> & Partial<Pick<User, 'role' | 'title'>>;
  className?: string;
}) {
  return <ReaderLangChips readers={[readerOf(user)]} names={false} className={className} />;
}

/**
 * The language filter: All, then each language of the registry. A native select, so the keyboard,
 * a phone's picker and a screen reader all work with no extra code.
 */
export function LangFilterSelect({
  value,
  onChange,
  className,
  label = 'Language the dealer reads',
}: {
  value: LangFilter | undefined;
  onChange: (next: LangFilter) => void;
  className?: string;
  label?: string;
}) {
  return (
    <Select
      aria-label={label}
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value as LangFilter)}
      className={className}
    >
      {LANG_FILTER_OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </Select>
  );
}
