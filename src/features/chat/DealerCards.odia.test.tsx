import { cleanup, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import type { OutletSetupAdmin } from '@dk/shared';

import { SetupCardPreview, WemmisLoginPreview } from './DealerCards';

/**
 * The inbox draws what the dealer's app shows. For an Odia dealer it must draw the
 * Odia words, with the company names left in English (a brand has no Odia form) and
 * the state in Odia beside its English name.
 */

afterEach(cleanup);

/** Only the fields the cards read. */
function setup(over: Record<string, unknown>): OutletSetupAdmin {
  return {
    stage: 'billing',
    company: null,
    billing: null,
    doneBy: {},
    payment: { state: 'none' },
    ...over,
  } as unknown as OutletSetupAdmin;
}

describe('the eMaaptaul login box in Odia', () => {
  it('draws its title, fields and buttons in Odia', () => {
    render(<WemmisLoginPreview canEdit lang="or" />);
    expect(screen.getByText('eMaaptaul ଲଗଇନ୍')).toBeInTheDocument();
    expect(screen.getByText('ୟୁଜର୍ ID')).toBeInTheDocument();
    expect(screen.getByText('ପାସୱାର୍ଡ ଭୁଲିଗଲେ?')).toBeInTheDocument();
  });

  it('still draws Hindi and English as before', () => {
    const { unmount } = render(<WemmisLoginPreview canEdit lang="hi" />);
    expect(screen.getByText('eMaaptaul लॉगिन')).toBeInTheDocument();
    unmount();
    render(<WemmisLoginPreview canEdit lang="en" />);
    expect(screen.getByText('eMaaptaul login')).toBeInTheDocument();
  });
});

describe('the setup cards in Odia', () => {
  it('asks which company in Odia, naming the companies in English', () => {
    render(
      <SetupCardPreview card="company" setup={setup({ stage: 'company' })} canEdit lang="or" />,
    );
    expect(screen.getByText('ଆପଣଙ୍କ ପେଟ୍ରୋଲ ପମ୍ପ କେଉଁ କମ୍ପାନୀର?')).toBeInTheDocument();
    expect(screen.getByText('Indian Oil')).toBeInTheDocument();
    expect(screen.getByText('Bharat Petroleum')).toBeInTheDocument();
  });

  it('reads a saved company in English and the state in Odia beside its English name', () => {
    render(
      <SetupCardPreview
        card="billing"
        setup={setup({
          billing: { name: 'Ram Fuels', address: 'NH 16, Cuttack', stateCode: '21', gstin: null },
        })}
        canEdit={false}
        lang="or"
      />,
    );
    expect(screen.getByText('ବିଲ୍ ବିବରଣୀ ସେଭ୍ ହୋଇଗଲା')).toBeInTheDocument();
    expect(screen.getByText('ଓଡ଼ିଶା (Odisha)')).toBeInTheDocument();
    expect(screen.getByText('GST ନମ୍ବର ଦିଆଯାଇ ନାହିଁ')).toBeInTheDocument();
  });

  it('draws the empty bill form in Odia', () => {
    render(<SetupCardPreview card="billing" setup={setup({})} canEdit lang="or" />);
    expect(screen.getByText('ବିଲ୍ ଉପରେ ନାମ')).toBeInTheDocument();
    expect(screen.getByText('ଆପଣଙ୍କ ରାଜ୍ୟ ବାଛନ୍ତୁ')).toBeInTheDocument();
    expect(screen.getByText('ସେଭ୍ କରନ୍ତୁ')).toBeInTheDocument();
  });

  it('says in Odia that the services have started', () => {
    render(<SetupCardPreview card="started" setup={setup({ stage: 'watch' })} canEdit lang="or" />);
    expect(screen.getByText('ଆପଣଙ୍କ ସେବା ଆରମ୍ଭ ହୋଇଯାଇଛି')).toBeInTheDocument();
  });
});
