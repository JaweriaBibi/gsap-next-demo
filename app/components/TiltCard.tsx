"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";

function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ");
}

export function TiltCard({
  children,
  className,
  max = 10, // max degrees of tilt
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const quickX = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const quickY = useRef<ReturnType<typeof gsap.quickTo> | null>(null);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onEnter = () => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;
    gsap.set(el, { transformPerspective: 800, transformOrigin: "center" });
    quickX.current = gsap.quickTo(el, "rotateX", { duration: 0.3, ease: "power3.out" });
    quickY.current = gsap.quickTo(el, "rotateY", { duration: 0.3, ease: "power3.out" });
  };

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;

    const r = el.getBoundingClientRect();
    // normalized -1..1 inside the card
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;

    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const ry = clamp(nx) * max;   // left/right -> rotateY
    const rx = -clamp(ny) * max;  // up/down   -> rotateX (invert so up tilts back)

    quickX.current?.(rx);
    quickY.current?.(ry);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;
    gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.4, ease: "power3.out" });
  };

  return (
    <div
      ref={ref}
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn(
        "rounded-2xl mt-8 border border-slate-200 bg-white p-6 shadow-lg transform-gpu will-change-transform",
        className
      )}
    >
      {children}
    </div>
  );
}
