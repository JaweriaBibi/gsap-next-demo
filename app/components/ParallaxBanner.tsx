"use client"

import { useLayoutEffect, useRef } from "react"
import { gsap } from "../lib/gsap"

export default function ParallaxBanner() {
  const wrap = useRef<HTMLDivElement | null>(null)
  const bg = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    if (!wrap.current || !bg.current) return

    const ctx = gsap.context(() => {
      gsap.to(bg.current!, {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      })
    }, wrap)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={wrap} className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden">
      <div
        ref={bg}
        className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 opacity-90"
      />
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative z-10 h-full flex items-center justify-center px-4">
        <div className="text-center text-white max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">Parallax Magic</h3>
          <p className="text-lg md:text-xl lg:text-2xl opacity-90 text-pretty">
            Experience smooth scrolling animations that bring your content to life
          </p>
        </div>
      </div>
    </div>
  )
}
