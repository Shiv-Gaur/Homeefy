"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    title: "Whole Residence Curation",
    description:
      "Holistic concept-to-completion design: architectural detailing, material palettes and custom furnishing direction.",
    icon: "🏠",
  },
  {
  title: "Signature Space Refinement",
  description: "Focused transformation of key rooms—layered texture, lighting mood mapping and spatial flow enhancement.",
    icon: "✨",
  },
  {
  title: "Chromatic Palette Strategy",
  description: "Curated tonal harmony rooted in natural light analysis and material interplay for timeless sophistication.",
    icon: "🎨",
  },
  {
  title: "Custom Furnishing Direction",
  description: "Sourcing and commissioning statement pieces that anchor narrative and proportion.",
    icon: "🪑",
  },
  {
  title: "Layered Lighting Composition",
  description: "Ambient, task and accent lighting ecosystems sculpting depth, warmth and visual hierarchy.",
    icon: "💡",
  },
  {
  title: "Art & Object Curation",
  description: "Placement, commissioning and integration of art, artifacts and objet d’art for cultured resonance.",
    icon: "🖼️",
  },
]

export default function ServicesSection() {
  const [visibleCards, setVisibleCards] = useState([])
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".service-card")
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add("animate-fade-in-up")
              }, index * 100)
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk font-bold text-4xl md:text-5xl text-foreground mb-4">
            Distinctive Services
            <span className="block text-lg font-normal mt-2 tracking-wide text-[#C8A24D]">Curated for Elevated Living</span>
          </h2>
          <p className="font-dm-sans text-xl text-muted-foreground max-w-2xl mx-auto">
            An integrated suite of interior capabilities delivering functional calm and refined materiality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="service-card opacity-0 group hover:shadow-lg transition-all duration-300 border-0 bg-background"
            >
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="font-space-grotesk font-semibold text-xl text-foreground mb-4">{service.title}</h3>
                <p className="font-dm-sans text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
