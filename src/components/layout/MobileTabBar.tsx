import { Menu } from 'lucide-react';
import * as React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

import { Sheet, SheetItem } from '@/components/ui';
import { useIsSuperAdmin } from '@/hooks/useIsSuperAdmin';
import { useNavBadges } from '@/hooks/useNavBadges';
import { cn } from '@/lib/cn';

import { BOTTOM_TAB_ROUTES, HEADER_BADGE_ROUTES, NAV_ITEMS } from './navItems';

/**
 * The mobile bottom tab bar (below `md`). Four primary destinations plus a
 * "More" sheet holding Service Catalog, Run History, and the super-admin-only
 * items. Replaces the desktop sidebar on phones; the sidebar is untouched at
 * `≥ md`. Render this as the last child of the shell's right column with
 * `md:hidden`.
 */
export function MobileTabBar({ className }: { className?: string }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isSuperAdmin = useIsSuperAdmin();
  const [moreOpen, setMoreOpen] = React.useState(false);

  /**
   * The count badges, keyed by route — the same hook the desktop sidebar reads.
   *
   * Most counted destinations are not bottom tabs, so on a phone they live
   * inside the More sheet, and a sheet nobody opens shows nobody anything. The
   * whole safety claim for the AI first line is that a person reads what it
   * said, so a count has to survive the trip into the sheet AND be visible on
   * the closed More button — otherwise the nudge exists only on a desktop the
   * team does not always use.
   */
  const badges = useNavBadges();
  const unreadCount = badges['/inbox'] ?? 0;
  const kavachWaiting = badges['/kavach'] ?? 0;

  const bottomItems = BOTTOM_TAB_ROUTES.map((route) =>
    NAV_ITEMS.find((i) => i.to === route),
  ).filter((i): i is (typeof NAV_ITEMS)[number] => Boolean(i));

  const moreItems = NAV_ITEMS.filter(
    (i) =>
      (i.product ?? 'dk') === 'dk' && !BOTTOM_TAB_ROUTES.includes(i.to) && (!i.superAdminOnly || isSuperAdmin),
  );

  // Two sections in the sheet: what is opened every day, and the super-admin
  // catalogs and settings opened rarely. The nav labels stay as they are — they
  // are the desktop sidebar's too.
  const moreSections = [
    { title: 'Daily work', items: moreItems.filter((i) => !i.superAdminOnly) },
    { title: 'Setup', items: moreItems.filter((i) => i.superAdminOnly) },
  ].filter((section) => section.items.length > 0);

  // What the closed More button has to advertise: everything waiting behind it
  // that the header's bell is not already showing.
  const morePending = moreItems
    .filter((i) => !HEADER_BADGE_ROUTES.includes(i.to))
    .reduce((n, i) => n + (badges[i.to] ?? 0), 0);

  const moreActive = moreItems.some((i) =>
    location.pathname.startsWith(i.to),
  );

  return (
    <>
      <nav
        aria-label="Primary"
        className={cn(
          'flex shrink-0 items-stretch border-t border-border bg-surface safe-bottom',
          className,
        )}
      >
        {bottomItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            // `/kavach` is a prefix of `/kavach/outlets`, and NavLink matches
            // by prefix by default — so on the outlets page the Kavach tab and
            // More both read as active. The flag lives on the item, next to the
            // route it is about.
            end={item.end}
            className={({ isActive }) =>
              cn(
                'relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5',
                isActive ? 'text-brand' : 'text-text-muted',
              )
            }
          >
            <span className="relative">
              <item.icon width={22} height={22} strokeWidth={1.75} />
              {item.to === '/inbox' && unreadCount > 0 ? (
                <span className="absolute -right-2 -top-1 inline-flex min-w-[16px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold leading-4 text-text-inverse">
                  {unreadCount}
                </span>
              ) : null}
              {item.to === '/kavach' && kavachWaiting > 0 ? (
                <span
                  aria-label={`${kavachWaiting} to check`}
                  className="absolute -right-2 -top-1 inline-flex min-w-[16px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold leading-4 text-text-inverse"
                >
                  {kavachWaiting > 99 ? '99+' : kavachWaiting}
                </span>
              ) : null}
            </span>
            <span className="text-[11px] leading-none">{item.label}</span>
          </NavLink>
        ))}
        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          // The count in the name, not only on the dot: an `aria-label` on the
          // button replaces its content, so the dot's own "87 pending" was
          // never read and TalkBack said just "More".
          aria-label={morePending > 0 ? `More, ${morePending} pending` : 'More'}
          aria-expanded={moreOpen}
          className={cn(
            'flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5',
            moreActive ? 'text-brand' : 'text-text-muted',
          )}
        >
          <span className="relative">
            <Menu width={22} height={22} strokeWidth={1.75} />
            {morePending > 0 ? (
              <span
                aria-label={`${morePending} pending`}
                className="absolute -right-2 -top-1 inline-flex min-w-[16px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold leading-4 text-text-inverse"
              >
                {morePending}
              </span>
            ) : null}
          </span>
          <span className="text-[11px] leading-none">More</span>
        </button>
      </nav>

      <Sheet open={moreOpen} onClose={() => setMoreOpen(false)} title="More">
        {moreSections.map((section) => (
          <div key={section.title} role="group" aria-label={section.title}>
            {/* Headed only when there are two sections to tell apart. A
                super-admin's sheet holds ~19 rows, and with daily work
                interleaved with one-off setup the four screens opened every
                day were scattered among catalogs opened once a quarter. */}
            {moreSections.length > 1 ? (
              <div aria-hidden className="px-4 pt-3 text-xs font-semibold text-text-subtle">
                {section.title}
              </div>
            ) : null}
            {section.items.map((item) => {
              const badge = badges[item.to] ?? 0;
              return (
                <SheetItem
                  key={item.to}
                  icon={<item.icon width={20} height={20} strokeWidth={1.75} />}
                  active={location.pathname.startsWith(item.to)}
                  onClick={() => {
                    setMoreOpen(false);
                    navigate(item.to);
                  }}
                >
                  {/* `SheetItem` wraps its children in `flex-1 truncate`, so the
                      count has to live inside that box or it is the thing that
                      gets clipped. `min-w-0` on the row and `truncate` on the
                      label keep the pressure on the words rather than on the
                      number. */}
                  <span className="flex min-w-0 items-center justify-between gap-2">
                    <span className="truncate">{item.label}</span>
                    {badge > 0 ? (
                      <span
                        aria-label={`${badge} pending`}
                        className="inline-flex min-w-[18px] shrink-0 items-center justify-center rounded-full bg-brand px-1.5 text-[11px] font-semibold text-text-inverse"
                      >
                        {badge}
                      </span>
                    ) : null}
                  </span>
                </SheetItem>
              );
            })}
          </div>
        ))}
      </Sheet>
    </>
  );
}
