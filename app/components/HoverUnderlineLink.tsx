"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";

type HoverUnderlineLinkProps = {
  href: string;
  children: React.ReactNode;
  /** Tailwind height class for the underline (e.g. 'h-0.5', 'h-[2px]') */
  thicknessClass?: string;
  /** Tailwind offset from text baseline (e.g. '-bottom-0.5') */
  offsetClass?: string;
  duration?: number; // seconds
};

export function HoverUnderlineLink({
  href,
  children,
  thicknessClass = "h-0.5",
  offsetClass = "-bottom-0.5",
  duration = 0.25,
}: HoverUnderlineLinkProps) {
  const lineRef = useRef<HTMLSpanElement | null>(null);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const show = () => {
    const line = lineRef.current;
    if (!line || prefersReducedMotion) return;
    gsap.killTweensOf(line);
    gsap.to(line, { scaleX: 1, duration, ease: "power2.out" });
  };

  const hide = () => {
    const line = lineRef.current;
    if (!line || prefersReducedMotion) return;
    gsap.killTweensOf(line);
    gsap.to(line, { scaleX: 0, duration, ease: "power2.out" });
  };

  return (
    <a
      href={href}
      className="relative inline-block font-semibold text-indigo-600 hover:text-indigo-700 focus:outline-none"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      <span className="relative z-10">{children}</span>
      <span
        ref={lineRef}
        aria-hidden="true"
        className={[
          "pointer-events-none absolute left-0 w-full origin-left scale-x-0 bg-current will-change-transform",
          thicknessClass,
          offsetClass,
        ].join(" ")}
        style={{ transformOrigin: "left center" }}
      />
    </a>
  );
}
