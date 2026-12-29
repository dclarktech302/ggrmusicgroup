// Run with: pnpm test  (Node's built-in runner; needs Node >= 22.18 to import .ts directly)
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { easternToday, getHeroShow, splitShows } from './show-state.ts';

const show = (date) => ({ date });
const ghostfest = show('2026-10-24');
const ghocase = show('2026-12-04');
// The two shows the site holds.
const shows = [ghocase, ghostfest];

const hero = (today, list = shows) => getHeroShow(today, list);
const BETWEEN = { state: 'between' };

test('an announced show is upcoming up to and including its own day', () => {
    assert.deepEqual(hero('2026-12-03'), { state: 'upcoming', event: ghocase });
    assert.deepEqual(hero('2026-12-04'), { state: 'upcoming', event: ghocase });
    assert.equal(splitShows('2026-12-04', shows).next, ghocase);
    assert.deepEqual(splitShows('2026-12-04', shows).past, [ghostfest]);
});

test('the day after the last show the hero is between shows', () => {
    assert.deepEqual(hero('2026-12-05'), BETWEEN);
    assert.deepEqual(splitShows('2026-12-05', shows), { next: undefined, past: [ghocase, ghostfest] });
});

test('it stays between shows for as long as nothing new is announced, with no recap or tba state', () => {
    // 100 days after GHO-CASE 8 (2026-12-04), across a year end
    assert.deepEqual(hero('2027-03-14'), BETWEEN);
    for (const today of ['2026-12-09', '2027-01-18', '2027-01-19', '2027-12-31', '2030-06-01']) {
        assert.deepEqual(hero(today), BETWEEN);
    }
    assert.equal(Object.keys(hero('2027-03-14')).join(), 'state');
});

test('past shows stay listed, newest first, however long ago they were', () => {
    assert.deepEqual(splitShows('2027-03-14', shows).past, [ghocase, ghostfest]);
    assert.deepEqual(splitShows('2030-06-01', shows).past, [ghocase, ghostfest]);
});

test('past shows are newest first, whatever order the list is written in', () => {
    const [a, b, c] = [show('2025-12-31'), show('2026-02-01'), show('2026-10-24')];
    for (const list of [[a, b, c], [c, b, a], [b, c, a]]) {
        assert.deepEqual(splitShows('2026-11-06', list).past, [c, b, a]);
        assert.deepEqual(hero('2026-11-06', list), BETWEEN);
    }
});

test('with several upcoming shows the soonest is next, and the others are not listed as past', () => {
    const [soon, later] = [show('2026-12-20'), show('2027-02-01')];
    for (const list of [[ghostfest, soon, later], [later, ghostfest, soon]]) {
        assert.deepEqual(splitShows('2026-12-10', list), { next: soon, past: [ghostfest] });
        assert.deepEqual(hero('2026-12-10', list), { state: 'upcoming', event: soon });
    }
});

test('adding a future show switches a between-shows hero back to upcoming', () => {
    const newShow = show('2027-03-20');
    assert.deepEqual(hero('2027-01-10', shows), BETWEEN);
    assert.deepEqual(hero('2027-01-10', [...shows, newShow]), { state: 'upcoming', event: newShow });
    // and it flips back after that show's day
    assert.deepEqual(hero('2027-03-20', [...shows, newShow]), { state: 'upcoming', event: newShow });
    assert.deepEqual(hero('2027-03-21', [...shows, newShow]), BETWEEN);
});

test('splitting does not reorder the list it is given', () => {
    const list = [ghocase, ghostfest];
    splitShows('2026-12-05', list);
    assert.deepEqual(list, [ghocase, ghostfest]);
});

test('with no shows it is between shows', () => {
    assert.deepEqual(hero('2026-11-06', []), BETWEEN);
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

test('the show day stays upcoming until Eastern midnight, then flips to between shows', () => {
    const at = (iso) => hero(easternToday(new Date(iso)));
    assert.deepEqual(at('2026-12-05T04:59:59Z'), { state: 'upcoming', event: ghocase }); // 23:59:59 EST on the 4th
    assert.deepEqual(at('2026-12-05T05:00:00Z'), BETWEEN); // 00:00:00 EST on the 5th
});
