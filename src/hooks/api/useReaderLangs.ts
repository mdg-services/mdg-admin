import { useQueries } from '@tanstack/react-query';
import * as React from 'react';

import { api } from '@/lib/api';
import type { MemberWithOutlets } from '@/lib/outlets';
import {
  chatReaders,
  readersOfDealer,
  type LangReader,
  type ReadersLookup,
} from '@/lib/readerLangs';
import type { Conversation } from '@dk/shared';

import { dealerUsersKey, useDealerUsers } from './useDealerUsers';

/**
 * WHO READS WHAT, for the screens that show a dealer's language.
 *
 * The dealers list, the dealer's page and the inbox's conversation carry no language: only an
 * outlet's member list does (`GET /dealers/:id/users`, each member with `lang` and
 * `langChosenAt`). These hooks read that list under the SAME query key the Members tab uses
 * (`dealerUsersKey`), so an outlet whose members were read for a chip is not read again when its
 * Members tab opens, and a member edited there refreshes every chip.
 */

const LOADING: ReadersLookup = { state: 'loading' };

/** One outlet's readers. `loading` until the member list arrives, `failed` when it could not be read. */
export function useDealerReaders(dealerId: string | undefined): ReadersLookup {
  const q = useDealerUsers(dealerId);
  return React.useMemo<ReadersLookup>(() => {
    if (q.data) return { state: 'ready', readers: readersOfDealer(q.data) };
    if (q.isError) return { state: 'failed' };
    return LOADING;
  }, [q.data, q.isError]);
}

/**
 * The readers of many outlets, for a list that shows each row's languages or is narrowed to one.
 * One request per outlet (the member list has no batch form), fetched only while `enabled`, and
 * kept for a minute. Outlet ids repeated in `dealerIds` are read once.
 */
export function useDealersReaders(
  dealerIds: readonly string[],
  enabled = true,
): ReadonlyMap<string, ReadersLookup> {
  const key = dealerIds.join(',');
  // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` stands for the ids' contents
  const ids = React.useMemo(() => Array.from(new Set(dealerIds)), [key]);
  const results = useQueries({
    queries: ids.map((id) => ({
      queryKey: dealerUsersKey(id),
      queryFn: () => api.get<MemberWithOutlets[]>(`/dealers/${id}/users`),
      enabled,
      staleTime: 60_000,
    })),
  });
  const stamp = results.map((r) => `${r.status}:${r.dataUpdatedAt}`).join(',');
  return React.useMemo(() => {
    const map = new Map<string, ReadersLookup>();
    ids.forEach((id, i) => {
      const r = results[i];
      if (r?.data) map.set(id, { state: 'ready', readers: readersOfDealer(r.data) });
      else if (r?.isError) map.set(id, { state: 'failed' });
      else map.set(id, LOADING);
    });
    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `stamp` stands for the results
  }, [ids, stamp]);
}

/**
 * The readers of the open thread: its participants, taken from the outlet's member list. `loading`
 * while that list is on its way (or no thread is open), `failed` when it could not be read.
 */
export function useThreadReaders(
  conversation: Pick<Conversation, 'dealerId' | 'userId' | 'participantUserIds'> | null,
): ReadersLookup {
  const dealer = useDealerReaders(conversation?.dealerId);
  const userId = conversation?.userId;
  const participantKey = conversation?.participantUserIds?.join(',');
  return React.useMemo<ReadersLookup>(() => {
    if (!conversation || dealer.state !== 'ready') return dealer.state === 'failed' ? dealer : LOADING;
    return {
      state: 'ready',
      readers: chatReaders(
        {
          userId: conversation.userId,
          participantUserIds: participantKey ? participantKey.split(',') : undefined,
        },
        dealer.readers,
      ),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the thread's ids, by content
  }, [dealer, userId, participantKey]);
}

/** The readers of a lookup, or none while it has not arrived. */
export function readersOf(lookup: ReadersLookup | undefined): LangReader[] {
  return lookup?.state === 'ready' ? lookup.readers : [];
}
