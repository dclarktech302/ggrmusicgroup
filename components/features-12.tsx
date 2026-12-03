'use client'

import Image from 'next/image'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ArrowRight, Mic, SlidersHorizontal, Star, Users } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { SIGNUP_URL } from '@/lib/signup'
import type { OfferImageKey, OfferImages } from '@/lib/types'

export default function FeaturesWithImages({ images }: { images: OfferImages }) {
    const [activeItem, setActiveItem] = useState<OfferImageKey>('item-1')

    return (
        <section className="py-12 md:pb-20 lg:pb-32">
            <div className="bg-linear-to-b absolute inset-0 -z-10 sm:inset-6 sm:rounded-b-3xl dark:block dark:to-[color-mix(in_oklab,var(--color-zinc-900)_75%,var(--color-background))]"></div>
            <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16 lg:space-y-20 dark:[--color-border:color-mix(in_oklab,var(--color-white)_10%,transparent)]">
                <div className="relative z-10 mx-auto max-w-2xl space-y-6 text-center">
                    <h2 className="text-balance text-4xl font-semibold lg:text-6xl">Access for Serious Artists</h2>
                    <p>For artists ready to take their music further: record it, perform it and grow with a community behind you.</p>
                </div>

                <div className="grid gap-12 sm:px-12 md:grid-cols-2 lg:gap-20 lg:px-0">
                    <div>
                        <Accordion
                            type="single"
                            value={activeItem}
                            onValueChange={(value) => setActiveItem(value as OfferImageKey)}
                            className="w-full">
                            <AccordionItem value="item-1">
                                <AccordionTrigger>
                                    <div className="flex items-center gap-2 text-base">
                                        <SlidersHorizontal className="size-4" />
                                        The Studio
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <p>Recording, mixing and mastering at Groove Factory Studios in Cambridge.</p>
                                    <p className="mt-2">
                                        Follow Groove Factory on <a href="https://www.instagram.com/groovefactoryusa" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Instagram</a> and <a href="https://www.threads.com/@groovefactoryusa" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Threads</a>.
                                    </p>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-2">
                                <AccordionTrigger>
                                    <div className="flex items-center gap-2 text-base">
                                        <Mic className="size-4" />
                                        The Stage
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>Perform at GGR showcases.</AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-3">
                                <AccordionTrigger>
                                    <div className="flex items-center gap-2 text-base">
                                        <Star className="size-4" />
                                        The Spotlight
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>Get featured on our platform and reach a wider audience.</AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-4">
                                <AccordionTrigger>
                                    <div className="flex items-center gap-2 text-base">
                                        <Users className="size-4" />
                                        The Community
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>Network, collaborate and grow with other artists and creators.</AccordionContent>
                            </AccordionItem>
                        </Accordion>
                        <a
                            href={SIGNUP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-primary text-primary-foreground mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-opacity hover:opacity-90">
                            Get in touch
                            <ArrowRight className="size-4" />
                        </a>
                    </div>

                    <div className="bg-background relative flex overflow-hidden rounded-3xl border p-2">
                        <div className="w-15 absolute inset-0 right-0 ml-auto border-l"></div>
                        <div className="aspect-76/59 bg-background relative w-[calc(3/4*100%+3rem)] rounded-2xl">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={`${activeItem}-id`}
                                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                                    transition={{ duration: 0.2 }}
                                    className="relative size-full overflow-hidden rounded-2xl border bg-zinc-900 shadow-md">
                                    <Image
                                        src={images[activeItem].src}
                                        alt={images[activeItem].alt}
                                        fill
                                        // Image box is ~75vw below 640px, ~34vw at md, 370px from lg up.
                                        sizes="(min-width: 1024px) 370px, (min-width: 768px) 34vw, (min-width: 640px) 500px, 75vw"
                                        className="object-cover"
                                        placeholder="blur"
                                        blurDataURL={images[activeItem].blurDataURL}
                                    />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
