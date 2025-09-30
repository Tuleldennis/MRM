import { Card, CardContent } from "@/components/ui/card"
import { Truck, Shield, Users, Clock } from "lucide-react"

const services = [
  {
    icon: Truck,
    title: "Direct Delivery",
    description: "We deliver all roofing materials directly to your location in Athi River and surrounding areas.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "All our products come with quality guarantees and are sourced from trusted manufacturers like MRM.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Users,
    title: "Expert Consultation",
    description: "Our experienced team provides professional advice to help you choose the right roofing solution.",
    color: "from-purple-500 to-violet-500",
  },
  {
    icon: Clock,
    title: "Timely Service",
    description: "Fast and reliable service with flexible delivery schedules to meet your project timelines.",
    color: "from-orange-500 to-red-500",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-secondary/20 to-background relative overflow-hidden">
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl float-animation"></div>
      <div
        className="absolute bottom-20 right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl float-animation"
        style={{ animationDelay: "3s" }}
      ></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            🚀 Our Services
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Why Choose
            </span>
            <span className="block text-foreground">Our Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            We provide comprehensive roofing solutions with personalized service and direct delivery to ensure your
            project's success from start to finish.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group text-center hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50 relative overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              ></div>

              <CardContent className="p-8 relative z-10">
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed">{service.description}</p>
              </CardContent>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 shimmer"></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
