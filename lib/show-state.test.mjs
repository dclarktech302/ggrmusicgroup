// Run with: pnpm test  (Node's built-in runner; needs Node >= 22.18 to import .ts directly)
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { easternToday, getHeroShow, RECAP_WINDOW_DAYS, splitShows } from './show-state.ts';

const show = (date) => ({ date });
const ghostfest = show('2026-10-24');
const ghocase = show('2026-12-04');
// The two shows the site holds.
const shows = [ghocase, ghostfest];

const hero = (today, list = shows) => getHeroShow(today, list);

test('an announced show is upcoming up to and including its own day', () => {
    assert.deepEqual(hero('2026-12-03'), { state: 'upcoming', event: ghocase });
    assert.deepEqual(hero('2026-12-04'), { state: 'upcoming', event: ghocase });
    assert.equal(splitShows('2026-12-04', shows).next, ghocase);
    assert.deepEqual(splitShows('2026-12-04', shows).past, [ghostfest]);
});

test('the day after a show it is past and gets the recap, not the older show', () => {
    assert.deepEqual(hero('2026-12-05'), { state: 'recent', event: ghocase });
    assert.deepEqual(splitShows('2026-12-05', shows), { next: undefined, past: [ghocase, ghostfest] });
});

test('the newest past show keeps the recap after an older one would have run out', () => {
    // 2026-12-09 is 46 days after Ghostfest 4 and 5 days after GHO-CASE 8
    assert.deepEqual(hero('2026-12-09'), { state: 'recent', event: ghocase });
});

test('the recap lasts 45 days and not 46', () => {
    assert.equal(RECAP_WINDOW_DAYS, 45);
    // 2026-12-04 + 45 days = 2027-01-18; this range crosses a year end
    assert.deepEqual(hero('2027-01-18'), { state: 'recent', event: ghocase });
    assert.deepEqual(hero('2027-01-19'), { state: 'tba' });
});

test('past shows stay listed after the recap has ended', () => {
    assert.deepEqual(splitShows('2027-01-19', shows).past, [ghocase, ghostfest]);
});

test('past shows are newest first, whatever order the list is written in', () => {
    const [a, b, c] = [show('2025-12-31'), show('2026-02-01'), show('2026-10-24')];
    for (const list of [[a, b, c], [c, b, a], [b, c, a]]) {
        assert.deepEqual(splitShows('2026-11-06', list).past, [c, b, a]);
        assert.deepEqual(hero('2026-11-06', list), { state: 'recent', event: c });
    }
});

test('with several upcoming shows the soonest is next, and the others are not listed as past', () => {
    const [soon, later] = [show('2026-12-20'), show('2027-02-01')];
    for (const list of [[ghostfest, soon, later], [later, ghostfest, soon]]) {
        assert.deepEqual(splitShows('2026-12-10', list), { next: soon, past: [ghostfest] });
        assert.deepEqual(hero('2026-12-10', list), { state: 'upcoming', event: soon });
    }
});

test('splitting does not reorder the list it is given', () => {
    const list = [ghocase, ghostfest];
    splitShows('2026-12-05', list);
    assert.deepEqual(list, [ghocase, ghostfest]);
});

test('with no shows it is tba', () => {
    assert.deepEqual(hero('2026-11-06', []), { state: 'tba' });
    assert.deepEqual(splitShows('2026-11-06', []), { next: undefined, past: [] });
});

test('easternToday follows Eastern midnight (EDT is UTC-4, EST is UTC-5)', () => {
    // EDT: midnight in New York is 04:00 UTC
    assert.equal(easternToday(new Date('2026-10-24T03:59:59Z')), '2026-10-23');
    assert.equal(easternToday(new Date('2026-10-24T04:00:00Z')), '2026-10-24');
    // EST (clocks changed on 2026-11-01): midnight is 05:00 UTC
    assert.equal(easternToday(new Date('2026-11-07T04:59:59Z')), '2026-11-06');
    assert.equal(easternToday(new Date('2026-11-07T05:00:00Z')), '2026-11-07');
});

test('the show day stays upcoming until Eastern midnight, then flips to the recap', () => {
    const at = (iso) => hero(easternToday(new Date(iso)));
    assert.deepEqual(at('2026-12-05T04:59:59Z'), { state: 'upcoming', event: ghocase }); // 23:59:59 EST on the 4th
    assert.deepEqual(at('2026-12-05T05:00:00Z'), { state: 'recent', event: ghocase }); // 00:00:00 EST on the 5th
});
