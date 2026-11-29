import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DEALER_LANGS, type DealerLang, type User } from '@dk/shared';

import type { LangFilter, LangReader } from '@/lib/readerLangs';

const apiGet = vi.fn();
vi.mock('@/lib/api', async (importOriginal) => {
  const real = await importOriginal<typeof import('@/lib/api')>();
  return {
    ...real,
    api: { get: (...args: unknown[]) => apiGet(...args), post: vi.fn(), patch: vi.fn(), put: vi.fn(), del: vi.fn() },
  };
});

const { DealerReaderChips } = await import('./DealerReaderChips');
const { LangChip, LangFilterSelect, ReaderLangChips, UserLangChip } = await import('./LangChip');
const { langGroups } = await import('@/lib/readerLangs');

/*
 * The language chip. Fake people with hi, hl, en, or, bn and ur, and one who never chose. The chip
 * says what it is in words (own-script name, "default" when not chosen, English name for a screen
 * reader and in the tooltip), never by colour alone.
 */

afterEach(cleanup);

const reader = (id: string, lang: DealerLang, chosen = true, name = `Person ${id}`): LangReader => ({
  userId: id,
  name,
  lang,
  chosen,
});

const person = (id: string, extra: Partial<User> = {}) =>
  ({ id, name: `Person ${id}`, role: 'dealer-owner', status: 'ACTIVE', ...extra }) as unknown as User;

describe('LangChip', () => {
  it('shows the language in its own script, with the English name and “chosen by the dealer” in the tooltip', () => {
    render(<LangChip group={langGroups([reader('a', 'bn')])[0]!} />);
    const chip = screen.getByTestId('lang-chip-bn');
    expect(chip).toHaveTextContent('বাংলা');
    expect(chip).toHaveAttribute('title', 'Bengali · chosen by the dealer');
    expect(chip).toHaveAttribute('data-chosen', 'chosen');
    // A language somebody chose needs no visible "default" word.
    expect(within(chip).queryByText('· default')).toBeNull();
  });

  it('says “default” in words for a language nobody chose, and says so to a screen reader', () => {
    render(<LangChip group={langGroups([reader('a', 'hi', false)])[0]!} />);
    const chip = screen.getByTestId('lang-chip-hi');
    expect(chip).toHaveTextContent('हिंदी');
    expect(chip).toHaveTextContent('default');
    expect(chip).toHaveAttribute('title', 'Hindi · default, not chosen yet');
    expect(chip).toHaveAttribute('data-chosen', 'default');
    expect(within(chip).getByText('Reads Hindi, default, not chosen yet')).toHaveClass('sr-only');
  });

  it('says “some default” when the readers in the group disagree about having chosen', () => {
    render(<LangChip group={langGroups([reader('a', 'or', true), reader('b', 'or', false)])[0]!} names />);
    const chip = screen.getByTestId('lang-chip-or');
    expect(chip).toHaveTextContent('ଓଡ଼ିଆ');
    expect(chip).toHaveTextContent('some default');
    expect(chip.getAttribute('title')).toContain('Person a: chosen by the dealer');
    expect(chip.getAttribute('title')).toContain('Person b: default, not chosen yet');
  });

  it('marks the script’s language and direction, so Urdu runs right to left and each script gets its own font', () => {
    render(
      <>
        <LangChip group={langGroups([reader('a', 'ur')])[0]!} />
        <LangChip group={langGroups([reader('b', 'bn')])[0]!} />
      </>,
    );
    const urdu = within(screen.getByTestId('lang-chip-ur')).getByText('اردو');
    expect(urdu).toHaveAttribute('lang', 'ur');
    expect(urdu).toHaveAttribute('dir', 'rtl');
    const bengali = within(screen.getByTestId('lang-chip-bn')).getByText('বাংলা');
    expect(bengali).toHaveAttribute('lang', 'bn');
    expect(bengali).toHaveAttribute('dir', 'ltr');
  });

  it('can leave “default” off for a cramped place, and still tells a screen reader', () => {
    render(<LangChip group={langGroups([reader('a', 'en', false)])[0]!} spell={false} />);
    const chip = screen.getByTestId('lang-chip-en');
    // The visible "· default" is gone; the screen-reader line still says it.
    expect(within(chip).queryByText('· default')).toBeNull();
    expect(within(chip).getByText(/default, not chosen yet/)).toHaveClass('sr-only');
  });
});

