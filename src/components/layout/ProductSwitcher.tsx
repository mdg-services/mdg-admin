import { ChevronsUpDown, Shield, Wallet } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

import { Menu, MenuItem } from '@/components/ui';
import { useKhataPaymentsQuery } from '@/hooks/api/useKhataPayments';
import { cn } from '@/lib/cn';

import { activeProduct, PRODUCT_HOME, type Product } from './navItems';

const LABEL: Record<Product, string> = { dk: 'Dealer Kavach', kk: 'Khata Kavach' };

/**
 * The brand mark that is also the product switch (super-admins only; everyone else sees the plain brand mark). The
 * address decides which product is open: `/khata/...` is Khata Kavach, every other address is Dealer Kavach, so a
 * pasted link never lands on the wrong sidebar. A red dot on it says Khata Kavach has something waiting while you are
 * in Dealer Kavach.
 */
export function ProductSwitcher() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = activeProduct(location.pathname, true);
  const waiting = useKhataPaymentsQuery().data?.summary.needsAttention ?? 0;

  return (
    <Menu
      label="Switch product"
      title="Product"
      align="start"
      triggerShape="auto"
      triggerClassName="gap-2 px-1.5"
      trigger={
        <span className="relative flex items-center gap-2">
          {product === 'kk' ? (
            <Wallet width={20} height={20} strokeWidth={1.75} className="text-brand" />
          ) : (
            <Shield width={20} height={20} strokeWidth={1.75} className="text-brand" />
          )}
          <span className="text-base font-semibold text-text">{LABEL[product]}</span>
          <ChevronsUpDown width={14} height={14} strokeWidth={1.75} className="text-text-subtle" />
          {product === 'dk' && waiting > 0 ? (
            <span
              aria-label={`${waiting} to check in Khata Kavach`}
              className={cn('absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-danger')}
            />
          ) : null}
        </span>
      }
    >
      {(['dk', 'kk'] as const).map((p) => (
        <MenuItem key={p} selected={p === product} onSelect={() => navigate(PRODUCT_HOME[p])}>
          {LABEL[p]}
          {p === 'kk' && waiting > 0 ? ` · ${waiting} to check` : ''}
        </MenuItem>
      ))}
    </Menu>
  );
}
