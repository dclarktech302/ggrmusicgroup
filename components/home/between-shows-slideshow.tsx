import Image from 'next/image';
import type { HomeContent } from '@/lib/types';

/**
 * Full-bleed background slideshow for the home hero between shows: four gallery photos that crossfade slowly, pure CSS
 * (the .ggr-slide rules in globals.css), so no script ships for it. Purely decorative, hence the empty alt text.
 *
 * Only the first photo is preloaded. The others are lazy and low priority; being under the hero they are still
 * fetched once the page is idle, but they never compete with the first photo. Under prefers-reduced-motion the
 * crossfade is off and the first photo stays up as a still.
 *
 * Each slide's animation delay comes from its index (--i, see globals.css), so reordering or swapping photos needs
 * no timing edits. The keyframes are written for four slides, which is why the prop is a four-item tuple.
 */
export function BetweenShowsSlideshow({ images }: { images: HomeContent['betweenShowsImages'] }) {
    return (
        <div aria-hidden className="absolute inset-0 -z-10">
            {images.map((image, i) => (
                <div key={image.src} className="ggr-slide absolute inset-0" style={{ '--i': i } as React.CSSProperties}>
                    <Image
                        src={image.src}
                        alt=""
                        fill
                        sizes="100vw"
                        preload={i === 0}
                        loading={i === 0 ? undefined : 'lazy'}
                        fetchPriority={i === 0 ? undefined : 'low'}
                        className="object-cover"
                        style={{ objectPosition: image.objectPosition }}
                        placeholder={i === 0 ? 'blur' : 'empty'}
                        blurDataURL={i === 0 ? image.blurDataURL : undefined}
                    />
                </div>
            ))}
        </div>
    );
}
