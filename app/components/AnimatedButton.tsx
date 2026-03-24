"use client"

import { useRef, useEffect } from "react"
import { gsap } from "../lib/gsap"

export default function AnimatedButton({ label }: { label: string }) {
  const btn = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!btn.current) return

    const el = btn.current
    const enter = () => {
      gsap.to(el, { scale: 1.05, y: -2, duration: 0.2, ease: "power2.out" })
    }
    const leave = () => {
      gsap.to(el, { scale: 1.0, y: 0, duration: 0.2, ease: "power2.out" })
    }

    el.addEventListener("mouseenter", enter)
    el.addEventListener("mouseleave", leave)
    return () => {
      el.removeEventListener("mouseenter", enter)
      el.removeEventListener("mouseleave", leave)
    }
  }, [])

  return (
    <button
      ref={btn}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
    >
      {label}
    </button>
  )
}
