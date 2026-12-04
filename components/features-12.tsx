import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { SIGNUP_URL } from '@/lib/signup'
import type { OfferImageKey, OfferImages } from '@/lib/types'

const linkClass = 'underline underline-offset-4'

const rows: { key: OfferImageKey; title: string; text: string; focus: string }[] = [
    { key: 'item-1', title: 'The Studio', text: 'Recording, mixing and mastering at Groove Factory Studios in Cambridge.', focus: 'object-center' },
    { key: 'item-2', title: 'The Stage', text: 'Perform at GGR showcases.', focus: 'object-[50%_20%]' },
    { key: 'item-3', title: 'The Spotlight', text: 'Get featured on our platform and reach a wider audience.', focus: 'object-[50%_30%]' },
    { key: 'item-4', title: 'The Community', text: 'Network, collaborate and grow with other artists and creators.', focus: 'object-center' },
]

export default function FeaturesWithImages({ images }: { images: OfferImages }) {
    return (
        <section className="py-12 md:py-20">
            <div className="mx-auto max-w-6xl space-y-12 px-6">
                <div className="max-w-3xl space-y-4">
                    <h2 className="font-display text-balance text-4xl font-extrabold uppercase leading-none lg:text-6xl">Access for Serious Artists</h2>
                    <p className="text-lg">For artists ready to take their music further: record it, perform it and grow with a community behind you.</p>
                </div>

                <ul>
                    {rows.map((row, i) => (
                        <li key={row.key} className="border-ggr-line flex flex-col gap-6 border-t py-8 md:flex-row md:items-center md:gap-12 md:even:flex-row-reverse">
                            <div className="relative h-60 w-full overflow-hidden rounded-xl bg-zinc-900 md:h-80 md:flex-1">
                                <Image
                                    src={images[row.key].src}
                                    alt={images[row.key].alt}
                                    fill
                                    sizes="(min-width: 1152px) 540px, (min-width: 768px) 48vw, 100vw"
                                    className={`object-cover ${row.focus}`}
                                    placeholder="blur"
                                    blurDataURL={images[row.key].blurDataURL}
                                />
                            </div>
                            <div className="space-y-3 md:flex-1">
                                <span className="text-ggr-cyan font-mono text-sm">{String(i + 1).padStart(2, '0')}</span>
                                <h3 className="font-display text-3xl font-extrabold uppercase leading-none lg:text-5xl">{row.title}</h3>
                                <p>{row.text}</p>
                                {row.key === 'item-1' && (
                                    <p className="text-sm">
                                        Follow Groove Factory on{' '}
                                        <a href="https://www.instagram.com/groovefactoryusa" target="_blank" rel="noopener noreferrer" className={linkClass}>Instagram</a>{' '}
                                        and{' '}
                                        <a href="https://www.threads.com/@groovefactoryusa" target="_blank" rel="noopener noreferrer" className={linkClass}>Threads</a>.
                                    </p>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>

                <a
                    href={SIGNUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-opacity hover:opacity-90">
                    Get in touch
                    <ArrowRight className="size-4" />
                </a>
            </div>
        </section>
    )
}
