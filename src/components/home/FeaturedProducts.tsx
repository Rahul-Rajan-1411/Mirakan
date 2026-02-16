import Link from "next/link";
import { ArrowRight, Shirt } from "lucide-react";
import { Button, Card, CardContent, Container, Badge } from "@/components/ui";
import { formatPrice } from "@/lib/utils";

// Mock featured products for when Supabase isn't connected
const mockProducts = [
  { slug: "royal-sherwani-set", name: "Royal Sherwani Set", price: 499, category: "Traditional Wear", gender: "boys", image_bg: "bg-sky-light" },
  { slug: "princess-lehenga-choli", name: "Princess Lehenga Choli", price: 599, category: "Traditional Wear", gender: "girls", image_bg: "bg-coral/20" },
  { slug: "little-krishna-costume", name: "Little Krishna Costume", price: 349, category: "Fancy Dress", gender: "boys", image_bg: "bg-yellow-light" },
  { slug: "superhero-cape-set", name: "Superhero Cape Set", price: 349, category: "Theme Costumes", gender: "unisex", image_bg: "bg-mint-light" },
  { slug: "festive-anarkali-dress", name: "Festive Anarkali Dress", price: 549, category: "Festive Wear", gender: "girls", image_bg: "bg-coral/20" },
  { slug: "diwali-sparkle-kurta", name: "Diwali Sparkle Kurta", price: 399, category: "Festive Wear", gender: "boys", image_bg: "bg-yellow-light" },
];

export function FeaturedProducts() {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-text mb-3">
            Featured Costumes
          </h2>
          <p className="text-text-light text-lg max-w-xl mx-auto">
            Our most loved outfits, handpicked for your little stars
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockProducts.map((product) => (
            <Link key={product.slug} href={`/product/${product.slug}`}>
              <Card className="group hover:shadow-md transition-shadow duration-200 h-full">
                <div className={`${product.image_bg} h-48 flex items-center justify-center`}>
                  <Shirt className="h-16 w-16 text-text-muted/50 group-hover:scale-110 transition-transform" />
                </div>
                <CardContent className="pt-4">
                  <Badge variant={product.gender === "girls" ? "coral" : product.gender === "boys" ? "sky" : "mint"} className="mb-2">
                    {product.category}
                  </Badge>
                  <h3 className="font-heading text-lg font-bold text-text mb-1 group-hover:text-sky-dark transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-text-light text-sm mb-3">
                    Starting from <span className="font-semibold text-text">{formatPrice(product.price)}</span> / 3 days
                  </p>
                  <Button size="sm" variant="primary" className="w-full">
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/browse">
            <Button variant="secondary" size="lg">
              View All Costumes
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
