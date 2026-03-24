"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";

function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ");
}

export function MagneticButton({
  children,
  className,
  strength = 0.2, // how strongly text follows the pointer
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);
  const qx = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const qy = useRef<ReturnType<typeof gsap.quickTo> | null>(null);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onPointerEnter = () => {
    if (prefersReducedMotion) return;
    const inner = innerRef.current;
    if (!inner) return;
    qx.current = gsap.quickTo(inner, "x", { duration: 0.25, ease: "power3.out" });
    qy.current = gsap.quickTo(inner, "y", { duration: 0.25, ease: "power3.out" });
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    const r = wrap.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);

    qx.current?.(dx * strength);
    qy.current?.(dy * strength);
  };

  const onPointerLeave = () => {
    if (prefersReducedMotion) return;
    const inner = innerRef.current;
    if (!inner) return;
    gsap.to(inner, { x: 0, y: 0, duration: 0.35, ease: "power3.out" });
  };

  return (
    <div
      ref={wrapRef}
      className="inline-block"
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <button
        className={cn(
          "relative overflow-hidden rounded-xl border border-indigo-500/30 bg-indigo-600/90 px-5 py-2.5 text-white shadow backdrop-blur transform-gpu",
          className
        )}
      >
        <span ref={innerRef} className="inline-block will-change-transform">
          {children}
        </span>
      </button>
    </div>
  );
}
