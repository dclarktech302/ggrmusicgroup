import { getImage, imageFields, imageWithAlt, type ImageSlug } from '@/lib/images';
import { SIGNUP_URL } from '@/lib/signup';
import type { GgrEvent, HeroImage, HomeContent, OfferImages, PartnerImages, ShowsContent } from '@/lib/types';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

/**
 * Home page content. Stubbed locally for now; swap the body for a headless CMS
 * fetch later. Components only depend on the HomeContent shape.
 */
export async function getHomeContent(): Promise<HomeContent> {
    // Hero background photo. One-line swap: change the slug (a file name in public/images, without extension).
    const hero = getImage('img-4508');
    // Photo for the GHO-CASE hero variant (performer in cyan-blue stage light, 1169x1300).
    const showHero = getImage('img-4515');
    // Between-shows slideshow photos (see betweenShowsImages below).
    const slide = (slug: ImageSlug, objectPosition = 'center 30%'): HeroImage => {
        const { src, width, height, blurDataURL } = getImage(slug);
        return { src, width, height, blurDataURL, objectPosition };
    };

    return {
        ctaHref: SIGNUP_URL,
        heroImage: { src: hero.src, width: hero.width, height: hero.height, blurDataURL: hero.blurDataURL, objectPosition: 'center 30%' },
        // Four gallery photos for the between-shows hero, in this order; to swap one, change its slug. The first is the
        // one preloaded, so keep the strongest there. The slide timing in globals.css is written for exactly four.
        betweenShowsImages: [slide('img-4508'), slide('ggr-photo-03'), slide('ggr-photo-36', '75% 30%'), slide('ggr-photo-05')],
        showHeroImage: { src: showHero.src, width: showHero.width, height: showHero.height, blurDataURL: showHero.blurDataURL, objectPosition: '21% 0%' },
        // artistsHref is unset on purpose: the "Artists: perform" link stays hidden until a destination exists.
        // Baseline test photos for the mosaic component (imageFields() fills thumbSrc/fullSrc/width/height/blurDataURL).
        photos: [
            { id: 'crowd', label: 'PHOTO · CROWD', alt: 'Black and white shot of a performer and crowd inside a venue', gradient: 'linear-gradient(160deg,#6a6a6a,#1c1c1c)', ...imageFields('photo-095202374210') },
            { id: 'stage', label: 'PHOTO · STAGE', alt: 'Artist in a white tee performing on stage with the mic raised', gradient: 'linear-gradient(200deg,#8a8a8a,#2a2a2a)', objectPosition: 'center top', ...imageFields('0286cba7-8496-4ba6-b2f7-acc9691751b1') },
            { id: 'skate', label: 'PHOTO · SKATE', alt: 'Black and white shot of an artist in white performing on stage with the crowd in front', gradient: 'linear-gradient(120deg,#4a4a4a,#141414)', ...imageFields('photo-0915202381027') },
            { id: 'mic', label: 'PHOTO · MIC', alt: 'Singer on the mic under purple light', gradient: 'linear-gradient(180deg,#5a5a5a,#1a1a1a)', ...imageFields('img-4508') },
            { id: 'dj', label: 'PHOTO · DJ', alt: 'Mixing console with lit faders', gradient: 'linear-gradient(140deg,#777,#222)', ...imageFields('sound-board') },
        ],
        // Every show, in any order. The date (Eastern) decides: today or later is the next show (the soonest if there are
        // several); earlier is past and listed on /shows. With no show today or later the home hero is the between-shows
        // slideshow. So nothing needs editing after a show. To announce one, add an entry; leave `heroVariant` off for the
        // default hero.
        shows: [
            {
                // Same wording as the Eventbrite listing.
                title: 'Tha GHO-CASE 8',
                editionLabel: 'GHO-CASE No. 08',
                date: '2026-12-04',
                doorsTime: '7PM',
                showTime: '8PM',
                ageLimit: '18+',
                price: '$5 at the door',
                // $5 plus a $2.18 Eventbrite processing fee.
                onlinePrice: '$7.18 online',
                ticketUrl: 'https://www.eventbrite.com/e/tha-gho-case-8-tickets-2004867494646',
                lineup: ['Iamshowbizz', 'Linthanos', 'Neff', 'D. Royal', 'GloTheDilf'],
                blurb: 'A live hip-hop artist competition. Judges and the crowd vote, and three winners get prizes.',
                heroVariant: 'ghocase',
                venueName: 'The Smoky Heifer',
                venueShortName: 'The Smoky Heifer',
                venueAddress: '3 Ninth St FL 2, Ocean City, MD 21842',
                city: 'Ocean City',
                state: 'MD',
            },
            {
                title: 'Ghostfest 4',
                editionLabel: 'Ghostfest No. 04',
                date: '2026-10-24',
                doorsTime: '6PM',
                venueName: 'Lurking Class Skate Shop',
                venueShortName: 'Lurking Class',
                // Source: City of Salisbury business directory. Verify against the shop's own page.
                venueAddress: '213 W Main St, Salisbury, MD 21801',
                city: 'Salisbury',
                state: 'MD',
            },
        ],
    };
}

