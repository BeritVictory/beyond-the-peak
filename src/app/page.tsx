import { HeroSection } from "@/components/sections/HeroSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { SummitProgressHUD } from "@/components/sections/SummitProgressHUD";
import { ExploreVietnamSection } from "@/components/sections/ExploreVietnamSection";
import { TopographySection } from "@/components/sections/TopographySection";
import { TrekkingGuideSection } from "@/components/sections/TrekkingGuideSection";
import { StoriesSection } from "@/components/sections/StoriesSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { PersonalChallengeSection } from "@/components/sections/PersonalChallengeSection";
import { FaqAndContactSection } from "@/components/sections/FaqAndContactSection";
import { FinalSummitSection } from "@/components/sections/FinalSummitSection";

export default function HomePage() {
  return (
    <>
      <SummitProgressHUD />
      <HeroSection />
      <JourneySection />
      <ExploreVietnamSection />
      <TopographySection />
      <TrekkingGuideSection />
      <StoriesSection />
      <GallerySection />
      <PersonalChallengeSection />
      <FaqAndContactSection />
      <FinalSummitSection />
    </>
  );
}
