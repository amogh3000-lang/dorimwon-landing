import { AboutDorimwon } from "@/components/AboutDorimwon";
import { CoreValues } from "@/components/CoreValues";
import { CourseSection } from "@/components/CourseSection";
import { DirectorProfile } from "@/components/DirectorProfile";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { RoyalTeaMethod } from "@/components/RoyalTeaMethod";
import { FadeIn } from "@/components/ui/FadeIn";
import { StickyCTA } from "@/components/ui/StickyCTA";
import { TeaProducts } from "@/components/TeaProducts";
import { VisitInfo } from "@/components/VisitInfo";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <FadeIn>
          <AboutDorimwon />
        </FadeIn>
        <FadeIn>
          <DirectorProfile />
        </FadeIn>
        <FadeIn>
          <CoreValues />
        </FadeIn>
        <FadeIn>
          <TeaProducts />
        </FadeIn>
        <FadeIn>
          <Gallery />
        </FadeIn>
        <FadeIn>
          <CourseSection />
        </FadeIn>
        <FadeIn>
          <RoyalTeaMethod />
        </FadeIn>
        <FadeIn>
          <VisitInfo />
        </FadeIn>
        <FadeIn>
          <FinalCTA />
        </FadeIn>
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