/** Shows page images. Same shape-over-source idea as getHomeContent(): swap for a CMS fetch later. */
export async function getShowsContent(): Promise<ShowsContent> {
    return {
        featured: [
            imageWithAlt('ghocasev-8', 'Gho Case V event photography'),
            imageWithAlt('img-4498', 'GGR & Friends Part 2 event photography'),
        ],
        gallery: [
            // Hand-picked and grouped by look, strongest first. Photos left out stay in public/images.
            // Big moments
            imageWithAlt('ggr-photo-02', 'Performer climbing the graffiti stage wall during a set'),
            imageWithAlt('ggr-photo-03', 'Two artists performing on stage in magenta and red light'),
            imageWithAlt('ggr-photo-05', 'Artist in a patterned outfit pointing up on stage in green and blue light'),
            imageWithAlt('ggr-photo-14', 'Performer standing on a ledge in front of the graffiti wall'),
            imageWithAlt('ggr-photo-01', 'Performer seated on a speaker, rapping in blue and yellow stage light'),
            imageWithAlt('ggr-photo-50', 'Artist in a yellow tee singing with his head back in warm light'),
            // Crowd and full stage
            imageWithAlt('ggr-photo-06', 'Two artists performing on stage in green light with the crowd in front'),
            imageWithAlt('ggr-photo-04', 'Artist performing on stage in blue light with a sticker-covered wall behind'),
            imageWithAlt('ggr-photo-28', 'Artist kneeling on stage, performing in cyan light'),
            imageWithAlt('ggr-photo-36', 'Wide shot of a stage show in blue light with a crowd in front'),
            imageWithAlt('photo-0915202381027', 'Live music event with stage production'),
            imageWithAlt('ggr-photo-10', 'Group of artists performing together on stage'),
            // Color and light
            imageWithAlt('ggr-photo-11', 'Artist in a puffer jacket performing in pink and cyan light'),
            imageWithAlt('ggr-photo-26', 'Artist sitting cross-legged on stage in pink and blue light'),
            imageWithAlt('ggr-photo-27', 'Artist in a cap and light blue shirt performing in pink light'),
            imageWithAlt('ggr-photo-43', 'Artist in a GGR shirt performing under green lights'),
            imageWithAlt('ggr-photo-49', 'Artist with green hair rapping on stage in green and blue light'),
            imageWithAlt('ggr-photo-16', 'Two artists sharing the mic on stage in green light'),
            // Purple and blue
            imageWithAlt('img-4508', 'Live music event with stage production'),
            imageWithAlt('ggr-photo-15', 'Close-up of an artist smiling mid-song with the mic'),
            imageWithAlt('ggr-photo-24', 'Artist in a number 8 jersey with arms raised in purple light'),
            imageWithAlt('ggr-photo-40', 'Close-up of an artist with locs rapping in purple light'),
            imageWithAlt('ggr-photo-41', 'Artist in a black hoodie with an arm raised on stage in blue light'),
            imageWithAlt('ggr-photo-57', 'Fisheye shot of artists seated on stage in purple and pink light'),
            // Moody and contrast
            imageWithAlt('ggr-photo-53', 'Artist leaning back mid-song under a red venue sign'),
            imageWithAlt('ggr-photo-47', 'Two artists performing on stage in front of a sticker wall'),
            imageWithAlt('ggr-photo-07', 'Artist performing in front of a yellow portrait mural'),
            imageWithAlt('ggr-photo-08', 'Artist in a blue cap rapping on stage'),
            imageWithAlt('ggr-photo-13', 'DJ at the decks with a laptop on stage'),
            imageWithAlt('0286cba7-8496-4ba6-b2f7-acc9691751b1', 'Music event crowd enjoying live performance'),
        ],
    };
}

/** Home page artist-access images. Swap slugs/alt text here; the component only reads this shape. */
export async function getOfferImages(): Promise<OfferImages> {
    return {
        // Stock photo until there is a real one of the studio.
        'item-1': imageWithAlt('sound-board', 'Soundboard in a recording studio'),
        'item-2': imageWithAlt('ggr-photo-02', 'Performer leaning out over the crowd in front of a mural'),
        'item-3': imageWithAlt('ggr-photo-01', 'Artist seated with a mic under yellow and blue light'),
        'item-4': imageWithAlt('ghocasev-8', 'Large group of artists posing together at GHOCASE V'),
    };
}

/** "2026-10-24" -> "OCT 24". Parses the ISO parts directly so the result never shifts with timezone. */
export function formatEventDate(iso: string): string {
    const [, month, day] = iso.split('-').map(Number);
    return `${MONTHS[month - 1]} ${day}`;
}

/** "2026-12-04" -> "Fri, Dec 4". The weekday comes from Date.UTC on the parsed parts, so it never shifts with timezone. */
export function formatEventDayShort(iso: string): string {
    const [year, month, day] = iso.split('-').map(Number);
    const weekday = WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
    const name = MONTHS[month - 1];
    return `${weekday}, ${name[0]}${name.slice(1).toLowerCase()} ${day}`;
}

/** "2026-10-24" -> "Oct 24, 2026". */
export function formatEventDateLong(iso: string): string {
    const [year, month, day] = iso.split('-').map(Number);
    const name = MONTHS[month - 1];
    return `${name[0]}${name.slice(1).toLowerCase()} ${day}, ${year}`;
}

/** One ticker sequence: "Ghostfest 4 ✕ Oct 24 ✕ Lurking Class ✕ Doors 6PM ✕ Salisbury MD ✕ ". */
export function buildTickerText(event: GgrEvent): string {
    const date = formatEventDate(event.date);
    return [event.title, date, event.venueShortName, event.doorsTime && `Doors ${event.doorsTime}`, `${event.city} ${event.state}`]
        .filter(Boolean)
        .map((part) => `${part} ✕ `)
        .join('');
}

/** Home page images for the sponsors and venues section. */
export async function getPartnerImages(): Promise<PartnerImages> {
    return {
        sponsor: imageWithAlt('ggr-photo-04', 'Performer facing a crowd holding up phones'),
        venue: imageWithAlt('ggr-photo-05', 'Performer pointing out to the crowd'),
    };
}
