// Pure and dependency-free (erasable TypeScript only) so Node can run it directly in tests.
import type { GgrEvent } from '@/lib/types';

type MusicEventFields = Pick<
    GgrEvent,
    'title' | 'date' | 'doorsTime' | 'showTime' | 'price' | 'onlinePrice' | 'ticketUrl' | 'blurb' | 'venueName' | 'venueAddress'
>;

/** "8PM" or "6:30pm" -> "20:00:00" / "18:30:00". The times are free text, so anything else returns undefined. */
function toClock(time: string | undefined): string | undefined {
    const match = time?.match(/^(\d{1,2})(?::(\d{2}))?\s*([AP])M$/i);
    if (!match) return undefined;
    const hour = Number(match[1]);
    if (hour < 1 || hour > 12) return undefined;
    const minutes = match[2] ?? '00';
    const hour24 = (hour % 12) + (match[3].toUpperCase() === 'P' ? 12 : 0);
    return `${String(hour24).padStart(2, '0')}:${minutes}:00`;
}

/** "$7.18 online" -> "7.18"; undefined unless the text starts with a dollar amount. */
function dollarAmount(text: string | undefined): string | undefined {
    return text?.match(/^\$(\d+(?:\.\d{1,2})?)(?=\s|$)/)?.[1];
}

function buildOffers({ price, onlinePrice, ticketUrl }: MusicEventFields) {
    const offers: Record<string, string>[] = [];
    const online = dollarAmount(onlinePrice);
    // The ticket link sells the online price; with no online price it is still the place to buy.
    if (online || ticketUrl) {
        offers.push({
            '@type': 'Offer',
            ...(online && { price: online, priceCurrency: 'USD' }),
            ...(ticketUrl && { url: ticketUrl }),
        });
    }
    const door = dollarAmount(price);
    if (door) offers.push({ '@type': 'Offer', price: door, priceCurrency: 'USD' });
    return offers;
}

/**
 * schema.org MusicEvent for the page's JSON-LD, built only from what the event data holds: a field that is absent
 * is left out. No performer (the lineup is not shown on the site), and no eventStatus or attendance mode (the data
 * does not say). Times carry no UTC offset, so they read as local time at the venue.
 */
export function buildMusicEventJsonLd(event: MusicEventFields) {
    const startClock = toClock(event.showTime);
    const doorClock = toClock(event.doorsTime);
    const offers = buildOffers(event);

    return {
        '@context': 'https://schema.org',
        '@type': 'MusicEvent',
        name: event.title,
        startDate: startClock ? `${event.date}T${startClock}` : event.date,
        ...(doorClock && { doorTime: `${event.date}T${doorClock}` }),
        ...(event.blurb && { description: event.blurb }),
        location: {
            '@type': 'Place',
            name: event.venueName,
            address: event.venueAddress,
        },
        ...(offers.length > 0 && { offers }),
    };
}

/** JSON for a <script type="application/ld+json"> tag. `<` becomes < so no string can close the tag early. */
export function serializeJsonLd(data: object): string {
    return JSON.stringify(data).replace(/</g, '\\u003c');
}
