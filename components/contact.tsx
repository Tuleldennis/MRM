import { Card, CardContent } from "@/components/ui/card"
import { Phone, MapPin, Clock, Mail, Star } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-secondary/10 to-primary/5 relative overflow-hidden">
      <div className="absolute top-20 left-20 w-28 h-28 bg-primary/10 rounded-full blur-2xl float-animation"></div>
      <div
        className="absolute bottom-32 right-24 w-36 h-36 bg-accent/10 rounded-full blur-3xl float-animation"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            📞 Contact Us
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Get In
            </span>
            <span className="block text-foreground">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Ready to start your roofing project? Contact us today for personalized consultation and direct delivery of
            premium roofing materials to your location.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card className="group text-center hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardContent className="p-8 relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-foreground mb-3 text-lg group-hover:text-primary transition-colors">
                Phone
              </h3>
              <p className="text-muted-foreground font-medium text-lg">0787845064</p>
            </CardContent>
          </Card>

          <Card className="group text-center hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardContent className="p-8 relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-foreground mb-3 text-lg group-hover:text-primary transition-colors">
                Location
              </h3>
              <p className="text-muted-foreground font-medium">Athi River, Kenya</p>
            </CardContent>
          </Card>

          <Card className="group text-center hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardContent className="p-8 relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-foreground mb-3 text-lg group-hover:text-primary transition-colors">
                Hours
              </h3>
              <p className="text-muted-foreground font-medium">Mon - Sat: 8AM - 6PM</p>
            </CardContent>
          </Card>

          <Card className="group text-center hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardContent className="p-8 relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-foreground mb-3 text-lg group-hover:text-primary transition-colors">
                Service
              </h3>
              <p className="text-muted-foreground font-medium">Direct Delivery</p>
            </CardContent>
          </Card>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl blur-xl"></div>
          <div className="relative bg-card/90 backdrop-blur-sm rounded-3xl p-12 text-center border border-border/50">
            <div className="flex justify-center mb-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
                ))}
              </div>
            </div>

            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Ready to Transform Your Roof?
            </h3>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty leading-relaxed">
              Call us today to discuss your roofing needs and arrange for direct delivery of premium quality materials
              to your location in Athi River and surrounding areas.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="tel:0787845064"
                className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl hover:shadow-2xl transition-all duration-300 hover:scale-105 font-semibold text-lg overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  <Phone className="w-5 h-5 mr-3" />
                  Call 0787845064
                </span>
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </a>

              <div className="flex items-center text-muted-foreground glass-effect px-6 py-4 rounded-2xl font-medium">
                <MapPin className="w-5 h-5 mr-2 text-primary" />
                Serving Athi River & Surrounding Areas
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
