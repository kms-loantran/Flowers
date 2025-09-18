import { Card, CardContent } from "@/components/ui/card"
import { Truck, Shield, Clock, Award } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Same-day delivery on orders over $75 within the city",
  },
  {
    icon: Shield,
    title: "Fresh Guarantee",
    description: "7-day freshness guarantee or your money back",
  },
  {
    icon: Clock,
    title: "Always On Time",
    description: "Punctual delivery for your special moments",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "Sourced from the finest flower farms worldwide",
  },
]

export function About() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">Crafting moments of beauty since 2010</h2>
              <p className="text-lg text-muted-foreground text-pretty">
                At Bloom & Blossom, we believe every flower tells a story. Our passionate florists work with the finest
                blooms to create arrangements that capture emotions and celebrate life's precious moments.
              </p>
              <p className="text-muted-foreground text-pretty">
                From our family to yours, we're committed to delivering not just flowers, but joy, love, and
                unforgettable memories that last long after the petals have fallen.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="border-0 bg-muted/30">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <feature.icon className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-accent/20">
              <img src="/florist-arranging-flowers-workshop-behind-scenes-p.jpg" alt="Our florist at work" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -top-6 -right-6 bg-card border border-border rounded-xl p-6 shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">15k+</div>
                <div className="text-sm text-muted-foreground">Happy customers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
