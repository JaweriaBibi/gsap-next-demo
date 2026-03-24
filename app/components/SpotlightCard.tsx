"use client";
import React, { useEffect, useRef } from "react";
function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ");
}

export function SpotlightCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const maskRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current, mask = maskRef.current; if (!el || !mask) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left; const y = e.clientY - r.top;
      mask.style.setProperty("--x", `${x}px`);
      mask.style.setProperty("--y", `${y}px`);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <div ref={ref} className={cn("relative mt-8  overflow-hidden rounded-2xl border border-slate-200 bg-white p-6", className)}>
      <div
        ref={maskRef}
        className="pointer-events-none  absolute inset-0"
        style={{
          background: "radial-gradient(240px circle at var(--x,50%) var(--y,50%), rgba(99,102,241,0.25), transparent 60%)",
        }}
      />
      {children}
    </div>
  );
}