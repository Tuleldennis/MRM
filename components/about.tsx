import { Badge } from "@/components/ui/badge"
import { Star, Award, Users, Clock } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-secondary/10 relative overflow-hidden">
      <div className="absolute top-32 right-20 w-24 h-24 bg-primary/5 rounded-full blur-2xl float-animation"></div>
      <div
        className="absolute bottom-40 left-16 w-36 h-36 bg-accent/5 rounded-full blur-3xl float-animation"
        style={{ animationDelay: "2s" }}
      ></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Award className="w-4 h-4" />
              Trusted Since 2008
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Excellence in
              </span>
              <span className="block text-foreground">Roofing Materials</span>
            </h2>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Based in Athi River, we are your trusted partner for premium roofing solutions. We specialize in providing
              high-quality metal and tile roofing materials that combine durability, aesthetics, and value.
            </p>

            <p className="text-muted-foreground mb-10 text-lg leading-relaxed">
              Our partnership with leading manufacturers like Mabati Rolling Mills (MRM) ensures that every product we
              deliver meets the highest standards of quality and performance. We understand that your roof is a critical
              investment, and we're committed to helping you make the right choice.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="group p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-card/80 transition-all duration-300 hover:scale-105">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-6 h-6 text-primary" />
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    15+
                  </h3>
                </div>
                <p className="text-muted-foreground font-medium">Years in Business</p>
              </div>
              <div className="group p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-card/80 transition-all duration-300 hover:scale-105">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-6 h-6 text-primary" />
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    500+
                  </h3>
                </div>
                <p className="text-muted-foreground font-medium">Satisfied Customers</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="group relative overflow-hidden rounded-2xl">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-21%20at%2013.19.40-6i7YyD1kHQNz8sfNF6EOuUtZvz9WJD.jpeg"
                  alt="Blue roofing sheets"
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Badge className="absolute top-4 left-4 bg-blue-500 text-white">Premium Blue</Badge>
              </div>
              <div className="group relative overflow-hidden rounded-2xl">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-21%20at%2013.19.39%20%281%29-Xuh1vNVrtx25PjgE7ERctmGZSbCFca.jpeg"
                  alt="Installed roofing"
                  className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Badge className="absolute top-4 left-4 bg-green-500 text-white">Installed</Badge>
              </div>
            </div>
            <div className="space-y-6 pt-12">
              <div className="group relative overflow-hidden rounded-2xl bg-white p-6">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-21%20at%2013.19.37-Ybg9jPtX9rCsmPNEVba0f9fcujGW32.jpeg"
                  alt="MRM Logo"
                  className="w-full h-32 object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-2xl">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-21%20at%2013.19.39-BkQKyPYwbvPZMgY4OuP2W8mFMFSC2M.jpeg"
                  alt="Red roofing sheets"
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Badge className="absolute top-4 left-4 bg-red-500 text-white">Classic Red</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
