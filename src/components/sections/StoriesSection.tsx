"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { STORIES, type StoryCategory } from "@/data/stories";

const CATEGORIES: ("Tất cả" | StoryCategory)[] = [
  "Tất cả",
  "Triết lý",
  "Khởi đầu",
  "Bản lĩnh",
  "Khoảnh khắc",
  "Tĩnh lặng",
];

export function StoriesSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Tất cả" | StoryCategory
  >("Tất cả");
  const reduced = useReducedMotion();

  const filtered =
    selectedCategory === "Tất cả"
      ? STORIES
      : STORIES.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="border-t border-mist/15 bg-midnight py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="font-display text-xs uppercase tracking-[0.26em] text-sandstone">
              SECTION 07 · STORIES FROM THE MOUNTAINS
            </p>
            <h2
              id="stories-heading"
              className="text-3xl font-semibold tracking-tight text-snow sm:text-5xl"
            >
              Những trang viết từ triền núi
            </h2>
          </div>
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-sandstone hover:text-snow"
          >
            Mở toàn bộ chuyên mục
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Lọc câu chuyện theo chủ đề"
          className="mb-12 flex flex-wrap gap-2 border-b border-mist/15 pb-6"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors border ${
                  active
                    ? "border-sandstone bg-sandstone text-midnight font-semibold"
                    : "border-mist/25 text-snow/75 hover:border-sandstone/60 hover:text-snow"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <motion.div
          layout={!reduced}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((story) => (
              <motion.article
                key={story.slug}
                layout={!reduced}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="group flex flex-col justify-between border-b border-mist/20 pb-7"
              >
                <Link
                  href={`/stories/${story.slug}`}
                  className="block space-y-4"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest">
                    <Image
                      src={story.coverImage}
                      alt={story.coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-sandstone">
                    <span>{story.category}</span>
                    <span className="text-mist">{story.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-snow transition-colors group-hover:text-sandstone sm:text-2xl">
                    {story.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-mist">
                    {story.excerpt}
                  </p>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
