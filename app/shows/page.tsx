import type { Metadata } from "next";
import Link from "next/link";
import { HeroHeader } from "@/components/header";
import FooterSection from "@/components/footer";
import { NextEvent } from "@/components/shows/next-event";
import { formatEventDateLong, getHomeContent } from "@/lib/content";
import { buildMusicEventJsonLd, serializeJsonLd } from "@/lib/music-event";
import { SIGNUP_URL } from "@/lib/signup";
import { easternToday, splitShows } from "@/lib/show-state";

export const metadata: Metadata = {
    title: "Shows",
    description: "GGR Music Group shows: the next one when it is announced, and past shows with date, venue and town.",
};

// Which show is next and which are past depends on today's date (Eastern). Same approach as the home page: regenerate
// this static page at most once an hour, so it flips within about an hour of Eastern midnight without a redeploy.
// Must be a literal number (Next reads it statically).
export const revalidate = 3600;

const LINK_CLASS = "underline underline-offset-4 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default async function Shows() {
    const { shows } = await getHomeContent();
    const { next: event, past } = splitShows(easternToday(), shows);

    return (
        <>
            <HeroHeader />

            <main className="mx-auto max-w-3xl px-6 pb-16 pt-32 md:pb-32 md:pt-40">
                {event ? (
                    <>
                        <NextEvent event={event} />
                        <script
                            type="application/ld+json"
                            dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildMusicEventJsonLd(event)) }}
                        />
                    </>
                ) : (
                    <section className="space-y-4">
                        <h1 className="text-balance text-4xl font-medium lg:text-5xl">Shows</h1>
                        <p className="text-lg text-muted-foreground">No show is announced right now.</p>
                        <p className="text-lg">
                            <Link href="/gallery" className={LINK_CLASS}>
                                See photos from past shows
                            </Link>
                            {" or "}
                            <a
                                href={SIGNUP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Sign up for updates (opens in a new tab)"
                                className={LINK_CLASS}
                            >
                                sign up for updates
                            </a>
                            .
                        </p>
                    </section>
                )}

                <section aria-labelledby="past-shows" className="mt-16 space-y-4">
                    <h2 id="past-shows" className="text-2xl font-medium">
                        Past shows
                    </h2>
                    <ul className="divide-y border-y">
                        {past.map((show) => (
                            <li key={show.title} className="space-y-1 py-5">
                                <h3 className="text-xl">{show.title}</h3>
                                <p className="text-muted-foreground">
                                    <time dateTime={show.date}>{formatEventDateLong(show.date)}</time>
                                    {` · ${show.venueName} · ${show.city}, ${show.state}`}
                                </p>
                                <p>
                                    <Link href="/gallery" className={LINK_CLASS}>
                                        Photo gallery
                                    </Link>
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>

            <FooterSection />
        </>
    );
}
