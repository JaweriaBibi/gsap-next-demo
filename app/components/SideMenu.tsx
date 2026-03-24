"use client"

import { useEffect, useLayoutEffect, useRef } from "react"
import { gsap } from "../lib/gsap"

type Props = {
  open: boolean
  onClose: () => void
}

export default function SideMenu({ open, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement | null>(null)
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  useLayoutEffect(() => {
    if (!panelRef.current || !overlayRef.current) return

    tl.current = gsap.timeline({ paused: true })
    tl.current
      .fromTo(overlayRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: "power2.out" }, 0)
      .fromTo(panelRef.current, { x: "-100%" }, { x: "0%", duration: 0.4, ease: "power3.out" }, 0.1)

    return () => {
      tl.current?.kill()
    }
  }, [])

  useEffect(() => {
    if (!tl.current) return
    open ? tl.current.play() : tl.current.reverse()
  }, [open])

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm opacity-0 pointer-events-none md:hidden"
        style={{ pointerEvents: open ? "auto" : "none" }}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className="fixed top-0 left-0 bottom-0 w-80 bg-gradient-to-b from-white/95 to-slate-50/95 backdrop-blur-xl shadow-2xl p-8 md:hidden border-r border-white/20"
        style={{ transform: "translateX(-100%)" }}
      >
        <div className="flex items-center justify-between mb-8">
          <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Menu
          </span>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors duration-200 flex items-center justify-center"
          >
            ✕
          </button>
        </div>
        <nav className="flex flex-col gap-6" onClick={onClose}>
          <a
            href="#about"
            className="text-lg font-medium text-slate-700 hover:text-indigo-600 transition-colors duration-200 py-2"
          >
            About
          </a>
          <a
            href="#services"
            className="text-lg font-medium text-slate-700 hover:text-indigo-600 transition-colors duration-200 py-2"
          >
            Services
          </a>
          <a
            href="#contact"
            className="text-lg font-medium text-slate-700 hover:text-indigo-600 transition-colors duration-200 py-2"
          >
            Contact
          </a>
        </nav>
      </div>
    </>
  )
}
