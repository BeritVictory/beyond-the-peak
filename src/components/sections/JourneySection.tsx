"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MEDIA_ASSETS } from "@/data/assets";

gsap.registerPlugin(ScrollTrigger);

export function JourneySection() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const chapters = MEDIA_ASSETS.journey;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      if (!containerRef.current) return;

      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: `+=${chapters.length * 85}%`,
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const idx = Math.min(
            chapters.length - 1,
            Math.floor(self.progress * chapters.length)
          );
          setActiveIndex(idx);
        },
      });

      return () => {
        trigger.kill();
      };
    });

    return () => mm.revert();
  }, [chapters.length]);

  const current = chapters[activeIndex] ?? chapters[0];

  return (
    <section
      id="journey"
      ref={containerRef}
      aria-label="Hành trình từ chân núi lên đỉnh cao"
      className="relative bg-forest text-snow"
    >
      {/* Desktop pinned cinematic experience */}
      <div className="hidden md:flex min-h-screen w-full items-center overflow-hidden border-t border-mist/15">
        {/* Background layered crossfading images */}
        <div className="absolute inset-0" aria-hidden="true">
          {chapters.map((chapter, idx) => (
            <div
              key={chapter.step}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                idx === activeIndex
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105"
              }`}
            >
              <Image
                src={chapter.image}
                alt={chapter.alt}
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-midnight/92 via-midnight/70 to-midnight/35" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-12 items-center gap-8 px-8 lg:px-12">
          <div className="col-span-7 space-y-6">
            <div className="flex items-center gap-4">
              <span className="font-display text-sm tracking-[0.25em] text-sandstone">
                CHƯƠNG {current.step} / 0{chapters.length}
              </span>
              <span className="h-[1px] w-12 bg-sandstone/50" />
              <span className="font-display text-xs uppercase tracking-[0.25em] text-mist">
                {current.englishTag}
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-snow lg:text-6xl">
              {current.title}
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-snow/85 lg:text-lg">
              {current.description}
            </p>

            {/* Chapter selector buttons for keyboard & direct click */}
            <div className="flex flex-wrap gap-2 pt-4">
              {chapters.map((c, idx) => (
                <button
                  key={c.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Xem chương ${c.step}: ${c.title}`}
                  aria-current={idx === activeIndex ? "step" : undefined}
                  className={`px-3 py-1.5 text-xs uppercase tracking-[0.18em] transition-colors border ${
                    idx === activeIndex
                      ? "border-sandstone bg-sandstone text-midnight font-semibold"
                      : "border-mist/30 text-snow/70 hover:border-sandstone/70 hover:text-snow"
                  }`}
                >
                  {c.step}
                </button>
              ))}
            </div>
          </div>

          <div className="col-span-5 flex justify-end">
            <div className="w-full max-w-sm border-l border-sandstone/40 pl-6 space-y-4">
              <p className="text-xs uppercase tracking-[0.22em] text-sandstone">
                Tiến trình câu chuyện
              </p>
              <ol className="space-y-3">
                {chapters.map((c, idx) => (
                  <li
                    key={c.step}
                    className={`flex items-baseline gap-3 transition-opacity duration-300 ${
                      idx === activeIndex
                        ? "opacity-100 text-snow"
                        : idx < activeIndex
                        ? "opacity-60 text-mist"
                        : "opacity-35 text-mist"
                    }`}
                  >
                    <span className="font-display text-xs text-sandstone">
                      {c.step}
                    </span>
                    <span className="text-sm font-medium">{c.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & reduced-motion friendly stacked layout */}
      <div className="md:hidden px-5 py-16 space-y-10 border-t border-mist/15">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.25em] text-sandstone">
            THE JOURNEY
          </p>
          <h2 className="text-3xl font-semibold text-snow">
            Từ phố thị đến đỉnh cao
          </h2>
        </div>
        <div className="space-y-10">
          {chapters.map((chapter) => (
            <article
              key={chapter.step}
              className="space-y-4 border-b border-mist/15 pb-8 last:border-b-0"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-midnight">
                <Image
                  src={chapter.image}
                  alt={chapter.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-sandstone">
                <span>{chapter.step}</span>
                <span>·</span>
                <span className="font-display">{chapter.englishTag}</span>
              </div>
              <h3 className="text-2xl font-semibold text-snow">
                {chapter.title}
              </h3>
              <p className="text-sm leading-relaxed text-snow/80">
                {chapter.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
