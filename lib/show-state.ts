// Pure and dependency-free (erasable TypeScript only) so Node can run it directly in tests.
import type { GgrEvent } from '@/lib/types';

export type ShowState = 'upcoming' | 'recent' | 'tba';

/** How long after a show the home page keeps showing its recap. */
export const RECAP_WINDOW_DAYS = 45;

/** The Shore's calendar date as YYYY-MM-DD, whatever time zone the server runs in. */
export function easternToday(now: Date = new Date()): string {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now);
}

/** Whole days since 1970-01-01, read from the date's parts so no time zone can shift it. */
function dayNumber(isoDate: string): number {
    const [year, month, day] = isoDate.split('-').map(Number);
    return Date.UTC(year, month - 1, day) / 86_400_000;
}

/**
 * Splits the shows list by date, whatever order it is written in. `today` and the show dates are YYYY-MM-DD strings,
 * so plain string comparison orders them. `next` is the soonest show dated today or later (the show day itself still
 * counts as upcoming); `past` is every earlier show, newest first.
 */
export function splitShows<T extends Pick<GgrEvent, 'date'>>(today: string, shows: T[]): { next?: T; past: T[] } {
    const byDate = [...shows].sort((a, b) => a.date.localeCompare(b.date));
    return {
        next: byDate.find((show) => show.date >= today),
        past: byDate.filter((show) => show.date < today).reverse(),
    };
}

/**
 * Which state the home hero's show stub is in, and the show it describes: the next one, else the newest past one for
 * RECAP_WINDOW_DAYS, else none. Built on splitShows(), as the /shows page is, so the two agree.
 */
export function getHeroShow<T extends Pick<GgrEvent, 'date'>>(today: string, shows: T[]): { state: ShowState; event?: T } {
    const {
        next,
        past: [last],
    } = splitShows(today, shows);
    if (next) return { state: 'upcoming', event: next };
    if (last && dayNumber(today) - dayNumber(last.date) <= RECAP_WINDOW_DAYS) return { state: 'recent', event: last };
    return { state: 'tba' };
}
