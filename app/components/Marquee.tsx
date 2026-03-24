"use client";
import React, { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";

function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ");
}

type MarqueeProps = {
  children: React.ReactNode;
  /** Seconds for one half-track loop */
  speed?: number;
  className?: string;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
};

export function Marquee({
  children,
  speed = 30,
  className,
  direction = "left",
  pauseOnHover = false,
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Respect prefers-reduced-motion
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const fromX = direction === "left" ? 0 : -50;
    const toX = direction === "left" ? -50 : 0;

    const tween = gsap.fromTo(
      track,
      { xPercent: fromX },
      { xPercent: toX, repeat: -1, duration: speed, ease: "none" }
    );

    tweenRef.current = tween;
    return () => {
      tween.kill();
      tweenRef.current = null;
    };
  }, [speed, direction]);

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      onMouseEnter={pauseOnHover ? () => tweenRef.current?.pause() : undefined}
      onMouseLeave={pauseOnHover ? () => tweenRef.current?.resume() : undefined}
      aria-live="off"
    >
      <div ref={trackRef} className="flex min-w-[200%] gap-8">
        <div className="flex w-1/2 shrink-0 items-center justify-around gap-8">
          {children}
        </div>
        <div
          className="flex w-1/2 shrink-0 items-center justify-around gap-8"
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
