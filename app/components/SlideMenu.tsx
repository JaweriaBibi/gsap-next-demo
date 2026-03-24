"use client";
import React, { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

type SlideMenuProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: "left" | "right";
  className?: string;
  ariaLabel?: string; // fallback if you don't provide an aria-labelledby
};

export function SlideMenu({
  open,
  onClose,
  children,
  side = "right",
  className,
  ariaLabel = "Slide-in menu",
}: SlideMenuProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  // Ensure they're hidden before first paint
  useLayoutEffect(() => {
    const panel = panelRef.current, overlay = overlayRef.current;
    if (!panel || !overlay) return;
    gsap.set([panel, overlay], { display: "none" });
  }, []);

  // Open/close animation + focus mgmt + body scroll lock
  useEffect(() => {
    const panel = panelRef.current, overlay = overlayRef.current;
    if (!panel || !overlay) return;

    const reduce = typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (open) {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
      gsap.set([overlay, panel], { display: "block" });

      const fromX = side === "right" ? 100 : -100;
      if (reduce) {
        gsap.set(overlay, { opacity: 1 });
        gsap.set(panel, { xPercent: 0 });
      } else {
        tlRef.current?.kill();
        tlRef.current = gsap
          .timeline()
          .fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power2.out" })
          .fromTo(panel, { xPercent: fromX }, { xPercent: 0, duration: 0.35, ease: "power3.out" }, "<");
      }

      // move focus inside
      const firstFocusable = panel.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      (firstFocusable ?? panel).focus();
    } else {
      document.body.style.overflow = "";
      const toX = side === "right" ? 100 : -100;

      if (reduce) {
        gsap.set(overlay, { opacity: 0 });
        gsap.set(panel, { xPercent: toX });
        gsap.set([overlay, panel], { display: "none" });
      } else {
        tlRef.current?.kill();
        tlRef.current = gsap
          .timeline({
            onComplete: () => { gsap.set([panel, overlay], { display: "none" }); },
          })
          .to(panel, { xPercent: toX, duration: 0.3, ease: "power3.in" })
          .to(overlay, { opacity: 0, duration: 0.2, ease: "power2.in" }, "<");
      }

      // restore focus
      prevFocusRef.current?.focus();
    }

    return () => {
      tlRef.current?.kill();
    };
  }, [open, side]);

  // ESC to close + focus trap when open
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter(el => !el.hasAttribute("disabled") && !el.getAttribute("aria-hidden"));

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [open, onClose]);

  const sideClasses = side === "right" ? "right-0 border-l" : "left-0 border-r";

  return (
    <>
      <div
        ref={overlayRef}
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 z-40 bg-black/40 hidden"
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        aria-hidden={open ? "false" : "true"}
        tabIndex={-1}
        className={[
          "fixed top-0 z-50 hidden h-full w-80 max-w-[85vw] overflow-y-auto bg-white p-6 shadow-xl",
          "focus:outline-none outline-none border-slate-200",
          sideClasses,
          className ?? "",
        ].join(" ")}
      >
        <button
          onClick={onClose}
          className="mb-4 rounded-lg border px-3 py-1 text-sm hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          Close
        </button>
        {children}
      </aside>
    </>
  );
}
