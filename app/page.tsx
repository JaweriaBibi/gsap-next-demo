"use client"

import Image from "next/image"
import { useLayoutEffect, useRef, useState } from "react"
import { gsap } from "./lib/gsap"
import Section from "./components/Section"
import ParallaxBanner from "./components/ParallaxBanner"
// import AnimatedButton from "./components/AnimatedButton"
import ServicesSection from "./components/ServicesSection"
import SharedLayoutAnimation from "./components/SharedLayoutAnimation"
import WalkDemoSection from "./components/WalkDemoSection"
import AnimatedButton from "./components/AnimatedButton"
import { Badge } from "./components/Badge"
import { Pill } from "./components/Pill"
import { HoverUnderlineLink } from "./components/HoverUnderlineLink"
import { Marquee } from "./components/Marquee"
import { SlideMenu } from "./components/SlideMenu"
import { ScrollProgressBar } from "./components/ScrollProgressBar"
import { GlassCard } from "./components/GlassCard"
import { TiltCard } from "./components/TiltCard"
import { SpotlightCard } from "./components/SpotlightCard"
import { MagneticButton } from "./components/MagneticButton"
import { Reveal } from "./components/Reveal"
import { Toggle } from "./components/Toggle"
import { StaggerChildren } from "./components/StaggerChildren"
import { Input } from "./components/Input"
import { GradientText } from "./components/GradientText"

