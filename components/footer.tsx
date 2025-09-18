import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary">Bloom & Blossom</h3>
            <p className="text-muted-foreground text-pretty">
              Creating beautiful moments with fresh flowers and heartfelt arrangements since 2010.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                <Facebook className="h-5 w-5 text-primary" />
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                <Instagram className="h-5 w-5 text-primary" />
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                <Twitter className="h-5 w-5 text-primary" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Shop</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  All Flowers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Bouquets
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Plants
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Gift Sets
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Subscriptions
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Occasions</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Weddings
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Birthdays
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Anniversaries
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Sympathy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Corporate
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact</h4>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <span>hello@bloomblossom.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary mt-1" />
                <span>
                  123 Garden Street
                  <br />
                  Flower District, NY 10001
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 Bloom & Blossom. All rights reserved. Made with ❤️ for flower lovers.</p>
        </div>
      </div>
    </footer>
  )
}
