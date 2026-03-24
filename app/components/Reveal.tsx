"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";
function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ");
}

function useIsomorphicLayoutEffect(effect: React.EffectCallback, deps?: React.DependencyList) {
  const isBrowser = typeof window !== "undefined";
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return isBrowser ? useEffect(effect, deps) : useEffect(effect, deps);
}

export function Reveal({
  children,
  from = { y: 24, opacity: 0 },
  to = { y: 0, opacity: 1 },
  duration = 0.8,
  delay = 0,
  once = true,
  stagger = 0.08,
  className,
}: {
  children: React.ReactNode;
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  duration?: number;
  delay?: number;
  once?: boolean;
  stagger?: number;
  className?: string;
}) {
  const root = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const targets = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-reveal]"));
    const ctx = gsap.context(() => {
      gsap.set(targets, from);
      ScrollTrigger.batch(targets, {
        start: "top 85%",
        onEnter: (batch) => gsap.to(batch, { ...to, duration, delay, stagger, overwrite: true }),
        onLeaveBack: (batch) => {
          if (!once) gsap.set(batch, from);
        },
      });
    }, el);
    return () => ctx.revert();
  }, [from, to, duration, delay, once, stagger]);

  return (
    <div ref={root} className={className}>
      {/* Wrap each child in a marker */}
      {React.Children.map(children, (child, i) => (
        <div data-reveal key={i}>{child}</div>
      ))}
    </div>
  );
}