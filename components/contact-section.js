"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="grid grid-cols-12 gap-4 h-full">
            {Array.from({ length: 144 }).map((_, i) => (
              <div key={i} className="border border-primary/20"></div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk font-bold text-4xl md:text-5xl text-foreground mb-4">
            Initiate Your Brief
            <span className="block text-lg font-normal mt-2 tracking-wide text-[#C8A24D]">Partner With Homeefy</span>
          </h2>
          <p className="font-dm-sans text-xl text-muted-foreground max-w-2xl mx-auto">
            Share your aspirations—our team will translate vision into a refined spatial narrative rooted in craftsmanship and restraint.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-dm-sans font-medium text-foreground mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-dm-sans"
                    required
                  />
                </div>

                <div>
                  <label className="block font-dm-sans font-medium text-foreground mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-dm-sans"
                    required
                  />
                </div>

                <div>
                  <label className="block font-dm-sans font-medium text-foreground mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-dm-sans"
                  />
                </div>

                <div>
                  <label className="block font-dm-sans font-medium text-foreground mb-2">Project Details</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-dm-sans resize-none"
                    placeholder="Tell us about your project, style preferences, and timeline..."
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#C8A24D] hover:bg-[#b8943f] text-black font-dm-sans py-3 shadow-md"
                >
                  Submit Enquiry
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <div>
              <h3 className="font-space-grotesk font-semibold text-2xl text-foreground mb-6">Get In Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#C8A24D]/10 rounded-lg flex items-center justify-center">
                    <span className="text-[#C8A24D] text-xl">📍</span>
                  </div>
                  <div>
                    <p className="font-dm-sans font-medium text-foreground">Visit Our Studio</p>
                    <p className="font-dm-sans text-muted-foreground">Noida, Uttar Pradesh, India</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#C8A24D]/10 rounded-lg flex items-center justify-center">
                    <span className="text-[#C8A24D] text-xl">📞</span>
                  </div>
                  <div>
                    <p className="font-dm-sans font-medium text-foreground">Call Us</p>
                    <p className="font-dm-sans text-muted-foreground">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#C8A24D]/10 rounded-lg flex items-center justify-center">
                    <span className="text-[#C8A24D] text-xl">✉️</span>
                  </div>
                  <div>
                    <p className="font-dm-sans font-medium text-foreground">Email Us</p>
                    <p className="font-dm-sans text-muted-foreground">hello@homeefy.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-space-grotesk font-semibold text-xl text-foreground mb-4">Follow Our Work</h3>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm" className="font-dm-sans bg-transparent hover:bg-[#C8A24D]/10">
                  Instagram
                </Button>
                <Button variant="outline" size="sm" className="font-dm-sans bg-transparent hover:bg-[#C8A24D]/10">
                  Pinterest
                </Button>
                <Button variant="outline" size="sm" className="font-dm-sans bg-transparent hover:bg-[#C8A24D]/10">
                  LinkedIn
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