// import { HeroWithVideoBG, AnimatedButton, GlassCard, Reveal, BackgroundVideo } 
//   from "../components/ui/UIKit";
function ProgressOnScroll() {
  const bar = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    if (!bar.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar.current,
        { width: "0%" },
        {
          width: "100%",
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: bar.current,
            start: "top 50%",
            toggleActions: "play none none reverse",
          },
        },
      )
    }, bar)
    return () => ctx.revert()
  }, [])

  return <div ref={bar} className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full shadow-lg" />



}

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement | null>(null)
  const [open, setOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [name, setName] = useState("");

  // Page-load animation for hero
  useLayoutEffect(() => {
    if (!heroRef.current) return
    const ctx = gsap.context(() => {
      const [heading, sub, cta] = heroRef.current!.querySelectorAll("[data-hero]")
      gsap.from([heading, sub, cta], {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* Hero */}
      <section
        id="hero"
        ref={heroRef}
        className="relative section-anchor py-20 md:py-32 lg:py-40 overflow-hidden"
      >
        {/* Background video */}
        <video
          ref={videoRef}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/background.mp4"
          aria-hidden="true"
        >
          <source src="/videos/hero.webm" type="video/webm" />
          <source src="/background.mp4" type="video/mp4" />
        </video>

        {/* Readability overlay (tune opacity to taste) */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white/70 to-white/30 dark:from-slate-950/60 dark:to-slate-900/30" />

        {/* Content */}
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="text-center lg:text-left">
            <h1
              data-hero
              className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent text-balance"
            >
              Smooth Animations with GSAP
            </h1>
            <p
              data-hero
              className="text-lg md:text-xl text-slate-700 dark:text-slate-300 mb-8 text-pretty leading-relaxed"
            >
              Experience page load, scroll-triggered reveals, hover effects, and sliding menus — all in a clean,
              responsive Next.js app with stunning visual design.
            </p>
            <div
              data-hero
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <AnimatedButton label="Explore Now" />
              <a
                href="#about"
                className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-300 dark:hover:text-indigo-200 font-semibold underline underline-offset-4 transition-colors duration-200"
              >
                Learn more
              </a>
            </div>
          </div>

          {/* Right visual stays as-is (image card) */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100 shadow-2xl">
            <Image src="/modern.jpg" alt="Hero illustration" fill className="object-cover" />
          </div>
        </div>
      </section>
      <WalkDemoSection />
      <ParallaxBanner />
      <SharedLayoutAnimation />

      <Section id="about" title="About Our Studio" direction="left">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-6">
            <p className="text-lg text-slate-600 leading-relaxed">
              This demo showcases <strong className="text-indigo-600">GSAP</strong> with Next.js App Router, engineered
              for SSR-safety and optimal performance. Watch as sections elegantly fade and slide into view as you scroll
              through the experience.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Interact with our call-to-action buttons to witness GSAP-powered hover animations. Explore the mobile menu
              to see smooth sliding panels powered by GSAP timelines.
            </p>
          </div>
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border border-indigo-100">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Key Features</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                SSR-safe GSAP implementation
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                Responsive design system
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                Smooth scroll animations
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <ServicesSection />

      {/* Milestone Trigger Section */}
      <Section id="milestone" title="Milestone Trigger">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <p className="text-lg text-slate-600 leading-relaxed">
            The progress bar below fills once you scroll past 50% of this section, demonstrating precise scroll-based
            animation triggers.
          </p>
          <div className="h-4 w-full bg-slate-200 rounded-full overflow-hidden shadow-inner" data-animate>
            <ProgressOnScroll />
          </div>
        </div>
      </Section>

      <Section id="contact" title="Get In Touch" direction="left">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8 md:p-12 border border-indigo-100">
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed mb-8">
              Built with ❤️ using Next.js, Tailwind CSS, and GSAP. Deploy anywhere — Vercel makes it one-click simple.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AnimatedButton label="Start Your Project" />
              <button className="px-6 py-3 rounded-xl border-2 border-indigo-200 text-indigo-600 font-semibold hover:bg-indigo-50 transition-colors duration-200">
                View Documentation
              </button>
            </div>
          </div>
        </div>
      </Section>

      <Badge>New</Badge>
      <Pill>Pro</Pill>
      <HoverUnderlineLink href="#features">Learn more</HoverUnderlineLink>
      <Marquee speed={38}>
        <Badge>GSAP</Badge><Badge>Tailwind</Badge><Badge>Next.js</Badge>
      </Marquee>
      <button onClick={() => setOpen(true)}>Menu</button>
      <SlideMenu open={open} onClose={() => setOpen(false)}>
        ...menu items...
      </SlideMenu>
      <ScrollProgressBar />
      <Section id="cards" title="Cards with Effects" >

        <GlassCard>Content</GlassCard>
        <GlassCard>Content</GlassCard>
        <GlassCard>Content</GlassCard>
        <GlassCard>Content</GlassCard>
      </Section>

      <Section id="cards2" title="More Cards with Effects" >
        <TiltCard>3D hover tilt</TiltCard>
        <TiltCard>3D hover tilt</TiltCard>
        <TiltCard>3D hover tilt</TiltCard>
        <TiltCard>3D hover tilt</TiltCard>
      </Section>

      <Section id="cards3" title="More Cards with Effects" >

        <SpotlightCard>Cursor glow</SpotlightCard>
        <SpotlightCard>Cursor glow</SpotlightCard>
        <SpotlightCard>Cursor glow</SpotlightCard>
        <SpotlightCard>Cursor glow</SpotlightCard>
      </Section>
      <Section id="forms" title="Form Elements" >
        <AnimatedButton label="Explore Now" />
        <MagneticButton className="ml-8">Hover Me</MagneticButton>
      </Section>
      <section className="mx-auto max-w-2xl py-24">
        <h2 className="mb-6 text-2xl font-semibold">Recent posts</h2>

        <StaggerChildren amount={0.12} className="space-y-3">
          <div className="rounded-lg border p-4">Post A</div>
          <div className="rounded-lg border p-4">Post B</div>
          <div className="rounded-lg border p-4">Post C</div>
        </StaggerChildren>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <Reveal>
          <h2 className="text-3xl font-bold"><span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Sections that reveal on scroll</span></h2>
          <p className="mt-3 text-slate-600">Staggered children + GSAP batch animations.</p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-4">
            <Toggle checked={enabled} onChange={setEnabled} label={enabled ? "On" : "Off"} />

            <p className="text-sm text-slate-600">
              Value: <strong>{String(enabled)}</strong>
            </p>
          </div>


          <GlassCard>
            <h3 className="text-lg font-semibold">Glass Card</h3>
            <p className="mt-1 text-sm text-slate-600">Hover lift + blur + soft shadow</p>
            <div className="mt-4"><AnimatedButton label="Try it" /></div>
          </GlassCard>
        </div>
      </section>
      <Section id="forms" title="Form Elements" >
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Name</label>
          <Input
            placeholder="Ada Lovelace"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="text-sm text-slate-500">You typed: {name || "…"}</div>
        </div>

      </Section>

      <Section id="forms2" title="Animated Text" >
        <h1 className="text-4xl sm:text-6xl font-extrabold">
          Build with <GradientText>style</GradientText>
        </h1>
      </Section>
      <Section id="forms3" title="Animated Text 2" >
        <button className="rounded-lg border px-4 py-2">
          <GradientText className="font-semibold">Get Started</GradientText>
        </button>

        <a href="#pricing" className="underline-offset-4 hover:underline">
          <GradientText>See pricing</GradientText>
        </a>
        <p className="text-lg">
          Meet the <GradientText className="from-indigo-500 via-fuchsia-500 to-rose-500">
            next-gen editor
          </GradientText>
          .
        </p>
      </Section>
    </>
  )
}

