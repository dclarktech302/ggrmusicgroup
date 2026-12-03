import type { Metadata } from "next";
import Link from "next/link";
import { HeroHeader } from "@/components/header";
import FooterSection from "@/components/footer";
import { NextEvent } from "@/components/shows/next-event";
import { getHomeContent } from "@/lib/content";
import { buildMusicEventJsonLd, serializeJsonLd } from "@/lib/music-event";
import { SIGNUP_URL } from "@/lib/signup";
import { easternToday, getUpcomingEvent } from "@/lib/show-state";

export const metadata: Metadata = {
    title: "Shows",
    description: "The next GGR Music Group show: date, venue, doors, age limit and tickets.",
};

// Whether there is an upcoming event depends on today's date (Eastern). Same approach as the home page: regenerate
// this static page at most once an hour, so it flips within about an hour of Eastern midnight without a redeploy.
// Must be a literal number (Next reads it statically).
export const revalidate = 3600;

const LINK_CLASS = "underline underline-offset-4 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default async function Shows() {
    const { nextEvent } = await getHomeContent();
    const event = getUpcomingEvent(easternToday(), nextEvent);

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
            </main>

            <FooterSection />
        </>
    );
}
