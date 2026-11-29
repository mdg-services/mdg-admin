import { useDealerReaders } from '@/hooks/api/useReaderLangs';

import { ReaderLangChips } from './LangChip';

/**
 * The languages an outlet's people read, as chips: one per distinct language among its active
 * owners and managers. For the dealer's page header. It reads the outlet's member list under the
 * same query key as the Members tab, so opening that tab afterwards costs no second request.
 */
export function DealerReaderChips({ dealerId, className }: { dealerId: string; className?: string }) {
  const lookup = useDealerReaders(dealerId);
  return <ReaderLangChips lookup={lookup} names className={className} />;
}