describe('UserLangChip', () => {
  it('shows a chip for a login that never chose: Hindi, dashed, “default”, and the tooltip says not chosen yet', () => {
    render(<UserLangChip user={person('u1')} />);
    const chip = screen.getByTestId('lang-chip-hi');
    expect(chip).toHaveTextContent('हिंदी');
    expect(chip).toHaveTextContent('default');
    expect(chip).toHaveAttribute('title', 'Hindi · default, not chosen yet');
    expect(chip.className).toMatch(/border-dashed/);
  });

  it('shows the language a person chose as a plain chip', () => {
    render(<UserLangChip user={person('u2', { lang: 'ur', langChosenAt: '2026-11-27T10:00:00.000Z' })} />);
    const chip = screen.getByTestId('lang-chip-ur');
    expect(chip).toHaveAttribute('title', 'Urdu · chosen by the dealer');
    expect(chip.className).not.toMatch(/border-dashed/);
  });

  it('does not name the person in the tooltip: the row already does', () => {
    render(<UserLangChip user={person('u3', { lang: 'or', langChosenAt: '2026-11-27T10:00:00.000Z' })} />);
    expect(screen.getByTestId('lang-chip-or').getAttribute('title')).not.toContain('Person u3');
  });
});

describe('ReaderLangChips', () => {
  it('draws one chip for each distinct language, and an owner and a manager may differ', () => {
    render(<ReaderLangChips readers={[reader('o', 'en'), reader('m', 'bn'), reader('o2', 'en')]} />);
    expect(screen.getAllByTestId(/^lang-chip-/).map((c) => c.getAttribute('data-testid'))).toEqual([
      'lang-chip-en',
      'lang-chip-bn',
    ]);
    // The tooltip names who reads it, since the outlet's row does not.
    expect(screen.getByTestId('lang-chip-en').getAttribute('title')).toContain('Person o, Person o2');
  });

  it('folds the languages past the limit into “+N” and says which in words', () => {
    render(
      <ReaderLangChips
        max={2}
        readers={[reader('a', 'hi'), reader('b', 'bn'), reader('c', 'ur'), reader('d', 'or')]}
      />,
    );
    expect(screen.getAllByTestId(/^lang-chip-/)).toHaveLength(2);
    const more = screen.getByText('+2');
    expect(more.parentElement).toHaveTextContent('2 more languages: Urdu, Odia');
  });

  it('says it is reading while the languages are on their way, and never claims one', () => {
    render(<ReaderLangChips lookup={{ state: 'loading' }} />);
    expect(screen.queryByTestId(/^lang-chip-/)).toBeNull();
    expect(screen.getByText('Reading the language')).toHaveClass('sr-only');
  });

  it('says it could not read the language, and never claims one', () => {
    render(<ReaderLangChips lookup={{ state: 'failed' }} />);
    expect(screen.queryByTestId(/^lang-chip-/)).toBeNull();
    expect(screen.getByText('The language could not be read')).toBeInTheDocument();
  });

  it('says there is nobody to read when the outlet has no active owner or manager', () => {
    render(<ReaderLangChips lookup={{ state: 'ready', readers: [] }} />);
    expect(screen.getByText('No active owner or manager')).toBeInTheDocument();
  });
});

