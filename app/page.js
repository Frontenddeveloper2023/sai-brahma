import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import OfferingSection from "@/components/OfferingSection";
import AboutVisionSection from "@/components/AboutVisionSection";
import WhySaiBrahmaSection from "@/components/WhySaiBrahmaSection";
import ExploreTeachingsSection from "@/components/ExploreTeachingsSection";
import ArticlesAndCentresSection from "@/components/ArticlesAndCentresSection";
import SuggestedReadingBanner from "@/components/SuggestedReadingBanner";
import GallerySection from "@/components/GallerySection";
import ShareInspireSection from "@/components/ShareInspireSection";
import Footer from "@/components/Footer";
// import PracticesSection from "@/components/PracticesSection";
// import ConnectFooter from "@/components/ConnectFooter";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#1a0308]">
      <Header />
      <HeroSlider />
      <OfferingSection />
      <AboutVisionSection />
      <WhySaiBrahmaSection />
      <ExploreTeachingsSection />
      <ArticlesAndCentresSection />
      <SuggestedReadingBanner />
      <GallerySection />
      <ShareInspireSection />
      <Footer />
      {/*
      <PracticesSection />
      <ConnectFooter />
      */}
    </main>
  );
}
