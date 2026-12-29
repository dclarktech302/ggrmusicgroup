// Pure and dependency-free (erasable TypeScript only) so Node can run it directly in tests.
import type { GgrEvent } from '@/lib/types';

/** 'upcoming': a show is dated today or later. 'between': there is none, however long ago the last one was. */
export type ShowState = 'upcoming' | 'between';

/** The Shore's calendar date as YYYY-MM-DD, whatever time zone the server runs in. */
export function easternToday(now: Date = new Date()): string {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now);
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
 * Which state the home hero is in: 'upcoming' with the next show (the show day included), or 'between' when no show is
 * dated today or later. There is no recap or "to be announced" state; between shows stays until a new show is added.
 * Built on splitShows(), as the /shows page is, so the two agree.
 */
export function getHeroShow<T extends Pick<GgrEvent, 'date'>>(today: string, shows: T[]): { state: ShowState; event?: T } {
    const { next } = splitShows(today, shows);
    return next ? { state: 'upcoming', event: next } : { state: 'between' };
}
