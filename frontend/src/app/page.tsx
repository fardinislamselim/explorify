import { AmenitiesSection } from "@/components/home/AmenitiesSection";
import { BookingSearchBar } from "@/components/home/BookingSearchBar";
import { DestinationsSection } from "@/components/home/DestinationsSection";
import { FeaturedStaysSection } from "@/components/home/FeaturedStaysSection";
import { GuestStoriesSection } from "@/components/home/GuestStoriesSection";
import { HeroSection } from "@/components/home/HeroSection";
import { SpecialOfferBanner } from "@/components/home/SpecialOfferBanner";
import { WhyExplorifySection } from "@/components/home/WhyExplorifySection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BookingSearchBar />
      <FeaturedStaysSection />
      <AmenitiesSection />
      <DestinationsSection />
      <WhyExplorifySection />
      <SpecialOfferBanner />
      <GuestStoriesSection />
    </>
  );
}
