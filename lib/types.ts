export interface HomePhoto {
    id: string;
    /** Short mono label shown on the tile, e.g. "PHOTO · CROWD". Placeholder-only; drop once real photos land. */
    label: string;
    alt: string;
    /** CSS background used while no real photo is supplied. */
    gradient: string;
    /** Tile-sized image. When absent the gradient placeholder is rendered. */
    thumbSrc?: string;
    /** Full-res image for the lightbox. Falls back to thumbSrc. */
    fullSrc?: string;
    /** CSS object-position for the mosaic tile crop, e.g. "center top" to keep a head in frame. Default: centered. */
    objectPosition?: string;
    /** Intrinsic size and tiny blur placeholder, from the image manifest (see lib/images.ts). */
    width?: number;
    height?: number;
    blurDataURL?: string;
}

export interface GgrEvent {
    title: string;
    /** Series/edition label used in the eyebrow, e.g. "Ghostfest No. 04". */
    editionLabel: string;
    /** ISO calendar date, e.g. "2026-10-24". */
    date: string;
    /** Doors time, when the venue publishes one (e.g. "6PM"). Never print "Doors" without it. */
    doorsTime?: string;
    /** Show start time, e.g. "8PM". */
    showTime?: string;
    /** Age limit, e.g. "18+". */
    ageLimit?: string;
    /** Admission at the door, shown as written, e.g. "$5 at the door". */
    price?: string;
    /** Online ticket price including fees, shown as written, e.g. "$7.18 online". */
    onlinePrice?: string;
    /** Where to buy tickets (external). Keep it clean: no tracking parameters. */
    ticketUrl?: string;
    /** Performers, in the order they should be listed. Not displayed yet (no performer names on the site for now); kept for a future page. */
    lineup?: string[];
    /** One or two sentences describing the show. */
    blurb?: string;
    /** Switches the home hero to a show-specific look while this is the upcoming show. Unset = default hero. */
    heroVariant?: 'ghocase';
    venueName: string;
    venueShortName: string;
    /** Street address used for the map link, e.g. "213 W Main St, Salisbury, MD 21801". */
    venueAddress: string;
    city: string;
    state: string;
}

/** The hero's full-bleed background photo (decorative). */
export interface HeroImage {
    src: string;
    width: number;
    height: number;
    blurDataURL: string;
    /** CSS object-position for the crop, e.g. "center 30%". */
    objectPosition?: string;
}

export interface HomeContent {
    /** Photos for the mosaic component; the current hero does not render them. */
    photos: HomePhoto[];
    ctaHref: string;
    heroImage: HeroImage;
    /** Background photo for the show-specific hero variant (see GgrEvent.heroVariant). */
    showHeroImage: HeroImage;
    /** Photos for the between-shows hero slideshow. Exactly four: the crossfade timing in globals.css assumes it. */
    betweenShowsImages: readonly [HeroImage, HeroImage, HeroImage, HeroImage];
    /** Every show, past and announced, in any order. The date decides which is next (see lib/show-state.ts). */
    shows: GgrEvent[];
    /** "Artists: perform" link. The link is hidden until this is set. */
    artistsHref?: string;
}

/** A photo on the shows page; dimensions and blur placeholder come from the image manifest. */
export interface ShowsImage {
    src: string;
    alt: string;
    width: number;
    height: number;
    blurDataURL: string;
}

export interface ShowsContent {
    /** Large images shown above the gallery; the first is the LCP candidate. */
    featured: ShowsImage[];
    gallery: ShowsImage[];
}

export type OfferImageKey = 'item-1' | 'item-2' | 'item-3' | 'item-4';

/** Images for the artist-access section, keyed by accordion item. Same shape as the shows images. */
export type OfferImages = Record<OfferImageKey, ShowsImage>;

export type PartnerImageKey = 'sponsor' | 'venue';

/** Images for the sponsors and venues section. */
export type PartnerImages = Record<PartnerImageKey, ShowsImage>;
