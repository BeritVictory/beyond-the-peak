# ASSET CREDITS — BEYOND THE PEAK

All imagery used in **BEYOND THE PEAK — Chinh phục giới hạn** is stored locally in `public/images/` and converted to optimized `.webp` format (max width 1920px).

## Image Attribution & Licensing

| Local Asset | Usage | Source | License |
| :--- | :--- | :--- | :--- |
| `/images/hero-ridge.webp` | Section 01 Hero & Story 01 | Wikimedia Commons (`mountain ridge sunrise mist`) | CC BY-SA / Public Commons |
| `/images/journey-1-city.webp` | Section 02 Chapter 01 | Wikimedia Commons (`Saigon skyline dusk`) | CC BY-SA / Public Commons |
| `/images/journey-2-forest.webp` | Section 02 Chapter 02 & Gallery | Wikimedia Commons (`misty pine forest Vietnam`) | CC BY-SA / Public Commons |
| `/images/journey-3-trail.webp` | Section 02 Chapter 03 & Gallery | Wikimedia Commons (`mountain hiking trail ridge`) | CC BY-SA / Public Commons |
| `/images/journey-4-summit.webp` | Section 02 Chapter 04 & Lảo Thẩn | Wikimedia Commons (`mountain peak above clouds sunrise`) | CC BY-SA / Public Commons |
| `/images/journey-5-peace.webp` | Section 02 Chapter 05 | Wikimedia Commons (`calm mountain lake sunrise`) | CC BY-SA / Public Commons |
| `/images/dest-fansipan.webp` | Destination: Fansipan | Wikimedia Commons (`Fansipan mountain Vietnam`) | CC BY-SA / Public Commons |
| `/images/dest-bach-moc.webp` | Destination: Bạch Mộc Lương Tử | Wikimedia Commons (`Bach Moc Luong Tu`) | CC BY-SA / Public Commons |
| `/images/dest-nui-ba-den.webp` | Destination: Núi Bà Đen | Wikimedia Commons (`Nui Ba Den Tay Ninh`) | CC BY-SA / Public Commons |
| `/images/dest-ta-nang.webp` | Destination: Tà Năng – Phan Dũng | Wikimedia Commons (`Ta Nang Phan Dung`) | CC BY-SA / Public Commons |
| `/images/gallery-clouds.webp` | Destination: Tà Chì Nhù & Gallery | Wikimedia Commons (`sea of clouds mountains`) | CC BY-SA / Public Commons |
| `/images/gallery-camping.webp` | Section 08 Gallery (Camping) | Wikimedia Commons (`tent mountain sunrise`) | CC BY-SA / Public Commons |
| `/images/story-boots.webp` | Story 02 Cover | Derived from `/images/journey-3-trail.webp` (Wikimedia Commons) | CC BY-SA / Public Commons |
| `/images/final-summit.webp` | Section 10 Final Summit & Story 04 | Derived from `/images/journey-4-summit.webp` (Wikimedia Commons) | CC BY-SA / Public Commons |

## Replacing With Personal Assets

1. Place your own `.webp`, `.avif`, `.jpg`, or `.mp4` files inside `public/images/` (or `public/videos/`).
2. Update the file paths in `src/data/assets.ts`, `src/data/destinations.ts`, `src/data/stories.ts`, and `src/data/gallery.ts`.
3. Update this `ASSET_CREDITS.md` file with your own photography credits.

## Missing / Fallback Assets Report

- **Hero Background Video / Image-Sequence Canvas:** No pre-supplied `.mp4` video or frame-sequence assets were provided in the workspace. Section 01 (`HeroSection.tsx`) and Section 02 (`JourneySection.tsx`) implement a high-resolution WebP fallback with GSAP ScrollTrigger parallax, controlled scaling, and crossfades. You can enable a video background at any time by setting `MEDIA_ASSETS.hero.video` in `src/data/assets.ts`.
