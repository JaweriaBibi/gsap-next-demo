"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";

function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ");
}

export function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onEnter = () => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;
    gsap.killTweensOf(el);
    gsap.to(el, {
      y: -6,
      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
      duration: 0.3,
      ease: "power3.out",
    });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;
    gsap.killTweensOf(el);
    gsap.to(el, {
      y: 0,
      boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
      duration: 0.35,
      ease: "power3.out",
    });
  };

  return (
    <div
      ref={ref}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={cn(
        "rounded-2xl mt-8 border border-white/20 bg-white/20 p-6 text-slate-900 shadow-xl backdrop-blur-md will-change-transform",
        className
      )}
    >
      {children}
    </div>
  );
}
