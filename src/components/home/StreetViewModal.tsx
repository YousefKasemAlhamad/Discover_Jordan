"use client";

import { useEffect, useRef, useState } from "react";
import { Compass, Loader2, MapPin, Move3d, X } from "lucide-react";
import { formatCoordinates } from "@/lib/jordanMap";
import type { MapPlace } from "@/components/home/JordanMap";

interface StreetViewModalProps {
  places: MapPlace[];
  activePlace: MapPlace;
  onSelectPlace: (slug: string) => void;
  onClose: () => void;
}

/**
 * Full-viewport 360° Google Street View modal.
 * Dynamically imported so zero viewer code or third-party iframe requests
 * load until the visitor explicitly launches a 360° tour.
 */
export default function StreetViewModal({
  places,
  activePlace,
  onSelectPlace,
  onClose,
}: StreetViewModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);

  const currentUrl = activePlace.streetViewUrl ?? null;
  const isIframeLoaded = currentUrl !== null && loadedUrl === currentUrl;

  // Close on Escape, lock body scroll, and focus the close button on mount.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const availableCount = places.filter((p) => Boolean(p.streetViewUrl)).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="street-view-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b101b]/90 p-3 backdrop-blur-md sm:p-5 lg:p-7"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="jordan-map__card-enter flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#111622] text-[#f5f0e8] shadow-2xl"
      >
        {/* ---- Top HUD Bar ---------------------------------------------- */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#151c2c]/95 px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#e87a54] px-3 py-1 text-xs font-bold tracking-wide text-[#111622]">
              <Move3d className="h-3.5 w-3.5" aria-hidden="true" />
              360° LIVE
            </span>

            <div className="min-w-0">
              <h2
                id="street-view-modal-title"
                className="truncate font-display text-lg font-bold text-[#f5f0e8] sm:text-xl"
              >
                {activePlace.name}
              </h2>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-[#9ca6b8]">
                <span className="inline-flex items-center gap-1">
                  <MapPin
                    className="h-3 w-3 text-[#7fa677]"
                    aria-hidden="true"
                  />
                  {activePlace.governorate}
                </span>
                <span className="hidden items-center gap-1 sm:inline-flex">
                  <Compass
                    className="h-3 w-3 text-[#e87a54]"
                    aria-hidden="true"
                  />
                  {formatCoordinates(activePlace.coordinates)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close 360° viewer"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f5f0e8] transition-colors hover:border-[#e87a54] hover:bg-[#e87a54] hover:text-[#111622]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ---- 360° Street View Interactive Canvas ---------------------- */}
        <div className="relative flex-1 bg-[#0b101b]">
          {/* Smooth loading overlay while Street View initializes */}
          {currentUrl && !isIframeLoaded && (
            <div
              role="status"
              aria-label={`Loading 360° view of ${activePlace.name}`}
              className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#111622]"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#e87a54]/30 bg-[#e87a54]/10 text-[#e87a54]">
                <Loader2
                  className="h-7 w-7 animate-spin"
                  aria-hidden="true"
                />
              </span>
              <p className="font-display text-lg font-semibold text-[#f5f0e8]">
                Entering {activePlace.name} in 360°…
              </p>
              <p className="text-xs text-[#9ca6b8]">
                Drag to look around · Scroll or pinch to zoom
              </p>
            </div>
          )}

          {currentUrl ? (
            <iframe
              key={currentUrl}
              src={currentUrl}
              title={`${activePlace.name} — Interactive 360° Street View`}
              loading="lazy"
              allowFullScreen
              allow="accelerometer; gyroscope; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setLoadedUrl(currentUrl)}
              className={`h-full w-full border-0 transition-opacity duration-500 ${
                isIframeLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
              <Move3d
                className="h-10 w-10 text-[#e87a54]/70"
                aria-hidden="true"
              />
              <p className="font-display text-xl font-bold text-[#f5f0e8]">
                360° panorama coming soon for {activePlace.name}
              </p>
              <p className="max-w-md text-sm text-[#9ca6b8]">
                Add a Google Street View embed URL for this destination in{" "}
                <code className="text-[#e87a54]">src/data/places.ts</code>.
              </p>
            </div>
          )}

          {/* Unobtrusive interaction hint pill */}
          {currentUrl && isIframeLoaded && (
            <div className="pointer-events-none absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-[#111622]/80 px-3.5 py-1.5 text-xs font-medium text-[#f5f0e8]/90 backdrop-blur-md sm:inline-flex">
              <Move3d className="h-3.5 w-3.5 text-[#e87a54]" aria-hidden="true" />
              Drag to look around 360° · Scroll to zoom
            </div>
          )}
        </div>

        {/* ---- Bottom Mini Switcher across all 8 Destinations ----------- */}
        <div className="flex flex-col gap-2 border-t border-white/10 bg-[#151c2c]/95 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span className="shrink-0 text-xs font-medium text-[#9ca6b8]">
            360° Tours ({availableCount}/{places.length} ready)
          </span>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
            {places.map((place) => {
              const has360 = Boolean(place.streetViewUrl);
              const isSelected = place.slug === activePlace.slug;

              return (
                <button
                  key={place.slug}
                  type="button"
                  disabled={!has360}
                  onClick={() => has360 && onSelectPlace(place.slug)}
                  aria-pressed={isSelected}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all ${
                    isSelected
                      ? "border-[#e87a54] bg-[#e87a54] text-[#111622]"
                      : has360
                        ? "cursor-pointer border-white/15 bg-white/5 text-[#f5f0e8] hover:border-[#e87a54]/60 hover:bg-white/10"
                        : "cursor-not-allowed border-white/10 bg-transparent text-[#9ca6b8]/55"
                  }`}
                >
                  {place.name}
                  {has360 ? (
                    <span
                      className={`text-[10px] font-bold ${
                        isSelected ? "text-[#111622]/80" : "text-[#e87a54]"
                      }`}
                    >
                      360°
                    </span>
                  ) : (
                    <span className="text-[10px] opacity-75">Soon</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
