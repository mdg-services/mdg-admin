import { describe, expect, it } from 'vitest';
import type { AiProblem } from '@dk/shared';
import { scopeWords } from './aiCheck';

const base = {
  id: 'rule.X',
  severity: 'LIKELY_WRONG',
  source: 'rule',
  title: 't',
  whatWeSaw: 'w',
  whyItMatters: '',
  whatToDo: '',
} as const;

describe('scopeWords', () => {
  it('says nothing for a problem the API sent with no scope', () => {
    expect(scopeWords({ ...base } as unknown as AiProblem)).toBeNull();
  });
  it('says nothing for an empty scope', () => {
    expect(scopeWords({ ...base, scope: {} } as AiProblem)).toBeNull();
  });
  it('words the product, date and tank', () => {
    expect(scopeWords({ ...base, scope: { product: 'HSD', date: '2026-11-03', tankNo: 2 } } as AiProblem)).toBe(
      'Diesel · 3 Nov · Tank 2',
    );
  });
});
