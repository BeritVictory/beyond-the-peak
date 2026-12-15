"use client";

import { useEffect, useState } from "react";

const MILESTONES = [
  { pct: 0, label: "Base Camp", vi: "Chân núi" },
  { pct: 25, label: "Forest Line", vi: "Rừng sương" },
  { pct: 50, label: "Ridge", vi: "Sống núi" },
  { pct: 75, label: "Cloud Sea", vi: "Biển mây" },
  { pct: 100, label: "Summit", vi: "Đỉnh cao" },
];

export function SummitProgressHUD() {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const raw = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setPercent(Math.round(raw));
      setVisible(scrollTop > 220);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const currentMilestone =
    [...MILESTONES].reverse().find((m) => percent >= m.pct) ?? MILESTONES[0];

  const dashOffset = 100 - percent;

  return (
    <aside
      aria-label="Chỉ báo tiến trình kể chuyện Scroll to Summit"
      className={`fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 flex flex-col items-end transition-opacity duration-500 sm:right-6 sm:bottom-6 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="w-36 border border-mist/25 bg-midnight/90 p-2.5 backdrop-blur-md sm:w-44 sm:p-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-display text-[9px] uppercase tracking-[0.18em] text-mist sm:text-[10px] sm:tracking-[0.22em]">
            SCROLL TO SUMMIT
          </span>
          <span className="font-display text-sm font-semibold text-sandstone sm:text-lg">
            {percent}%
          </span>
        </div>

        {/* Stylized SVG Mountain Trail */}
        <svg
          viewBox="0 0 140 54"
          className="my-1.5 h-8 w-full sm:my-2.5 sm:h-12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 48 L36 34 L62 40 L92 18 L112 24 L136 6"
            stroke="rgba(139, 150, 141, 0.25)"
            strokeWidth="1.5"
          />
          <path
            d="M4 48 L36 34 L62 40 L92 18 L112 24 L136 6"
            pathLength={100}
            stroke="#C4A477"
            strokeWidth="2"
            strokeDasharray={100}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
          <circle cx="136" cy="6" r="2.5" fill="#F1EFE7" />
        </svg>

        <div className="space-y-0.5 border-t border-mist/15 pt-1.5 sm:pt-2">
          <p className="truncate text-[10px] font-medium text-snow sm:text-[11px]">
            {currentMilestone.vi} · {currentMilestone.label}
          </p>
          <p className="hidden text-[10px] leading-snug text-mist sm:block">
            Minh họa kể chuyện, không phải dữ liệu GPS hay độ cao thực tế.
          </p>
        </div>
      </div>
    </aside>
  );
}
