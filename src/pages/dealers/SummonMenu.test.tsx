import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ToastProvider } from '@/components/ui/Toast';

import { SummonMenu } from './SummonMenu';

/**
 * Summon offers an outlet its own company's portals and nobody else's: SDMS, IRAS and
 * eMaaptaul for Indian Oil, the IoT portal and BROMA/eConnect for BPCL, the Business
 * Portal for HPCL.
 */

beforeEach(() => {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: true,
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

/** Open the menu and list its portal items (the install hint is not one). */
function portalsOffered(company: React.ComponentProps<typeof SummonMenu>['company']): string[] {
  render(
    <ToastProvider>
      <SummonMenu dealerId="d1" company={company} />
    </ToastProvider>,
  );
  const trigger = screen.getByRole('button', { name: /summon/i });
  fireEvent.click(trigger);
  return screen.getAllByRole('menuitem').map((el) => el.textContent?.split('Install')[0]?.trim() ?? '');
}

describe('SummonMenu', () => {
  it('offers SDMS, IRAS and eMaaptaul to an Indian Oil outlet, and to one with no company on record', () => {
    expect(portalsOffered('iocl')).toEqual([
      expect.stringContaining('SDMS'),
      expect.stringContaining('IRAS'),
      expect.stringContaining('eMaaptaul'),
    ]);
    cleanup();
    expect(portalsOffered(null)).toHaveLength(3);
  });

  it("offers a BPCL outlet its IoT portal and BROMA/eConnect, and no SDMS", () => {
    const items = portalsOffered('bpcl');
    expect(items).toEqual([expect.stringContaining('BPCL portal'), expect.stringContaining('BROMA/eConnect')]);
  });

  it("offers an HPCL outlet its Business Portal only", () => {
    expect(portalsOffered('hpcl')).toEqual([expect.stringContaining('HPCL portal')]);
  });
});
