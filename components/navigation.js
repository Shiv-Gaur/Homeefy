"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="font-space-grotesk font-bold text-xl text-foreground tracking-wide">Homeefy</div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-foreground hover:text-primary transition-colors font-dm-sans">
              Home
            </a>
            <a href="#portfolio" className="text-foreground hover:text-primary transition-colors font-dm-sans">
              Portfolio
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors font-dm-sans">
              About
            </a>
            <a href="#services" className="text-foreground hover:text-primary transition-colors font-dm-sans">
              Services
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors font-dm-sans">
              Contact
            </a>
          </div>

          <Button className="bg-[#C8A24D] hover:bg-[#b8943f] text-black font-dm-sans shadow-md">Request Consultation</Button>
        </div>
      </div>
    </nav>
  )
}
