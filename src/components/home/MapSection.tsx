import { JordanMap, type MapPlace } from "@/components/home/JordanMap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { places } from "@/data/places";
import { getMediaUrl } from "@/lib/media";

/**
 * Interactive 360° Jordan Map section on the Home page.
 * Stays a Server Component and forwards only the minimal serialized fields
 * needed by the client-side map to keep the client bundle lean.
 */
export function MapSection() {
  const mapPlaces: MapPlace[] = places
    .filter((place) => Boolean(place.coordinates))
    .map((place) => ({
      slug: place.slug,
      name: place.name,
      governorate: place.governorate,
      shortDescription: place.shortDescription,
      coverImageUrl: getMediaUrl(place.coverImage),
      coverImageAlt: place.coverImageAlt ?? place.name,
      coordinates: place.coordinates!,
      streetViewUrl: place.streetViewUrl,
    }));

  return (
    <section
      id="map"
      aria-labelledby="map-title"
      className="border-t border-border bg-surface/50"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          id="map-title"
          eyebrow="360° Interactive Map"
          title="Step Inside Jordan in 360°"
          description="Choose a landmark on Jordan's map and launch an immersive 360° Street View tour — look around freely from north to south."
        />

        <JordanMap places={mapPlaces} />
      </div>
    </section>
  );
}
