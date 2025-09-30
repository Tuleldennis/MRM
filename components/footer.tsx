import { MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-background rounded-sm"></div>
              <span className="text-xl font-bold">MRM Roofing</span>
            </div>
            <p className="text-background/80 mb-4">
              Your trusted partner for premium roofing materials in Athi River. Quality products, direct delivery,
              exceptional service.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Our Products</h3>
            <ul className="space-y-2 text-background/80">
              <li>Corrugated Metal Sheets</li>
              <li>Tile Profile Roofing</li>
              <li>Galvanized Sheets</li>
              <li>Colored Roofing Materials</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-background/80">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>0787845064</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Athi River, Kenya</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/60">
          <p>&copy; 2025 MRM Roofing. All rights reserved. Serving Athi River with quality roofing solutions.</p>
        </div>
      </div>
    </footer>
  )
}
