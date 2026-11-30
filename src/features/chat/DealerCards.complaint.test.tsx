import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import type { ComplaintDealerView } from '@dk/shared/types';

import { ComplaintPreview } from './DealerCards';

// The team's picture of the complaint box must show what the dealer's app shows: the open question
// with every answer the dealer can tap, the summary with its three buttons, the steps and the
// "is it working now?" buttons, in the language the dealer reads, and only on the box's own message.
afterEach(() => cleanup());

const w = (en: string, hl = en) => ({ hi: en, hl, en });
const base: ComplaintDealerView = {
  id: 'c1',
  route: 'eracts',
  routeLabel: w('Automation'),
  title: w('Both UPS down'),
  stage: 'drafting',
  screen: 'asking',
  steps: [],
  statusLine: w(''),
  canCancel: true,
  canCheckNow: false,
  liveMessageId: 'm1',
  updatedAt: '2026-11-30T05:42:00.000Z',
};

function draw(view: ComplaintDealerView, messageId = 'm1', lang = 'en') {
  return render(
    <ComplaintPreview
      complaintId="c1"
      messageId={messageId}
      boxes={{ complaints: [view], lang }}
      fallbackLang="hi"
    />,
  );
}

describe('the complaint box in the team’s thread', () => {
  it('shows the open question with every answer the dealer can tap', () => {
    const { getByText, container } = draw({
      ...base,
      question: {
        id: 'q1',
        field: 'fixed_twin',
        prompt: w('Is it still not working?', 'Kya yeh abhi bhi kharab hai?'),
        options: [
          { id: 'twin:reopen', label: w('Yes, reopen it'), hint: w('I will file the same complaint again, with the same details') },
          { id: 'twin:leave', label: w('No, leave it') },
        ],
      },
    });
    expect(getByText('Is it still not working?')).toBeInTheDocument();
    expect(getByText('Yes, reopen it')).toBeInTheDocument();
    expect(getByText('I will file the same complaint again, with the same details')).toBeInTheDocument();
    expect(getByText('No, leave it')).toBeInTheDocument();
    expect(container.querySelector('button')).toBeNull(); // pictures, nothing to press
  });

  it('reads in the language the dealer reads', () => {
    const { getByText } = draw(
      { ...base, question: { id: 'q1', field: 'x', prompt: w('Which one?', 'Kaun sa?'), options: [] } },
      'm1',
      'hl',
    );
    expect(getByText('Kaun sa?')).toBeInTheDocument();
  });

  it('shows the summary and its three buttons on the confirm screen', () => {
    const { getByText } = draw({
      ...base,
      stage: 'confirming',
      screen: 'confirm',
      summary: [{ label: w('Fault'), value: w('Both UPS Down') }],
    });
    expect(getByText('Both UPS Down')).toBeInTheDocument();
    expect(getByText('File complaint')).toBeInTheDocument();
    expect(getByText('Change')).toBeInTheDocument();
    expect(getByText('Leave it')).toBeInTheDocument();
  });

  it('shows "is it working now?" with both answers once the engineer says it is fixed', () => {
    const { getByText } = draw({
      ...base,
      stage: 'fixed_awaiting_ack',
      screen: 'ack',
      number: '4101207720',
      steps: [
        { key: 'filed', label: w('Filed'), state: 'done' },
        { key: 'fixed', label: w('Fixed'), state: 'done' },
      ],
    });
    expect(getByText('Is it working now?')).toBeInTheDocument();
    expect(getByText("Yes, it's fixed")).toBeInTheDocument();
    expect(getByText('No, still not working')).toBeInTheDocument();
    expect(getByText(/4101207720/)).toBeInTheDocument();
  });

  it('draws only on the message the complaint names as its box, like the app', () => {
    const { container } = draw(base, 'some-older-message');
    expect(container.querySelector('[data-complaint]')).toBeNull();
  });

  it('draws nothing while the boxes are loading or when they could not be read', () => {
    for (const boxes of [undefined, null] as const) {
      const { container, unmount } = render(
        <ComplaintPreview complaintId="c1" messageId="m1" boxes={boxes} fallbackLang="hi" />,
      );
      expect(container.querySelector('[data-complaint]')).toBeNull();
      unmount();
    }
  });
});
