import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import * as React from 'react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import type { DealerLang } from '@dk/shared';

import { ComposerLangNote } from '@/features/language/SentInLanguage';
import { composerNote, type LangReader } from '@/lib/readerLangs';

import { Composer } from './Composer';

/**
 * The reply box for a dealer who reads an optional language: while the team types, a note says the
 * words are translated for the dealer (machine translation, the dealer can see the original), with the
 * language chip. The words themselves go through the ordinary send, exactly as typed.
 */

// The "Send to" picker pulls in the whole UI kit (and the PDF reader with it); none of it is about this.
vi.mock('@/components/share/ShareMenu', () => ({ ShareAudienceNote: () => null }));

beforeAll(() => {
  window.matchMedia =
    window.matchMedia ??
    ((query: string) =>
      ({
        matches: false,
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        onchange: null,
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList);
  URL.createObjectURL = URL.createObjectURL ?? (() => 'blob:clip');
  URL.revokeObjectURL = URL.revokeObjectURL ?? (() => {});
});

const onSend = vi.fn(async () => {});

beforeEach(() => {
  onSend.mockClear();
});
afterEach(cleanup);

const reader = (id: string, lang: DealerLang): LangReader => ({ userId: id, name: `Person ${id}`, lang, chosen: true });

function renderBox(readers: LangReader[], props: Partial<React.ComponentProps<typeof Composer>> = {}) {
  const note = composerNote(readers);
  return render(
    <Composer
      conversationId="c1"
      recipient="Ravi · Owner"
      onSend={onSend}
      languageNote={note ? <ComposerLangNote note={note} readers={readers} /> : undefined}
      {...props}
    />,
  );
}

const box = () => screen.getByRole('textbox', { name: 'Message to Ravi · Owner' });

describe('Composer language note', () => {
  it('shows nothing until something is typed, then says the dealer reads Bengali and the words are translated', () => {
    renderBox([reader('o', 'bn')]);
    expect(screen.queryByTestId('composer-lang-note')).toBeNull();

    fireEvent.change(box(), { target: { value: 'Please send the tanker today.' } });
    const note = screen.getByTestId('composer-lang-note');
    expect(note).toHaveTextContent(
      'The dealer reads Bengali: your words are translated for them (machine translation, they can see the original)',
    );
    expect(within(note).getByTestId('lang-chip-bn')).toBeInTheDocument();
  });

  it('goes away again when the box is emptied or holds only spaces', () => {
    renderBox([reader('o', 'ur')]);
    fireEvent.change(box(), { target: { value: 'Hello' } });
    expect(screen.getByTestId('composer-lang-note')).toHaveTextContent('The dealer reads Urdu:');
    fireEvent.change(box(), { target: { value: '   ' } });
    expect(screen.queryByTestId('composer-lang-note')).toBeNull();
  });

  it('names the languages when the chat has readers in several, and Odia like any other', () => {
    renderBox([reader('o', 'or'), reader('m', 'bn'), reader('x', 'en')]);
    fireEvent.change(box(), { target: { value: 'Hello' } });
    expect(screen.getByTestId('composer-lang-note')).toHaveTextContent('This chat has readers in Bengali and Odia:');
  });

  it('draws no note for a dealer who reads Hindi, Hinglish or English: the box is exactly what it was', () => {
    for (const lang of ['hi', 'hl', 'en'] as const) {
      renderBox([reader('o', lang)]);
      fireEvent.change(box(), { target: { value: 'Hello' } });
      expect(screen.queryByTestId('composer-lang-note')).toBeNull();
      cleanup();
    }
  });

  it('sends the words exactly as typed, through the ordinary send', async () => {
    renderBox([reader('o', 'bn')]);
    fireEvent.change(box(), { target: { value: 'Please send the tanker today.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(onSend).toHaveBeenCalledTimes(1));
    expect(onSend).toHaveBeenCalledWith(expect.objectContaining({ body: 'Please send the tanker today.' }));
  });
});
