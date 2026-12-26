"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Loader2,
  MapPin,
  Maximize2,
  Move3d,
  Navigation,
} from "lucide-react";
import {
  DEAD_SEA_PATH,
  GULF_OF_AQABA_PATH,
  JORDAN_BORDER_PATH,
  JORDAN_GOVERNORATES,
  JORDAN_MAP_VIEWBOX,
  JORDAN_RIVER_PATH,
  SCENIC_TRAIL_ORDER,
  buildScenicTrailPath,
  formatCoordinates,
  getHighlightedGovernorates,
  projectPlaceToMap,
  type MarkerLabelSide,
} from "@/lib/jordanMap";
import type { Coordinates, Governorate } from "@/types/place";

const StreetViewModal = dynamic(
  () => import("@/components/home/StreetViewModal"),
  { ssr: false },
);

export interface MapPlace {
  slug: string;
  name: string;
  governorate: Governorate;
  shortDescription: string;
  coverImageUrl: string | null;
  coverImageAlt: string;
  coordinates: Coordinates;
  streetViewUrl?: string;
}

interface JordanMapProps {
  places: MapPlace[];
}

const LABEL_POSITION_CLASSES: Record<MarkerLabelSide, string> = {
  top: "bottom-full left-1/2 mb-1.5 -translate-x-1/2",
  left: "right-full top-1/2 mr-1.5 -translate-y-1/2",
  right: "left-full top-1/2 ml-1.5 -translate-y-1/2",
};

