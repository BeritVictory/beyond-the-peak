"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/data/gallery";

gsap.registerPlugin(ScrollTrigger);

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (!sectionRef.current || !trackRef.current) return;

      const track = trackRef.current;
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const activePhoto: GalleryPhoto | null =
    lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden border-t border-mist/15 bg-forest py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto mb-10 w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="font-display text-xs uppercase tracking-[0.26em] text-sandstone">
              SECTION 08 · IMMERSIVE GALLERY
            </p>
            <h2
              id="gallery-heading"
              className="text-3xl font-semibold tracking-tight text-snow sm:text-5xl"
            >
              Khung hình của gió, mây và ánh sáng
            </h2>
          </div>
          <p className="text-xs uppercase tracking-[0.18em] text-mist">
            Nhấn vào ảnh để mở toàn màn hình · Hỗ trợ phím mũi tên
          </p>
        </div>
      </div>

      {/* Horizontal Scroll Track (GSAP on desktop, touch-scroll on mobile/tablet) */}
      <div className="w-full overflow-x-auto lg:overflow-visible no-scrollbar">
        <div
          ref={trackRef}
          className="flex gap-6 px-5 sm:px-8 lg:px-12 will-change-transform"
        >
          {GALLERY_PHOTOS.map((photo, index) => (
            <figure
              key={photo.id}
              className="w-[82vw] shrink-0 sm:w-[60vw] lg:w-[44vw] space-y-3"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Phóng to ảnh: ${photo.title}`}
                className="group relative block aspect-[16/10] w-full overflow-hidden bg-midnight text-left focus-visible:outline-sandstone"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 82vw, 44vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-midnight/15 transition-colors group-hover:bg-midnight/0" />
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-midnight/75 text-snow opacity-85 transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="flex items-baseline justify-between gap-4 border-b border-mist/20 pb-3">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-sandstone">
                    {photo.category}
                  </span>
                  <span className="text-base font-medium text-snow">
                    {photo.title}
                  </span>
                </div>
                <span className="text-[11px] text-mist">{photo.credit}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Xem ảnh: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-midnight/95 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-[0.2em] text-sandstone">
              {lightboxIndex + 1} / {GALLERY_PHOTOS.length} ·{" "}
              {activePhoto.category}
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Đóng trình xem ảnh"
              className="inline-flex items-center gap-2 border border-mist/35 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-snow hover:border-sandstone hover:text-sandstone"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Đóng
            </button>
          </div>

          <div className="relative mx-auto my-4 aspect-[16/10] w-full max-w-5xl overflow-hidden bg-forest">
            <Image
              src={activePhoto.src}
              alt={activePhoto.alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>

          <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-snow">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-mist">
                {activePhoto.caption} · {activePhoto.credit}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_PHOTOS.length) %
                      GALLERY_PHOTOS.length
                  )
                }
                aria-label="Ảnh trước"
                className="inline-flex h-11 w-11 items-center justify-center border border-mist/35 text-snow hover:border-sandstone hover:text-sandstone"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)
                }
                aria-label="Ảnh tiếp theo"
                className="inline-flex h-11 w-11 items-center justify-center border border-mist/35 text-snow hover:border-sandstone hover:text-sandstone"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
