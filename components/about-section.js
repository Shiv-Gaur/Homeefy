"use client"

import { useEffect, useRef, useState } from "react"

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-background relative overflow-hidden">
      {/* Parallax Background Element */}
      <div className="absolute inset-0 opacity-5">
        <div className="parallax absolute top-20 right-20 w-96 h-96 border border-primary rounded-full"></div>
        <div className="parallax absolute bottom-20 left-20 w-64 h-64 border border-secondary rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div
            className={`transition-all duration-1000 ${isVisible ? "animate-slide-in-left opacity-100" : "opacity-0"}`}
          >
            <h2 className="font-space-grotesk font-bold text-4xl md:text-5xl text-foreground mb-6">
              The Homeefy
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-[#C8A24D] via-[#DCC293] to-[#F5E7D0]">Philosophy</span>
            </h2>

            <p className="font-dm-sans text-lg text-muted-foreground mb-6 leading-relaxed">
              At Homeefy, every residence is a narrative of heritage, texture, light and proportion. We layer
              contemporary calm with artisanal craftsmanship to achieve enduring elegance.
            </p>

            <p className="font-dm-sans text-lg text-muted-foreground mb-8 leading-relaxed">
              Our team curates considered finishes, custom furnishings and tailored spatial experiences that reflect
              our clients' lifestyles while elevating daily rituals into refined moments.
            </p>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-space-grotesk font-semibold text-2xl text-[#C8A24D] mb-2">150+</h3>
                <p className="font-dm-sans text-muted-foreground">Projects Completed</p>
              </div>
              <div>
                <h3 className="font-space-grotesk font-semibold text-2xl text-[#C8A24D] mb-2">10+</h3>
                <p className="font-dm-sans text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"
            }`}
          >
            <div className="relative">
              <img
                src="/interior-designer-working-on-artistic-home-design-.png"
                alt="Interior Design Process"
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary rounded-lg flex items-center justify-center shadow-lg">
                <div className="text-center text-secondary-foreground">
                  <div className="font-space-grotesk font-bold text-xl">Award</div>
                  <div className="font-dm-sans text-sm">Winning</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
