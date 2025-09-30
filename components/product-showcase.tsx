import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const products = [
  {
    title: "Corrugated Metal Sheets",
    description:
      "Durable and weather-resistant corrugated metal roofing in various colors including red, green, and blue.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-21%20at%2013.19.38%20%282%29-IuJgdZPVnUiyFZ2PliMGev9TUAM4Gg.jpeg",
    features: ["Weather Resistant", "Multiple Colors", "Long Lasting"],
    popular: true,
  },
  {
    title: "Blue Corrugated Sheets",
    description: "High-quality blue corrugated metal sheets perfect for residential and commercial applications.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-21%20at%2013.19.41-uoxYZ9bS4jgePR55Cuvwqg54i30D8x.jpeg",
    features: ["Vibrant Color", "UV Protected", "Easy Installation"],
  },
  {
    title: "Tile Profile Roofing",
    description: "Premium tile-style roofing sheets that combine the look of traditional tiles with modern durability.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-21%20at%2013.19.37%20%281%29-xdKvDB2pFIkybQTpf5JOZgh92WggbK.jpeg",
    features: ["Tile Appearance", "Lightweight", "Cost Effective"],
    popular: true,
  },
  {
    title: "Galvanized Sheets",
    description: "Heavy-duty galvanized corrugated sheets for industrial and commercial roofing applications.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-21%20at%2013.19.45-rFFwwDf9YazZu7Yt4QFAZBQkqfiqmb.jpeg",
    features: ["Corrosion Resistant", "Industrial Grade", "Bulk Available"],
  },
  {
    title: "Colored Tile Sheets",
    description: "Beautiful colored tile-profile sheets available in brown, red, and other attractive finishes.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-21%20at%2013.19.38%20%281%29-gYKhANK2DdTcMy9AwMZvbOgmpZupvS.jpeg",
    features: ["Premium Finish", "Color Variety", "Professional Look"],
  },
  {
    title: "Flat Metal Sheets",
    description: "Versatile flat corrugated sheets suitable for various roofing and construction applications.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-21%20at%2013.19.43-ieCQmwz5xENPvctOlum9gBBqOPwre0.jpeg",
    features: ["Versatile Use", "Easy Handling", "Custom Lengths"],
  },
]

export function ProductShowcase() {
  return (
    <section id="products" className="py-16 sm:py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-2 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6">
            ✨ Premium Collection
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 text-balance mobile-heading">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Our Premium
            </span>
            <span className="block text-foreground">Products</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed mobile-subheading">
            Discover our comprehensive range of high-quality roofing materials, each designed to provide exceptional
            durability and aesthetic appeal for your construction needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] bg-card/80 backdrop-blur-sm border-border/50"
            >
              {product.popular && (
                <Badge className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 bg-accent text-accent-foreground font-semibold text-xs sm:text-sm">
                  Popular
                </Badge>
              )}

              <div className="aspect-[4/3] sm:aspect-[4/3] overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <CardContent className="p-4 sm:p-6 lg:p-8">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground mb-2 sm:mb-3 group-hover:text-primary transition-colors">
                  {product.title}
                </h3>
                <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed">
                  {product.description}
                </p>

                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {product.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="px-2 py-1 sm:px-3 sm:py-1.5 bg-secondary/80 text-secondary-foreground text-xs sm:text-sm rounded-full font-medium hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>

              <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-r from-primary/5 via-transparent to-accent/5"></div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
