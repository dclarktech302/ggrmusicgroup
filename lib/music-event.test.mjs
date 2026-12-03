// Run with: pnpm test  (Node's built-in runner; needs Node >= 22.18 to import .ts directly)
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildMusicEventJsonLd, serializeJsonLd } from './music-event.ts';

const FULL = {
    title: 'Tha GHO-CASE 8',
    date: '2026-12-04',
    doorsTime: '7PM',
    showTime: '8PM',
    price: '$5 at the door',
    onlinePrice: '$7.18 online',
    ticketUrl: 'https://www.eventbrite.com/e/tha-gho-case-8-tickets-2004867494646',
    blurb: 'A live hip-hop artist competition.',
    venueName: 'The Smokey Heifer',
    venueAddress: '3 Ninth St FL 2, Ocean City, MD 21842',
};
const MINIMAL = { title: 'Show', date: '2026-12-04', venueName: 'A Venue', venueAddress: '1 Main St, Town, MD 21801' };

test('a full event becomes a MusicEvent with name, start, doors, venue place and both offers', () => {
    assert.deepEqual(buildMusicEventJsonLd(FULL), {
        '@context': 'https://schema.org',
        '@type': 'MusicEvent',
        name: 'Tha GHO-CASE 8',
        startDate: '2026-12-04T20:00:00',
        doorTime: '2026-12-04T19:00:00',
        description: 'A live hip-hop artist competition.',
        location: { '@type': 'Place', name: 'The Smokey Heifer', address: '3 Ninth St FL 2, Ocean City, MD 21842' },
        offers: [
            {
                '@type': 'Offer',
                price: '7.18',
                priceCurrency: 'USD',
                url: 'https://www.eventbrite.com/e/tha-gho-case-8-tickets-2004867494646',
            },
            { '@type': 'Offer', price: '5', priceCurrency: 'USD' },
        ],
    });
});

test('absent optional fields are left out, not emptied', () => {
    const ld = buildMusicEventJsonLd(MINIMAL);
    assert.equal(ld.startDate, '2026-12-04');
    for (const key of ['doorTime', 'description', 'offers']) assert.ok(!(key in ld), `${key} should be absent`);
});

test('nothing is invented: no performer, status or attendance mode', () => {
    const ld = buildMusicEventJsonLd({ ...FULL, lineup: ['Someone'] });
    for (const key of ['performer', 'eventStatus', 'eventAttendanceMode', 'organizer', 'image']) {
        assert.ok(!(key in ld), `${key} should be absent`);
    }
    assert.ok(!JSON.stringify(ld).includes('Someone'));
});

test('a ticket link with no online price is an offer with only the url; the door price stays separate', () => {
    const { offers } = buildMusicEventJsonLd({ ...MINIMAL, price: '$5 at the door', ticketUrl: 'https://example.com/t' });
    assert.deepEqual(offers, [
        { '@type': 'Offer', url: 'https://example.com/t' },
        { '@type': 'Offer', price: '5', priceCurrency: 'USD' },
    ]);
});

test('a price that is not a dollar amount makes no price offer', () => {
    assert.ok(!('offers' in buildMusicEventJsonLd({ ...MINIMAL, price: 'Free', onlinePrice: 'Free online' })));
});

test('clock times: noon, midnight, minutes, lowercase; free text is ignored', () => {
    const start = (showTime) => buildMusicEventJsonLd({ ...MINIMAL, showTime }).startDate;
    assert.equal(start('12PM'), '2026-12-04T12:00:00');
    assert.equal(start('12AM'), '2026-12-04T00:00:00');
    assert.equal(start('6:30pm'), '2026-12-04T18:30:00');
    assert.equal(start('9 PM'), '2026-12-04T21:00:00');
    assert.equal(start('late'), '2026-12-04');
    assert.equal(start('13PM'), '2026-12-04');
});

test('serialized JSON-LD escapes < so no field can close the script tag', () => {
    const json = serializeJsonLd(buildMusicEventJsonLd({ ...MINIMAL, title: '</script><script>alert(1)</script>' }));
    assert.ok(!json.includes('<'));
    assert.ok(json.includes('\\u003c/script>'));
    // The escaped text still parses back to the original value.
    assert.equal(JSON.parse(json).name, '</script><script>alert(1)</script>');
});
