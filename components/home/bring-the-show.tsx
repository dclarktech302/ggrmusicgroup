import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { SIGNUP_URL } from '@/lib/signup'
import type { PartnerImageKey, PartnerImages } from '@/lib/types'

const doors: { key: PartnerImageKey; title: string; text: string; photo: string; border: string; button: string }[] = [
    { key: 'sponsor', title: 'Sponsor an event', text: 'Put your business behind local artists and live music.', photo: 'brightness-150', border: 'border-ggr-cyan', button: 'bg-ggr-cyan text-black' },
    { key: 'venue', title: 'Host an event', text: "Have a room or a stage? Let's talk about a show.", photo: '', border: 'border-ggr-violet', button: 'bg-ggr-violet text-white' },
]

export default function BringTheShow({ images }: { images: PartnerImages }) {
    return (
        <section className="bg-ggr-page text-ggr-paper py-12 md:py-20">
            <div className="mx-auto max-w-6xl space-y-10 px-6">
                <div className="max-w-3xl space-y-4">
                    <h2 className="font-display text-balance text-4xl font-extrabold uppercase leading-none lg:text-6xl">Bring the Show With Us</h2>
                    <p className="text-lg">GGR Music Group is looking for sponsors and venues for upcoming music events.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {doors.map((door) => (
                        <div key={door.key} className={`relative flex min-h-[32rem] flex-col justify-end overflow-hidden rounded-2xl border-b-6 ${door.border}`}>
                            <Image
                                src={images[door.key].src}
                                alt={images[door.key].alt}
                                fill
                                sizes="(min-width: 1152px) 540px, (min-width: 768px) 48vw, 100vw"
                                className={`object-cover ${door.photo}`}
                                placeholder="blur"
                                blurDataURL={images[door.key].blurDataURL}
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent from-30% to-black/95 to-80%" />
                            <div className="relative space-y-4 p-6 text-white md:p-8">
                                <h3 className="font-display text-3xl font-extrabold uppercase leading-none lg:text-4xl">{door.title}</h3>
                                <p>{door.text}</p>
                                <a
                                    href={SIGNUP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Get in touch: ${door.title}`}
                                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-opacity hover:opacity-90 ${door.button}`}>
                                    Get in touch
                                    <ArrowRight className="size-4" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
