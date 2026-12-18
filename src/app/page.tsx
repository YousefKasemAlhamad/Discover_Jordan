import { HeroSection } from "@/components/home/HeroSection";
import { PlacesGrid } from "@/components/home/PlacesGrid";
import { MapSection } from "@/components/home/MapSection";
import { places } from "@/data/places";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PlacesGrid places={places} />
      <MapSection />
    </>
  );
}
