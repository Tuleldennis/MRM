import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Star } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

      <div className="absolute top-20 left-4 sm:left-10 w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-full blur-xl float-animation"></div>
      <div
        className="absolute bottom-32 right-8 sm:right-16 w-24 h-24 sm:w-32 sm:h-32 bg-accent/10 rounded-full blur-2xl float-animation"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute top-1/2 left-1/6 sm:left-1/4 w-12 h-12 sm:w-16 sm:h-16 bg-primary/5 rounded-full blur-lg float-animation"
        style={{ animationDelay: "4s" }}
      ></div>

      <div className="absolute inset-0 bg-[url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-21%20at%2013.19.38%20%282%29-IuJgdZPVnUiyFZ2PliMGev9TUAM4Gg.jpeg')] bg-cover bg-center opacity-5"></div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-2 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-6 glow-effect">
            <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
            <span className="hidden sm:inline">Premium Quality Since 2008</span>
            <span className="sm:hidden">Premium Quality</span>
            <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 sm:mb-8 text-balance leading-tight mobile-heading">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Premium Quality
            </span>
            <span className="block text-foreground mt-1 sm:mt-2">Roofing Solutions</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 sm:mb-10 max-w-3xl mx-auto text-pretty leading-relaxed mobile-subheading">
            Transform your building with our high-quality metal and tile roofing materials. Serving Athi River and
            surrounding areas with excellence and reliability.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-12 sm:mb-16">
            <Button
              size="lg"
              className="group relative overflow-hidden bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-semibold w-full sm:w-auto touch-target"
            >
              <span className="relative z-10">View Our Products</span>
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform relative z-10" />
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Button>

            <div className="flex items-center space-x-2 sm:space-x-3 text-muted-foreground glass-effect px-4 py-2 sm:px-6 sm:py-3 rounded-full">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span className="font-medium text-sm sm:text-base">Located in Athi River</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
            <div className="group p-4 sm:p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-card/80 transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2 sm:mb-3 group-hover:scale-110 transition-transform">
                15+
              </div>
              <div className="text-muted-foreground font-medium text-sm sm:text-base">Years Experience</div>
            </div>
            <div className="group p-4 sm:p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-card/80 transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2 sm:mb-3 group-hover:scale-110 transition-transform">
                500+
              </div>
              <div className="text-muted-foreground font-medium text-sm sm:text-base">Projects Completed</div>
            </div>
            <div className="group p-4 sm:p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-card/80 transition-all duration-300 hover:scale-105 hover:shadow-xl sm:col-span-1 col-span-1">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2 sm:mb-3 group-hover:scale-110 transition-transform">
                100%
              </div>
              <div className="text-muted-foreground font-medium text-sm sm:text-base">Quality Guarantee</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background/80 to-transparent"></div>
    </section>
  )
}
