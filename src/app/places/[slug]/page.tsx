import Image from "next/image";
import { notFound } from "next/navigation";
import { getPlaceBySlug, places } from "@/data/places";
import { getMediaUrl } from "@/lib/media";
import PlaceGallery from "@/components/PlaceGallery";
import PlaceStoryReader from "@/components/PlaceStoryReader";
import YouTubeEmbed from "@/components/YouTubeEmbed";

export const dynamicParams = false;

export function generateStaticParams() {
  return places.map((place) => ({
    slug: place.slug,
  }));
}

export default async function PlacePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);

  if (!place) notFound();

  const coverImageUrl = getMediaUrl(place.coverImage);

  return (
    <div style={{ padding: "100px 40px", maxWidth: 900, margin: "0 auto" }}>
      <p>{place.governorate}</p>
      <h1 style={{ fontSize: 48, fontWeight: "bold" }}>{place.name}</h1>

      {coverImageUrl && (
        <div className="relative my-6 aspect-[16/10] w-full overflow-hidden rounded-2xl">
          <Image
            src={coverImageUrl}
            alt={place.coverImageAlt ?? place.name}
            fill
            preload
            sizes="(min-width: 960px) 820px, 100vw"
            className="object-cover"
          />
        </div>
      )}

      <PlaceStoryReader
        key={place.slug}
        placeName={place.name}
        paragraphs={place.story ?? [place.description ?? place.shortDescription]}
      />

      {place.gallery && place.gallery.length > 0 && (
        <section style={{ marginTop: 48 }}>
          <h2 style={{ fontSize: 28, marginBottom: 16 }}>Gallery</h2>
          <PlaceGallery images={place.gallery} name={place.name} />
        </section>
      )}

      {place.youtubeId && (
        <section style={{ marginTop: 48 }}>
          <h2 style={{ fontSize: 28, marginBottom: 16 }}>Video</h2>
          <YouTubeEmbed youtubeId={place.youtubeId} title={place.name} />
        </section>
      )}
    </div>
  );
}