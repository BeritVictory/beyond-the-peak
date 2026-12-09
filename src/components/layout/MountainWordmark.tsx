import Link from "next/link";

interface MountainWordmarkProps {
  className?: string;
  compact?: boolean;
}

export function MountainWordmark({
  className = "",
  compact = false,
}: MountainWordmarkProps) {
  return (
    <Link
      href="/"
      aria-label="BEYOND THE PEAK — Trang chủ"
      className={`group inline-flex items-center gap-3 text-snow focus-visible:outline-sandstone ${className}`}
    >
      <svg
        width="34"
        height="24"
        viewBox="0 0 34 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
      >
        <path
          d="M2 21L12.5 5.5L18.5 14.5L23.5 8L32 21"
          stroke="#F1EFE7"
          strokeWidth="1.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M9 21L16.5 11.5L21.5 17.5"
          stroke="#C4A477"
          strokeWidth="1.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <circle cx="23.5" cy="3.5" r="1.5" fill="#C4A477" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base sm:text-lg font-semibold tracking-[0.18em] uppercase text-snow">
            BEYOND THE PEAK
          </span>
          <span className="text-[10px] tracking-[0.22em] uppercase text-mist mt-0.5">
            Chinh phục giới hạn
          </span>
        </span>
      )}
    </Link>
  );
}
