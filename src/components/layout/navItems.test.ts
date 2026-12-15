import { describe, expect, it } from 'vitest';

import { NAV_ITEMS, PRODUCT_HOME, activeProduct } from './navItems';

describe('the two products on one site', () => {
  it('the address decides, and only a super-admin can be in Khata Kavach', () => {
    expect(activeProduct('/khata/payments', true)).toBe('kk');
    expect(activeProduct('/khata', true)).toBe('kk');
    expect(activeProduct('/inbox', true)).toBe('dk');
    expect(activeProduct('/khatabook', true)).toBe('dk');
    // A plain admin who opens a /khata link keeps the Dealer Kavach sidebar.
    expect(activeProduct('/khata/payments', false)).toBe('dk');
  });

  it('every Khata Kavach link is super-admin only and under /khata, and each product opens on one of its own links', () => {
    const kk = NAV_ITEMS.filter((i) => i.product === 'kk');
    expect(kk.length).toBeGreaterThan(0);
    for (const i of kk) {
      expect(i.superAdminOnly).toBe(true);
      expect(i.to.startsWith('/khata/')).toBe(true);
    }
    expect(kk.some((i) => i.to === PRODUCT_HOME.kk)).toBe(true);
    expect(NAV_ITEMS.some((i) => (i.product ?? 'dk') === 'dk' && i.to === PRODUCT_HOME.dk)).toBe(true);
  });
});
