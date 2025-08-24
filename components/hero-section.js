"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 3000) // Start animation after loading screen

    return () => clearTimeout(timer)
  }, [])

  return (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background / Layered Atmosphere */}
      <div className="absolute inset-0 z-0">
  <img src="/luxury-modern-living-room-with-artistic-furniture-.png" alt="Curated interior space" className="w-full h-full object-cover scale-[1.02] brightness-[.82] md:brightness-90 contrast-110" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.55),rgba(0,0,0,0.25)_40%,rgba(0,0,0,0.4))]" />
        <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[radial-gradient(circle_at_30%_35%,rgba(255,255,255,0.12),transparent_55%)]" />
        {/* Accent gradient lines */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 top-1/4 h-[140%] w-[55%] bg-gradient-to-br from-[#C8A24D22] via-transparent to-transparent rotate-[18deg] blur-3xl" />
          <div className="absolute -right-20 -bottom-10 h-[120%] w-[50%] bg-gradient-to-tr from-[#DCC2931c] via-transparent to-transparent rotate-[-12deg] blur-2xl" />
        </div>
      </div>

      {/* Content */}
      <div
        className={`relative z-10 text-center text-white px-6 max-w-4xl mx-auto transition-all duration-1000 ${
          isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"
        }`}
      >
        <h1 className="font-space-grotesk font-bold text-5xl md:text-7xl mb-8 leading-[1.05] tracking-tight">
          <span className="block text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">Homeefy</span>
          <span className="mt-3 block text-[clamp(1rem,1.7vw,1.5rem)] font-normal tracking-[0.35em] text-[#C8A24D] uppercase">
            Interior Studio
          </span>
        </h1>

        <p className="font-dm-sans text-lg md:text-2xl mb-10 text-white/85 max-w-3xl mx-auto leading-relaxed">
          Our work. Your space elevated. Material honesty, balanced proportion and considered light shaping places you
          feel instantly at ease.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Button size="lg" className="group bg-[#C8A24D] hover:bg-[#b8943f] text-black font-dm-sans px-9 py-4 shadow-lg shadow-black/30 tracking-wide relative overflow-hidden">
            <span className="relative z-10">View Work</span>
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_30%_30%,#ffffff44,transparent_70%)]" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="group relative border border-white/40 text-white hover:text-black font-dm-sans px-9 py-4 overflow-hidden backdrop-blur-sm/40 bg-white/5 hover:bg-white focus-visible:ring-2 focus-visible:ring-[#C8A24D]/60 focus-visible:ring-offset-0 transition-colors"
          >
            {/* Animated border accent layer */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-md border border-white/30 group-hover:border-[#C8A24D] transition-colors duration-500"
            />
            {/* Gradient sweep */}
            <span
              aria-hidden
              className="absolute -inset-[120%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.25),transparent_60%)] opacity-0 group-hover:opacity-40 animate-[pulse_6s_linear_infinite]"
            />
            {/* Shine line */}
            <span
              aria-hidden
              className="absolute top-0 left-[-40%] h-full w-[45%] rotate-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-[220%] transition-[transform,opacity] duration-700 ease-out"
            />
            <span className="relative z-10 flex items-center gap-3 tracking-wide">
              <span>Start a Brief</span>
              <ArrowRight className="h-5 w-5 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
            </span>
          </Button>
        </div>
      </div>

  {/* Removed scroll indicator for cleaner aesthetic */}
    </section>
  )
}
