import GgrHero from '@/components/home/ggr-hero';
import { HeroHeader } from '@/components/header';
import FeaturesWithImages from '@/components/features-12';
import FooterSection from '@/components/footer';
import BringTheShow from '@/components/home/bring-the-show';
import { getOfferImages, getPartnerImages } from '@/lib/content';

// The hero's show stub depends on today's date (Eastern). Regenerate this static page at most once an hour, so the
// stub flips within about an hour of Eastern midnight without a redeploy. Must be a literal number (Next reads it
// statically); an expression like 60 * 60 is not allowed.
export const revalidate = 3600;

export default async function Home() {
    const offerImages = await getOfferImages();
    const partnerImages = await getPartnerImages();

    return (
        <>
            {/* Same container widths as GgrHero so the logo lines up with the hero's left edge. */}
            <HeroHeader contentClassName="md:max-w-[736px] lg:max-w-[1440px]" />

            <GgrHero />

            <FeaturesWithImages images={offerImages} />

            <BringTheShow images={partnerImages} />

            <FooterSection />
        </>
    );
}
