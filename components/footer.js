export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-space-grotesk font-bold text-2xl mb-4">Homeefy</h3>
            <p className="font-dm-sans text-background/80 mb-6 max-w-md">
              Crafting interiors defined by quiet calm, refined material narratives and purposeful spatial
              composition.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-[#C8A24D] rounded-lg flex items-center justify-center">
                <span className="text-black text-sm">IG</span>
              </div>
              <div className="w-10 h-10 bg-[#C8A24D] rounded-lg flex items-center justify-center">
                <span className="text-black text-sm">FB</span>
              </div>
              <div className="w-10 h-10 bg-[#C8A24D] rounded-lg flex items-center justify-center">
                <span className="text-black text-sm">LI</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-space-grotesk font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2 font-dm-sans text-background/80">
              <li>
                <a href="#" className="hover:text-[#C8A24D] transition-colors">
                  Full Home Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#C8A24D] transition-colors">
                  Room Makeovers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#C8A24D] transition-colors">
                  Color Consultation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#C8A24D] transition-colors">
                  Furniture Selection
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-space-grotesk font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 font-dm-sans text-background/80">
              <li>Noida, Uttar Pradesh</li>
              <li>India</li>
              <li>+91 98765 43210</li>
              <li>hello@homeefy.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 text-center">
          <p className="font-dm-sans text-background/60">© 2025 Homeefy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
