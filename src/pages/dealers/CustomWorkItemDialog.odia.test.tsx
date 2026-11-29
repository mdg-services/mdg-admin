import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { DealerCustomWorkItemInput } from '@dk/shared/schemas';

import { CustomWorkItemDialog } from './CustomWorkItemDialog';

/**
 * A work an admin types for one pump has an English and a Hindi label, and an
 * optional Odia one. An Odia reader sees the English when there is none; when there
 * is one, editing the work must not lose it.
 */

// jsdom has no `matchMedia`; the dialog's overlay stack asks it whether the screen is a phone.
beforeEach(() => {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    onchange: null,
    dispatchEvent: () => false,
  }));
});

afterEach(cleanup);

const ITEM: DealerCustomWorkItemInput = {
  code: 'custom-1',
  labelEn: 'Clean the forecourt',
  labelHi: 'फोरकोर्ट साफ़ करें',
  labelOr: 'ଫୋରକୋର୍ଟ ସଫା କରନ୍ତୁ',
  distribution: 'FLAT',
  pricingMode: 'labour',
  timeMin: 20,
  skill: 10,
  effort: 30,
  responsibility: 10,
  domain: 'cleaning',
  active: true,
};

function open(item: DealerCustomWorkItemInput | null, onSubmit = vi.fn()) {
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <CustomWorkItemDialog open onClose={() => {}} item={item} onSubmit={onSubmit} />
    </QueryClientProvider>,
  );
  return onSubmit;
}

describe('the custom work dialog, with an Odia label', () => {
  it('tells the admin what an empty Odia box means', () => {
    open(null);
    expect(screen.getByLabelText(/Label \(Odia\)/)).toBeInTheDocument();
    expect(screen.getByText(/Odia reader sees the English label/)).toBeInTheDocument();
  });

  it('keeps a stored Odia label when the work is saved again', async () => {
    const onSubmit = open(ITEM);
    expect(screen.getByLabelText(/Label \(Odia\)/)).toHaveValue('ଫୋରକୋର୍ଟ ସଫା କରନ୍ତୁ');
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0]![0]).toMatchObject({
      labelEn: 'Clean the forecourt',
      labelOr: 'ଫୋରକୋର୍ଟ ସଫା କରନ୍ତୁ',
    });
  });

  it('sends no Odia label when the box is emptied', async () => {
    const onSubmit = open(ITEM);
    fireEvent.change(screen.getByLabelText(/Label \(Odia\)/), { target: { value: '   ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0]![0].labelOr).toBeUndefined();
  });
});
