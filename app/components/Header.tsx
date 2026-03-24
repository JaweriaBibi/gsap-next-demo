"use client"

import { useState } from "react"
import SideMenu from "./SideMenu"
import AnimatedButton from "./AnimatedButton"

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-xl border-b border-slate-200 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a
          href="#hero"
          className="font-bold text-xl sm:text-2xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
        >
          GSAP Studio
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-slate-700 hover:text-indigo-600 transition-colors duration-200 font-medium">
            About
          </a>
          <a
            href="#services"
            className="text-slate-700 hover:text-indigo-600 transition-colors duration-200 font-medium"
          >
            Services
          </a>
          <a
            href="#contact"
            className="text-slate-700 hover:text-indigo-600 transition-colors duration-200 font-medium"
          >
            Contact
          </a>
          <AnimatedButton label="Get Started" />
        </nav>

        <button
          aria-label="Open Menu"
          onClick={() => setOpen(true)}
          className="md:hidden inline-flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all duration-200"
        >
          <span className="text-xl text-slate-700">☰</span>
        </button>
      </div>
      <SideMenu open={open} onClose={() => setOpen(false)} />
    </header>
  )
}
