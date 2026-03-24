"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
function useIsomorphicLayoutEffect(effect: React.EffectCallback, deps?: React.DependencyList) {
  const isBrowser = typeof window !== "undefined";
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return isBrowser ? useEffect(effect, deps) : useEffect(effect, deps);
}
export function StaggerChildren({
  children,
  amount = 0.12,
  from = { y: 16, opacity: 0 },
  to = { y: 0, opacity: 1 },
  className,
}: {
  children: React.ReactNode;
  amount?: number;
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = gsap.utils.toArray<HTMLElement>(Array.from(el.children));
    const ctx = gsap.context(() => {
      gsap.set(items, from);
      gsap.to(items, { ...to, duration: 0.7, stagger: amount, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    }, el);
    return () => ctx.revert();
  }, [amount, from, to]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}