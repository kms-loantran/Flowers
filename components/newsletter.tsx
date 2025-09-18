import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

export function Newsletter() {
  return (
    <section className="py-16 lg:py-24 bg-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 bg-card/80 backdrop-blur">
          <CardContent className="p-8 lg:p-12">
            <div className="max-w-2xl mx-auto text-center space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl lg:text-4xl font-bold text-balance">Stay in bloom with our newsletter</h2>
                <p className="text-lg text-muted-foreground text-pretty">
                  Get exclusive offers, seasonal tips, and be the first to know about our newest arrangements
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input type="email" placeholder="Enter your email" className="flex-1" />
                <Button size="lg" className="px-8">
                  Subscribe
                </Button>
              </div>

              <p className="text-sm text-muted-foreground">Join 5,000+ flower lovers. Unsubscribe anytime.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