export function JordanMap({ places }: JordanMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasRevealed, setHasRevealed] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [loadedInlineUrl, setLoadedInlineUrl] = useState<string | null>(null);

  // Order destinations geographically from North (Umm Qais) to South (Wadi Rum).
  const orderedPlaces = useMemo(() => {
    const orderMap = new Map<string, number>(
      SCENIC_TRAIL_ORDER.map((slug, idx) => [slug, idx]),
    );
    return [...places].sort(
      (a, b) => (orderMap.get(a.slug) ?? 99) - (orderMap.get(b.slug) ?? 99),
    );
  }, [places]);

  // Default to the first destination that has a 360° view ready (currently Jerash).
  const [activeSlug, setActiveSlug] = useState<string>(() => {
    const firstWith360 = places.find((p) => Boolean(p.streetViewUrl));
    if (firstWith360) return firstWith360.slug;
    const petra = places.find((p) => p.slug === "petra");
    return petra?.slug ?? orderedPlaces[0]?.slug ?? "";
  });

  // Project all 8 destinations once and derive the smooth dotted scenic trail.
  const markers = useMemo(
    () =>
      orderedPlaces.map((place, index) => ({
        place,
        index,
        point: projectPlaceToMap(place.slug, place.coordinates),
      })),
    [orderedPlaces],
  );

  const scenicTrailPath = useMemo(
    () => buildScenicTrailPath(markers.map((m) => m.point)),
    [markers],
  );

  // Trigger entrance animation once on scroll & pause pulse animation off-screen.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setHasRevealed(true);
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasRevealed(true);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeIndex = Math.max(
    0,
    orderedPlaces.findIndex((p) => p.slug === activeSlug),
  );
  const activePlace = orderedPlaces[activeIndex] ?? orderedPlaces[0];

  const highlightedGovs = useMemo(
    () =>
      activePlace
        ? new Set(getHighlightedGovernorates(activePlace.governorate))
        : new Set<string>(),
    [activePlace],
  );

  const selectPrevious = () => {
    if (orderedPlaces.length === 0) return;
    const prevIdx =
      (activeIndex - 1 + orderedPlaces.length) % orderedPlaces.length;
    setActiveSlug(orderedPlaces[prevIdx].slug);
  };

  const selectNext = () => {
    if (orderedPlaces.length === 0) return;
    const nextIdx = (activeIndex + 1) % orderedPlaces.length;
    setActiveSlug(orderedPlaces[nextIdx].slug);
  };

  const handleMarkerClick = (place: MapPlace) => {
    if (place.slug === activePlace?.slug && place.streetViewUrl) {
      setIsViewerOpen(true);
      return;
    }
    setActiveSlug(place.slug);
  };

  const handleCloseViewer = useCallback(() => {
    setLoadedInlineUrl(null);
    setIsViewerOpen(false);
  }, []);

  if (!activePlace) return null;

  const isDeadSeaActive = activePlace.slug === "dead-sea";
  const hasActive360 = Boolean(activePlace.streetViewUrl);
  const isInline360Loaded =
    Boolean(activePlace.streetViewUrl) &&
    loadedInlineUrl === activePlace.streetViewUrl;

  return (
    <>
      <div
        ref={containerRef}
        className={`mt-12 overflow-hidden rounded-3xl border border-border bg-surface shadow-soft ${
          hasRevealed ? "jordan-map--revealed" : ""
        } ${!isInView || isViewerOpen ? "jordan-map--paused" : ""}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* ---- Left / Main Stage: Authentic SVG Map of Jordan ------------ */}
          <div className="jordan-map-stage relative flex flex-col justify-between overflow-hidden border-b border-border p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-8">
            {/* Top bar legend */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-surface/85 px-3 py-1 backdrop-blur-xs">
                <Navigation
                  className="h-3.5 w-3.5 text-primary"
                  aria-hidden="true"
                />
                Hashemite Kingdom of Jordan
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/85 px-3 py-1 backdrop-blur-xs">
                <span
                  className="inline-block h-0.5 w-4 border-t-2 border-dotted border-primary"
                  aria-hidden="true"
                />
                North → South Trail
              </span>
            </div>

            {/* Aspect-locked wrapper so SVG and HTML markers align 1:1 */}
            <div className="relative mx-auto my-2 w-full max-w-[540px] aspect-[640/680]">
              <svg
                viewBox={`0 0 ${JORDAN_MAP_VIEWBOX.width} ${JORDAN_MAP_VIEWBOX.height}`}
                role="img"
                aria-label="Interactive 360-degree map of Jordan featuring eight iconic destinations from Umm Qais to Wadi Rum"
                className="block h-full w-full select-none overflow-visible"
              >
                <defs>
                  {/* Warm sunlit / moonlit landmass gradient */}
                  <linearGradient
                    id="jordan-land-grad"
                    x1="0.2"
                    y1="0"
                    x2="0.7"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="var(--map-land-top)" />
                    <stop offset="52%" stopColor="var(--map-land-mid)" />
                    <stop offset="100%" stopColor="var(--map-land-bottom)" />
                  </linearGradient>

                  {/* Lush northern highlands hint (Ajloun / Irbid / Jerash) */}
                  <radialGradient
                    id="jordan-north-glow"
                    cx="188"
                    cy="184"
                    r="110"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop
                      offset="0%"
                      stopColor="var(--map-north-tint)"
                      stopOpacity="0.2"
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--map-north-tint)"
                      stopOpacity="0"
                    />
                  </radialGradient>

                  {/* Southern Petra / Wadi Rum rose-sandstone warmth */}
                  <radialGradient
                    id="jordan-south-glow"
                    cx="175"
                    cy="525"
                    r="155"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop
                      offset="0%"
                      stopColor="var(--primary)"
                      stopOpacity="0.14"
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--primary)"
                      stopOpacity="0"
                    />
                  </radialGradient>

                  <clipPath id="jordan-land-clip">
                    <path d={JORDAN_BORDER_PATH} />
                  </clipPath>
                </defs>

                {/* Soft offset ground shadow (cheap GPU alternative to feDropShadow) */}
                <path
                  d={JORDAN_BORDER_PATH}
                  transform="translate(0, 7)"
                  fill="rgb(var(--shadow) / 0.14)"
                />

                {/* Base Jordan landmass */}
                <path d={JORDAN_BORDER_PATH} fill="url(#jordan-land-grad)" />

                {/* Clipped regional washes + 12 governorates */}
                <g clipPath="url(#jordan-land-clip)">
                  <rect
                    x="0"
                    y="0"
                    width={JORDAN_MAP_VIEWBOX.width}
                    height={JORDAN_MAP_VIEWBOX.height}
                    fill="url(#jordan-north-glow)"
                  />
                  <rect
                    x="0"
                    y="0"
                    width={JORDAN_MAP_VIEWBOX.width}
                    height={JORDAN_MAP_VIEWBOX.height}
                    fill="url(#jordan-south-glow)"
                  />

                  {/* Governorate boundaries + soft highlight on active region */}
                  {JORDAN_GOVERNORATES.map((gov) => {
                    const isHighlighted = highlightedGovs.has(gov.id);
                    return (
                      <path
                        key={gov.id}
                        d={gov.d}
                        fill="var(--map-gov-active)"
                        fillOpacity={isHighlighted ? 0.15 : 0}
                        stroke="var(--map-gov-stroke)"
                        strokeOpacity={isHighlighted ? 0.55 : 0.28}
                        strokeWidth={isHighlighted ? 1.2 : 0.85}
                        strokeLinejoin="round"
                        style={{
                          transition:
                            "fill-opacity 320ms ease, stroke-opacity 320ms ease",
                        }}
                      />
                    );
                  })}
                </g>

                {/* Subtle water features: Jordan River, Dead Sea, Gulf of Aqaba */}
                <g aria-hidden="true">
                  <path
                    d={JORDAN_RIVER_PATH}
                    fill="none"
                    stroke="var(--map-water-stroke)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeOpacity="0.6"
                  />
                  <path
                    d={DEAD_SEA_PATH}
                    fill="var(--map-water)"
                    fillOpacity={isDeadSeaActive ? 0.95 : 0.78}
                    stroke="var(--map-water-stroke)"
                    strokeWidth="1.2"
                    style={{ transition: "fill-opacity 300ms ease" }}
                  />
                  <path
                    d={GULF_OF_AQABA_PATH}
                    fill="var(--map-water)"
                    fillOpacity="0.75"
                    stroke="var(--map-water-stroke)"
                    strokeWidth="1.1"
                  />
                </g>

                {/* Crisp animated national border */}
                <path
                  d={JORDAN_BORDER_PATH}
                  fill="none"
                  stroke="var(--map-border)"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  className="jordan-map__outline"
                />

                {/* Dotted scenic trail connecting all 8 destinations North -> South */}
                <g aria-hidden="true" className="jordan-map__trail">
                  <path
                    d={scenicTrailPath}
                    fill="none"
                    stroke="var(--surface)"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                    strokeOpacity="0.4"
                  />
                  <path
                    d={scenicTrailPath}
                    fill="none"
                    stroke="var(--map-trail)"
                    strokeWidth="2.3"
                    strokeDasharray="2 7.5"
                    strokeLinecap="round"
                  />
                  {/* Precise anchor dots where each pin tip touches the map */}
                  {markers.map(({ place, point }) => {
                    const isActive = place.slug === activePlace.slug;
                    return (
                      <circle
                        key={`anchor-${place.slug}`}
                        cx={point.x}
                        cy={point.y}
                        r={isActive ? 3.8 : 2.6}
                        fill={isActive ? "var(--primary)" : "var(--surface)"}
                        stroke="var(--primary)"
                        strokeWidth="1.6"
                      />
                    );
                  })}
                </g>

                {/* Cartographic labels & minimal compass rose */}
                <g
                  aria-hidden="true"
                  fill="var(--map-compass)"
                  fontFamily="var(--font-display)"
                >
                  <text
                    x="388"
                    y="246"
                    textAnchor="middle"
                    fontSize="13"
                    letterSpacing="5.5"
                    opacity="0.28"
                    fontWeight="700"
                  >
                    JORDAN
                  </text>
                  <text
                    x="128"
                    y="355"
                    textAnchor="end"
                    fontSize="9.5"
                    fontStyle="italic"
                    opacity="0.65"
                  >
                    Dead Sea
                  </text>
                  <text
                    x="98"
                    y="646"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontStyle="italic"
                    opacity="0.65"
                  >
                    Gulf of Aqaba
                  </text>

                  {/* Minimal Compass Rose in southeast open margin */}
                  <g transform="translate(534, 540)" opacity="0.58">
                    <circle
                      cx="0"
                      cy="0"
                      r="24"
                      fill="none"
                      stroke="var(--map-compass)"
                      strokeWidth="0.9"
                      strokeDasharray="2 3"
                    />
                    <path
                      d="M0,-19 L4,-4 L19,0 L4,4 L0,19 L-4,4 L-19,0 L-4,-4 Z"
                      fill="none"
                      stroke="var(--map-compass)"
                      strokeWidth="1"
                    />
                    <path
                      d="M0,-19 L3.5,-4 L0,-6 L-3.5,-4 Z"
                      fill="var(--primary)"
                    />
                    <text
                      x="0"
                      y="-28"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-sans)"
                    >
                      N
                    </text>
                  </g>
                </g>
              </svg>

              {/* ---- HTML Interactive Map Markers Overlay (No Page Links) ---- */}
              <div className="pointer-events-none absolute inset-0">
                {markers.map(({ place, index, point }) => {
                  const isActive = place.slug === activePlace.slug;
                  const has360 = Boolean(place.streetViewUrl);

                  return (
                    <button
                      key={place.slug}
                      type="button"
                      onClick={() => handleMarkerClick(place)}
                      aria-pressed={isActive}
                      aria-label={
                        has360
                          ? `${place.name}, ${place.governorate} — 360° view available`
                          : `${place.name}, ${place.governorate}`
                      }
                      style={
                        {
                          left: `${point.xPct}%`,
                          top: `${point.yPct}%`,
                          "--pin-delay": `${260 + index * 60}ms`,
                        } as React.CSSProperties
                      }
                      className={`jordan-map__pin pointer-events-auto group absolute cursor-pointer focus-visible:z-30 focus-visible:outline-none ${
                        isActive ? "z-20" : "z-10 hover:z-30"
                      }`}
                    >
                      {/* Active-only subtle radar pulse centered on the pin tip */}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="jordan-map__pulse pointer-events-none absolute bottom-0 left-1/2 h-4 w-4 -translate-x-1/2 translate-y-1/2 rounded-full bg-primary/45"
                        />
                      )}

                      {/* Pin visual body */}
                      <span
                        className={`relative block transition-transform duration-200 ease-out ${
                          isActive
                            ? "-translate-y-1 scale-125"
                            : "group-hover:-translate-y-1 group-hover:scale-115 group-focus-visible:-translate-y-1 group-focus-visible:scale-115"
                        }`}
                      >
                        {/* Classic Teardrop Map Marker */}
                        <svg
                          viewBox="0 0 28 34"
                          aria-hidden="true"
                          className={`h-5 w-4 drop-shadow-sm transition-colors duration-200 sm:h-6 sm:w-5 ${
                            isActive
                              ? "drop-shadow-[0_4px_10px_rgba(184,74,39,0.45)]"
                              : ""
                          }`}
                        >
                          <path
                            d="M14 1.5C7.1 1.5 1.5 7.1 1.5 14c0 9.1 10.6 17.6 11.9 18.6a1 1 0 0 0 1.2 0C15.9 31.6 26.5 23.1 26.5 14 26.5 7.1 20.9 1.5 14 1.5Z"
                            fill={isActive ? "var(--primary)" : "var(--surface)"}
                            stroke="var(--primary)"
                            strokeWidth={isActive ? "1.6" : "2.4"}
                          />
                          <circle
                            cx="14"
                            cy="13.5"
                            r={isActive ? "4.6" : "4.2"}
                            fill={
                              isActive
                                ? "var(--primary-foreground)"
                                : "var(--primary)"
                            }
                          />
                        </svg>
                      </span>

                      {/* Non-overlapping destination label pill */}
                      <span
                        className={`absolute inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-tight tracking-tight shadow-xs transition-all duration-200 group-focus-visible:ring-2 group-focus-visible:ring-primary group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-surface sm:px-2.5 sm:text-xs ${
                          LABEL_POSITION_CLASSES[point.labelSide]
                        } ${
                          isActive
                            ? "border-primary bg-primary text-primary-foreground shadow-soft"
                            : "border-border/90 bg-surface/92 text-text backdrop-blur-xs group-hover:border-primary/60 group-hover:text-primary"
                        }`}
                      >
                        {place.name}
                        {has360 && (
                          <span
                            className={`hidden rounded-full px-1 py-[2px] text-[9px] font-bold leading-none sm:inline-block ${
                              isActive
                                ? "bg-primary-foreground/20 text-primary-foreground"
                                : "bg-primary/15 text-primary"
                            }`}
                          >
                            360°
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subtle footer hint */}
            <p className="relative z-10 text-center text-xs text-muted">
              Click any marker to preview · Drag inside the{" "}
              <span className="font-semibold text-text">360° view</span> or
              expand to fullscreen
            </p>
          </div>

          {/* ---- Right Column: 360° Virtual Tour Portal + Quick Switcher --- */}
          <div className="flex flex-col justify-between bg-surface p-6 sm:p-8 lg:col-span-5">
            <div
              key={activePlace.slug}
              className="jordan-map__card-enter flex flex-col"
              aria-live="polite"
            >
              {/* Top meta row: stop counter & prev/next controls */}
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  Stop 0{activeIndex + 1} / 0{orderedPlaces.length}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={selectPrevious}
                    aria-label="Previous destination"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-text transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={selectNext}
                    aria-label="Next destination"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-text transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Live 360° Street View Preview (viewport-lazy) or Cover Fallback */}
              {hasActive360 && activePlace.streetViewUrl ? (
                <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-primary/40 bg-[#111622] shadow-soft">
                  {/* Smooth cover backdrop while the live 360° scene initializes */}
                  {activePlace.coverImageUrl && (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                        isInline360Loaded ? "opacity-0" : "opacity-100"
                      }`}
                    >
                      <Image
                        src={activePlace.coverImageUrl}
                        alt={activePlace.coverImageAlt}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 440px, 100vw"
                        className="object-cover brightness-75"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#111622]/40">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#111622]/70 text-[#e87a54] backdrop-blur-md">
                          <Loader2 className="h-5 w-5 animate-spin" />
                        </span>
                        <span className="rounded-full bg-[#111622]/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                          Loading live 360° view…
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Mount live 360° iframe only once #map enters viewport & modal is closed */}
                  {hasRevealed && !isViewerOpen && (
                    <iframe
                      key={activePlace.streetViewUrl}
                      src={activePlace.streetViewUrl}
                      title={`${activePlace.name} — Live 360° Street View`}
                      loading="lazy"
                      allowFullScreen
                      allow="accelerometer; gyroscope; fullscreen"
                      referrerPolicy="strict-origin-when-cross-origin"
                      onLoad={() =>
                        setLoadedInlineUrl(activePlace.streetViewUrl ?? null)
                      }
                      className={`relative z-10 h-full w-full border-0 transition-opacity duration-500 ${
                        isInline360Loaded ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  )}
                </div>
              ) : (
                activePlace.coverImageUrl && (
                  <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-background">
                    <Image
                      src={activePlace.coverImageUrl}
                      alt={activePlace.coverImageAlt}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 440px, 100vw"
                      className="object-cover"
                    />
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#111622]/70 px-2.5 py-1 text-[11px] font-semibold text-[#f5f0e8] backdrop-blur-sm">
                      <Move3d className="h-3.5 w-3.5" aria-hidden="true" />
                      360° Coming Soon
                    </span>
                  </div>
                )
              )}

              {/* Governorate & Coordinates badges */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {activePlace.governorate}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted">
                  <Compass
                    className="h-3.5 w-3.5 text-primary"
                    aria-hidden="true"
                  />
                  {formatCoordinates(activePlace.coordinates)}
                </span>
              </div>

              {/* Name & Teaser */}
              <h3 className="mt-4 font-display text-2xl font-bold text-text sm:text-3xl">
                {activePlace.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {activePlace.shortDescription}
              </p>

              {/* Primary 360° Action Button */}
              <div className="mt-6">
                {hasActive360 ? (
                  <button
                    type="button"
                    onClick={() => setIsViewerOpen(true)}
                    className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    <Move3d className="h-4 w-4" aria-hidden="true" />
                    <span>Launch 360° Virtual Tour</span>
                    <Maximize2
                      className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <div className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-border bg-background px-5 py-3 text-xs font-semibold text-muted">
                    <Move3d className="h-4 w-4 opacity-70" aria-hidden="true" />
                    360° panorama for {activePlace.name} coming soon
                  </div>
                )}
              </div>
            </div>

            {/* Quick Destination Selector (All 8 Places — North to South) */}
            <div className="mt-7 border-t border-border pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Destinations on the Map
              </p>
              <div
                role="group"
                aria-label="Select a destination on the map"
                className="mt-3 flex flex-wrap gap-2"
              >
                {orderedPlaces.map((place, idx) => {
                  const isActive = place.slug === activePlace.slug;
                  const has360 = Boolean(place.streetViewUrl);
                  return (
                    <button
                      key={place.slug}
                      type="button"
                      onClick={() => setActiveSlug(place.slug)}
                      aria-pressed={isActive}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? "border-primary bg-primary text-primary-foreground shadow-xs"
                          : "border-border bg-background text-text hover:border-primary/50 hover:text-primary"
                      }`}
                    >
                      <span
                        className={`text-[10px] font-bold ${
                          isActive
                            ? "text-primary-foreground/80"
                            : "text-muted"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      {place.name}
                      {has360 && (
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold leading-none ${
                            isActive
                              ? "bg-primary-foreground/20 text-primary-foreground"
                              : "bg-primary/15 text-primary"
                          }`}
                        >
                          360°
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen 360° Modal — dynamically imported only when opened */}
      {isViewerOpen && activePlace.streetViewUrl && (
        <StreetViewModal
          places={orderedPlaces}
          activePlace={activePlace}
          onSelectPlace={(slug) => setActiveSlug(slug)}
          onClose={handleCloseViewer}
        />
      )}
    </>
  );
}