describe('LangFilterSelect', () => {
  function Harness({ initial }: { initial?: LangFilter }) {
    const [value, setValue] = React.useState<LangFilter | undefined>(initial);
    return (
      <>
        <LangFilterSelect value={value} onChange={setValue} />
        <output data-testid="chosen">{value === undefined ? 'none' : value === '' ? 'all' : value}</output>
      </>
    );
  }

  it('has a name a screen reader reads, and lists All, then each of the 13 languages', () => {
    render(<Harness />);
    const select = screen.getByRole('combobox', { name: 'Language the dealer reads' });
    const options = within(select).getAllByRole('option');
    expect(options.map((o) => o.getAttribute('value'))).toEqual(['', ...DEALER_LANGS]);
    expect(options).toHaveLength(14);
    expect(options[0]).toHaveTextContent('All languages');
    expect(options.find((o) => o.getAttribute('value') === 'ur')).toHaveTextContent('Urdu (اردو)');
    expect(options.find((o) => o.getAttribute('value') === 'hl')).toHaveTextContent('Hinglish');
  });

  it('is a native select: the keyboard picks a language', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const select = screen.getByRole('combobox', { name: 'Language the dealer reads' });
    await user.tab();
    expect(select).toHaveFocus();
    await user.selectOptions(select, 'bn');
    expect(screen.getByTestId('chosen')).toHaveTextContent('bn');
    await user.selectOptions(select, '');
    expect(screen.getByTestId('chosen')).toHaveTextContent('all');
  });

  it('shows “All languages” when nothing is chosen, and the language when one is', () => {
    const { rerender } = render(<LangFilterSelect value={undefined} onChange={() => undefined} />);
    expect((screen.getByRole('combobox') as HTMLSelectElement).value).toBe('');
    rerender(<LangFilterSelect value="or" onChange={() => undefined} />);
    expect((screen.getByRole('combobox') as HTMLSelectElement).value).toBe('or');
  });

  it('takes a name of its own for the page it sits on', () => {
    render(<LangFilterSelect value="" onChange={() => undefined} label="Show chats of dealers who read" />);
    expect(screen.getByRole('combobox', { name: 'Show chats of dealers who read' })).toBeInTheDocument();
  });

  it('reports the code chosen', () => {
    const onChange = vi.fn();
    render(<LangFilterSelect value="" onChange={onChange} />);
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'or' } });
    expect(onChange).toHaveBeenCalledWith('or');
  });
});

describe('DealerReaderChips (the dealer page’s header)', () => {
  function renderChips() {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    return render(
      <QueryClientProvider client={client}>
        <DealerReaderChips dealerId="d1" />
      </QueryClientProvider>,
    );
  }

  beforeEach(() => {
    apiGet.mockReset();
  });

  it('shows one chip for each language the outlet’s owner and manager read, and none for an admin or a suspended login', async () => {
    apiGet.mockResolvedValue([
      person('owner', { lang: 'bn', langChosenAt: '2026-11-27T10:00:00.000Z' }),
      person('manager', { role: 'dealer-staff', lang: 'ur', langChosenAt: '2026-11-27T11:00:00.000Z' }),
      person('gone', { lang: 'ta', status: 'SUSPENDED' }),
      person('team', { role: 'admin', lang: 'te' }),
    ]);
    renderChips();
    await waitFor(() => expect(screen.getByTestId('lang-chip-bn')).toBeInTheDocument());
    expect(apiGet).toHaveBeenCalledWith('/dealers/d1/users');
    expect(screen.getByTestId('lang-chip-ur')).toBeInTheDocument();
    expect(screen.queryByTestId('lang-chip-ta')).toBeNull();
    expect(screen.queryByTestId('lang-chip-te')).toBeNull();
    // The tooltip names who reads each, since the header does not.
    expect(screen.getByTestId('lang-chip-bn').getAttribute('title')).toBe('Bengali (Person owner) · chosen by the dealer');
    expect(screen.getByTestId('lang-chip-ur').getAttribute('title')).toBe('Urdu (Person manager) · chosen by the dealer');
  });

  it('shows Hindi as a default for an outlet whose people never chose', async () => {
    apiGet.mockResolvedValue([person('owner'), person('manager', { role: 'dealer-staff' })]);
    renderChips();
    const chip = await screen.findByTestId('lang-chip-hi');
    expect(chip).toHaveTextContent('default');
    expect(chip.getAttribute('title')).toBe('Hindi (Person owner, Person manager) · default, not chosen yet');
    // One chip, not two: they read the same language.
    expect(screen.getAllByTestId(/^lang-chip-/)).toHaveLength(1);
  });

  it('says it could not read the language when the member list fails', async () => {
    apiGet.mockRejectedValue(new Error('offline'));
    renderChips();
    expect(await screen.findByText('The language could not be read')).toBeInTheDocument();
    expect(screen.queryByTestId(/^lang-chip-/)).toBeNull();
  });
});
