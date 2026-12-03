import { VenueMapChooser } from '@/components/home/venue-map-chooser';
import { formatEventDayShort } from '@/lib/content';
import type { GgrEvent } from '@/lib/types';

const TICKET_CLASS =
    'inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 font-semibold text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

/** The featured event's details. Every row is built only from fields the event has, so none is ever printed empty. */
export function NextEvent({ event }: { event: GgrEvent }) {
    const when = [`${formatEventDayShort(event.date)}, ${event.date.slice(0, 4)}`, event.showTime].filter(Boolean).join(' · ');
    const admission = [event.price, event.onlinePrice].filter(Boolean);

    return (
        <article className="space-y-8">
            <header className="space-y-3">
                <p className="text-sm uppercase tracking-widest text-muted-foreground">Next show</p>
                <h1 className="text-balance text-4xl font-medium lg:text-5xl">{event.title}</h1>
                <p className="text-xl">
                    <time dateTime={event.date}>{when}</time>
                </p>
            </header>

            {event.blurb && <p className="max-w-xl text-lg text-muted-foreground">{event.blurb}</p>}

            <dl className="grid grid-cols-[6rem_1fr] gap-x-4 gap-y-4 border-y py-6">
                <dt className="text-muted-foreground">Where</dt>
                <dd className="flex flex-wrap">
                    <VenueMapChooser
                        variant="page"
                        venueName={event.venueName}
                        venueAddress={event.venueAddress}
                        label={
                            <>
                                {event.venueName}, {event.venueAddress} <span aria-hidden>↗</span>
                            </>
                        }
                    />
                </dd>
                {event.doorsTime && (
                    <>
                        <dt className="text-muted-foreground">Doors</dt>
                        <dd>{event.doorsTime}</dd>
                    </>
                )}
                {event.ageLimit && (
                    <>
                        <dt className="text-muted-foreground">Age</dt>
                        <dd>{event.ageLimit}</dd>
                    </>
                )}
                {admission.length > 0 && (
                    <>
                        <dt className="text-muted-foreground">Admission</dt>
                        <dd>{admission.join(' · ')}</dd>
                    </>
                )}
            </dl>

            {event.ticketUrl && (
                <a
                    href={event.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get tickets for ${event.title} (opens in a new tab)`}
                    className={TICKET_CLASS}
                >
                    Get tickets
                </a>
            )}
        </article>
    );
}
