"use client"

import type React from "react"

import { useLayoutEffect, useRef } from "react"
import { gsap } from "../lib/gsap"

interface Props {
  id: string
  title: string
  children: React.ReactNode
  direction?: "up" | "left" | "right"
}

export default function Section({ id, title, children, direction = "up" }: Props) {
  const container = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    if (!container.current) return

    const ctx = gsap.context(() => {
      const offset = direction === "up" ? { y: 60 } : direction === "left" ? { x: -60 } : { x: 60 }

      gsap.from(container.current!.querySelectorAll("[data-animate]")!, {
        ...offset,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: container.current,
          start: "top 85%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
        },
      })
    }, container)

    return () => ctx.revert()
  }, [direction])

  return (
    <section id={id} className="section-anchor pt-16 md:pt-24 lg:pt-32" ref={container}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent text-balance"
          data-animate
        >
          {title}
        </h2>
        <div data-animate>{children}</div>
      </div>
    </section>
  )
}
