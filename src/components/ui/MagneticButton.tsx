"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}

export function MagneticButton({
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
}: MagneticButtonProps) {
  const reduced = useReducedMotion();

  const baseStyles =
    variant === "primary"
      ? "bg-sandstone text-midnight hover:bg-snow"
      : "border border-snow/35 text-snow hover:border-sandstone hover:text-sandstone";

  const sharedClass = `inline-flex items-center justify-center gap-3 px-6 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${baseStyles} ${className}`;

  const motionProps = reduced
    ? {}
    : {
        whileHover: { y: -2 },
        whileTap: { scale: 0.98 },
        transition: { duration: 0.2, ease: "easeOut" as const },
      };

  if (href) {
    return (
      <motion.div className="inline-block" {...motionProps}>
        <Link href={href} className={sharedClass}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={sharedClass}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
