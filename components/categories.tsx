import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    name: "Wedding Bouquets",
    image: "/elegant-white-wedding-bouquet-roses-peonies.jpg",
    description: "Elegant arrangements for your special day",
  },
  {
    name: "Birthday Flowers",
    image: "/colorful-birthday-flower-arrangement-bright-cheerf.jpg",
    description: "Bright and cheerful birthday surprises",
  },
  {
    name: "Sympathy Flowers",
    image: "/peaceful-white-lily-sympathy-arrangement-elegant.jpg",
    description: "Thoughtful tributes and condolences",
  },
  {
    name: "Anniversary Gifts",
    image: "/romantic-red-roses-anniversary-bouquet-luxury.jpg",
    description: "Romantic gestures for lasting love",
  },
]

export function Categories() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">Perfect flowers for every occasion</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            From intimate celebrations to grand gestures, find the perfect arrangement to express your feelings
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-0 bg-card/50"
            >
              <CardContent className="p-0">
                <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
                  <p className="text-muted-foreground text-sm">{category.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
