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
      setVisible(scrollTop > 350);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentMilestone =
    [...MILESTONES].reverse().find((m) => percent >= m.pct) ?? MILESTONES[0];

  // SVG trail path length ~ 120
  const pathLength = 120;
  const dashOffset = pathLength - (pathLength * percent) / 100;

  return (
    <aside
      aria-label="Chỉ báo tiến trình kể chuyện Scroll to Summit"
      className={`fixed bottom-6 right-6 z-30 hidden xl:flex flex-col items-end gap-3 transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="w-44 border border-mist/25 bg-midnight/85 p-3.5 backdrop-blur-md">
        <div className="flex items-baseline justify-between">
          <span className="font-display text-[10px] uppercase tracking-[0.22em] text-mist">
            SCROLL TO SUMMIT
          </span>
          <span className="font-display text-lg font-semibold text-sandstone">
            {percent}%
          </span>
        </div>

        {/* Stylized SVG Mountain Trail */}
        <svg
          viewBox="0 0 140 54"
          className="my-2.5 h-12 w-full"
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
            stroke="#C4A477"
            strokeWidth="2"
            strokeDasharray={pathLength}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
          <circle cx="136" cy="6" r="2.5" fill="#F1EFE7" />
        </svg>

        <div className="space-y-0.5 border-t border-mist/15 pt-2">
          <p className="text-[11px] font-medium text-snow">
            {currentMilestone.vi} · {currentMilestone.label}
          </p>
          <p className="text-[10px] leading-snug text-mist">
            Minh họa kể chuyện, không phải dữ liệu GPS hay độ cao thực tế.
          </p>
        </div>
      </div>
    </aside>
  );
}
