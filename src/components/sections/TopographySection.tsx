"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function TopographySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const paths = gsap.utils.toArray<SVGPathElement>(".topo-draw");
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.7,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="topography"
      ref={sectionRef}
      aria-labelledby="topography-heading"
      className="relative overflow-hidden border-t border-mist/15 bg-forest py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="space-y-6 lg:col-span-5">
          <p className="font-display text-xs uppercase tracking-[0.26em] text-sandstone">
            SECTION 05 · INTERACTIVE TOPOGRAPHY
          </p>
          <h2
            id="topography-heading"
            className="text-3xl font-semibold leading-tight text-snow sm:text-5xl"
          >
            Những đường đồng mức của sự trưởng thành
          </h2>
          <p className="text-sm leading-relaxed text-snow/80 sm:text-base">
            Trên bản đồ địa hình, các đường đồng mức khép kín mô tả độ dốc và sự
            thay đổi độ cao. Trong hành trình cá nhân, mỗi vòng tròn đồng tâm
            tượng trưng cho một ngưỡng giới hạn bạn từng bước đi qua — không
            phải theo đường thẳng, mà bằng những khúc quanh kiên nhẫn.
          </p>

          <div className="border-l-2 border-sandstone/70 pl-4 py-1 space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sandstone">
              Lưu ý minh họa
            </p>
            <p className="text-xs leading-relaxed text-mist">
              Sơ đồ địa hình dưới đây là hình ảnh khái niệm phục vụ kể chuyện,
              không phải bản đồ dẫn đường hoặc dữ liệu trắc địa thực tế.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative border border-mist/20 bg-midnight/60 p-4 sm:p-8">
            <svg
              viewBox="0 0 800 500"
              className="h-auto w-full"
              fill="none"
              role="img"
              aria-label="Minh họa đường đồng mức và tuyến đường khái niệm hướng lên đỉnh"
            >
              {/* Conceptual Contour Lines */}
              <path
                className="topo-draw"
                d="M70 420 C 120 260, 260 120, 440 100 C 620 80, 730 200, 720 340 C 710 440, 520 470, 340 455 C 180 442, 45 480, 70 420 Z"
                stroke="#8B968D"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />
              <path
                className="topo-draw"
                d="M140 380 C 185 250, 300 155, 445 145 C 585 135, 665 225, 650 325 C 635 410, 480 425, 340 410 C 220 398, 115 430, 140 380 Z"
                stroke="#8B968D"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <path
                className="topo-draw"
                d="M220 340 C 260 245, 345 190, 450 185 C 545 180, 600 245, 585 315 C 570 375, 460 385, 360 370 C 275 358, 200 378, 220 340 Z"
                stroke="#8B968D"
                strokeOpacity="0.55"
                strokeWidth="1.3"
              />
              <path
                className="topo-draw"
                d="M300 305 C 325 250, 380 225, 450 225 C 505 225, 535 260, 525 300 C 515 335, 450 340, 390 330 C 340 322, 288 330, 300 305 Z"
                stroke="#C4A477"
                strokeOpacity="0.65"
                strokeWidth="1.4"
              />

              {/* Stylized Conceptual Route */}
              <path
                className="topo-draw"
                d="M95 435 Q 200 385 240 325 T 355 280 T 435 268"
                stroke="#C4A477"
                strokeWidth="2.6"
                strokeLinecap="round"
              />

              {/* Milestone Nodes */}
              <g>
                <circle cx="95" cy="435" r="5" fill="#F1EFE7" />
                <text
                  x="110"
                  y="440"
                  fill="#F1EFE7"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  01 · Khởi hành
                </text>
              </g>
              <g>
                <circle cx="240" cy="325" r="5" fill="#C4A477" />
                <text
                  x="254"
                  y="322"
                  fill="#C4A477"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  02 · Nhịp thở
                </text>
              </g>
              <g>
                <circle cx="355" cy="280" r="5" fill="#C4A477" />
                <text
                  x="300"
                  y="264"
                  fill="#F1EFE7"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  03 · Vượt dốc
                </text>
              </g>
              <g>
                <circle cx="435" cy="268" r="6" fill="#F1EFE7" stroke="#C4A477" strokeWidth="2.5" />
                <text
                  x="448"
                  y="272"
                  fill="#F1EFE7"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  Đỉnh cao (Khái niệm)
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
