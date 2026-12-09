"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { MEDIA_ASSETS } from "@/data/assets";
import { MagneticButton } from "../ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 36,
        opacity: 0,
        duration: 1.05,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (bgRef.current && sectionRef.current) {
        gsap.to(bgRef.current, {
          scale: 1.12,
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (contentRef.current && sectionRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -14,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToJourney = () => {
    const el = document.getElementById("journey");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Mở đầu hành trình"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-midnight pb-16 pt-28 sm:pb-24"
    >
      {/* Background cinematic mountain visual */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        {MEDIA_ASSETS.hero.video ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={MEDIA_ASSETS.hero.image}
            className="h-full w-full object-cover object-center"
          >
            <source src={MEDIA_ASSETS.hero.video} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={MEDIA_ASSETS.hero.image}
            alt={MEDIA_ASSETS.hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}
        {/* Atmospheric editorial vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/45 to-midnight/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight/75 via-transparent to-transparent" />
      </div>

      {/* Subtle topographic horizon line */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-20"
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 130 C 260 65, 520 145, 760 90 C 1000 35, 1220 120, 1440 70"
          stroke="#C4A477"
          strokeWidth="1"
        />
        <path
          d="M0 150 C 310 100, 590 160, 860 110 C 1100 70, 1280 130, 1440 95"
          stroke="#8B968D"
          strokeWidth="0.8"
        />
      </svg>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-4xl space-y-6">
          <p className="hero-reveal text-xs font-medium uppercase tracking-[0.28em] text-sandstone">
            Vượt giới hạn · Chạm tự do
          </p>

          <h1 className="hero-reveal font-display text-[clamp(3.2rem,9vw,8.2rem)] font-bold uppercase leading-[0.92] tracking-[-0.02em] text-snow">
            BEYOND THE PEAK.
          </h1>

          <p className="hero-reveal max-w-2xl text-lg font-light leading-relaxed text-snow/90 sm:text-2xl">
            “Không chỉ chinh phục ngọn núi. Hãy chinh phục chính mình.”
          </p>

          <div className="hero-reveal flex flex-wrap items-center gap-6 pt-3">
            <MagneticButton onClick={scrollToJourney}>
              Bắt đầu hành trình
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <span className="text-xs uppercase tracking-[0.2em] text-mist">
              Cuộn xuống để khám phá câu chuyện
            </span>
          </div>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-6 z-10 hidden items-center gap-3 sm:flex lg:right-12"
      >
        <span className="text-[10px] uppercase tracking-[0.26em] text-mist">
          Scroll
        </span>
        <div className="relative h-10 w-[1px] overflow-hidden bg-mist/30">
          <span className="absolute top-0 left-0 h-4 w-full animate-bounce bg-sandstone" />
        </div>
      </div>
    </section>
  );
}
