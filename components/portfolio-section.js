"use client"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"

const portfolioItems = [
  {
    id: 1,
    title: "Modern Minimalist Living",
    category: "Living Room",
    image: "/modern-minimalist-living-room-with-clean-lines-and.png",
  },
  {
    id: 2,
  title: "Master Suite Retreat",
    category: "Bedroom",
  image: "/luxury-master-bedroom-with-elegant-furniture-and-w.png", // asset filename retained
  },
  {
    id: 3,
    title: "Contemporary Kitchen",
    category: "Kitchen",
    image: "/contemporary-kitchen.png",
  },
  {
    id: 4,
    title: "Artistic Home Office",
    category: "Office",
    image: "/artistic-home-office-with-creative-workspace-and-n.png",
  },
  {
    id: 5,
    title: "Elegant Dining Space",
    category: "Dining Room",
    image: "/elegant-dining-room-with-artistic-chandelier-and-s.png",
  },
  {
    id: 6,
    title: "Spa-Like Bathroom",
    category: "Bathroom",
    image: "/spa-like-bathroom-with-natural-materials-and-zen-a.png",
  },
]

export default function PortfolioSection() {
  const [visibleItems, setVisibleItems] = useState([])
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll(".portfolio-item")
            items.forEach((item, index) => {
              setTimeout(() => {
                item.classList.add("animate-scale-in")
              }, index * 150)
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
    <section id="portfolio" ref={sectionRef} className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk font-bold text-4xl md:text-5xl text-foreground mb-4">
            Crafted Environments
            <span className="block text-lg font-normal mt-2 tracking-wide text-[#C8A24D]">Select Commissions</span>
          </h2>
          <p className="font-dm-sans text-xl text-muted-foreground max-w-2xl mx-auto">
            A curated glimpse into residences transformed through material sophistication, balanced proportion and curated luminosity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <Card
              key={item.id}
              className="portfolio-item opacity-0 group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm font-dm-sans text-[#C8A24D] mb-1">{item.category}</p>
                    <h3 className="font-space-grotesk font-semibold text-lg">{item.title}</h3>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
