import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Container, Badge } from "@/components/ui";
import { ImageGallery, AddToCartButton, DeliveryOptions } from "@/components/product";

// Mock products data
const products = [
  { id: "1", slug: "royal-sherwani-set", name: "Royal Sherwani Set", description: "Elegant embroidered sherwani with churidar pants. Perfect for weddings and festive celebrations. Includes matching dupatta. Made from premium fabric with intricate gold thread work, this sherwani will make your little prince the star of any celebration.", category: "Traditional Wear", gender: "boys", age_group: "kids", rental_price_3day: 499, rental_price_7day: 799, rental_price_14day: 1199, deposit: 1000, sizes: ["S","M","L","XL"], images: [] },
  { id: "2", slug: "princess-lehenga-choli", name: "Princess Lehenga Choli", description: "Gorgeous pink and gold lehenga choli with intricate mirror work. Makes every little girl feel like royalty. Features a twirl-worthy flared lehenga with delicate embroidery and a comfortable choli top.", category: "Traditional Wear", gender: "girls", age_group: "kids", rental_price_3day: 599, rental_price_7day: 899, rental_price_14day: 1299, deposit: 1000, sizes: ["S","M","L","XL"], images: [] },
  { id: "3", slug: "silk-pavadai-sattai", name: "Silk Pavadai Sattai", description: "Traditional South Indian silk pavadai sattai in vibrant colors. Ideal for temple visits and poojas. Handwoven with authentic Kanchipuram silk patterns.", category: "Traditional Wear", gender: "girls", age_group: "toddler", rental_price_3day: 399, rental_price_7day: 649, rental_price_14day: 999, deposit: 800, sizes: ["XS","S","M"], images: [] },
  { id: "4", slug: "little-krishna-costume", name: "Little Krishna Costume", description: "Complete Lord Krishna costume with peacock feather crown, flute, and dhoti. Perfect for Janmashtami celebrations. Includes all accessories for the complete look.", category: "Fancy Dress", gender: "boys", age_group: "toddler", rental_price_3day: 349, rental_price_7day: 549, rental_price_14day: 849, deposit: 500, sizes: ["XS","S","M"], images: [] },
  { id: "5", slug: "rani-laxmibai-warrior", name: "Rani Laxmibai Warrior", description: "Brave Rani Laxmibai costume with sword prop and traditional warrior outfit. Great for Republic Day events and fancy dress competitions.", category: "Fancy Dress", gender: "girls", age_group: "kids", rental_price_3day: 449, rental_price_7day: 699, rental_price_14day: 1099, deposit: 800, sizes: ["S","M","L"], images: [] },
  { id: "6", slug: "mahatma-gandhi-set", name: "Mahatma Gandhi Set", description: "Simple yet iconic Gandhi costume with dhoti, round glasses, walking stick, and cap. Perfect for school events and Independence Day celebrations.", category: "Fancy Dress", gender: "unisex", age_group: "kids", rental_price_3day: 299, rental_price_7day: 499, rental_price_14day: 799, deposit: 500, sizes: ["S","M","L","XL"], images: [] },
  { id: "7", slug: "diwali-sparkle-kurta", name: "Diwali Sparkle Kurta", description: "Shimmery gold kurta pajama with sequin work. Light up the Diwali celebrations! Features comfortable stretch fabric with eye-catching sequin detailing.", category: "Festive Wear", gender: "boys", age_group: "kids", rental_price_3day: 399, rental_price_7day: 649, rental_price_14day: 999, deposit: 800, sizes: ["S","M","L","XL"], images: [] },
  { id: "8", slug: "festive-anarkali-dress", name: "Festive Anarkali Dress", description: "Floor-length anarkali suit with zari embroidery. Elegant and comfortable for long celebration days. Features a flowing silhouette with intricate border work.", category: "Festive Wear", gender: "girls", age_group: "pre_teen", rental_price_3day: 549, rental_price_7day: 849, rental_price_14day: 1299, deposit: 1000, sizes: ["M","L","XL","XXL"], images: [] },
  { id: "9", slug: "christmas-elf-outfit", name: "Christmas Elf Outfit", description: "Adorable green and red elf costume with hat and pointy shoes. Spread the holiday cheer! Made from soft, comfortable fabric with festive details.", category: "Festive Wear", gender: "unisex", age_group: "toddler", rental_price_3day: 299, rental_price_7day: 449, rental_price_14day: 699, deposit: 500, sizes: ["XS","S","M"], images: [] },
  { id: "10", slug: "superhero-cape-set", name: "Superhero Cape Set", description: "Red and blue superhero costume with flowing cape and eye mask. Let your little hero save the day! Durable fabric that withstands even the most active adventures.", category: "Theme Costumes", gender: "unisex", age_group: "kids", rental_price_3day: 349, rental_price_7day: 549, rental_price_14day: 849, deposit: 500, sizes: ["S","M","L","XL"], images: [] },
  { id: "11", slug: "fairy-princess-gown", name: "Fairy Princess Gown", description: "Sparkling lavender fairy princess gown with wings and tiara. Every little girl's dream outfit. Features glitter tulle overlay and comfortable satin lining.", category: "Theme Costumes", gender: "girls", age_group: "kids", rental_price_3day: 449, rental_price_7day: 699, rental_price_14day: 1099, deposit: 800, sizes: ["S","M","L"], images: [] },
  { id: "12", slug: "space-astronaut-suit", name: "Space Astronaut Suit", description: "Realistic astronaut jumpsuit with helmet prop. Launch into imagination! Features NASA-style patches and comfortable zipper closure.", category: "Theme Costumes", gender: "unisex", age_group: "pre_teen", rental_price_3day: 499, rental_price_7day: 799, rental_price_14day: 1199, deposit: 1000, sizes: ["M","L","XL"], images: [] },
  { id: "13", slug: "bharatanatyam-classic", name: "Bharatanatyam Classic", description: "Complete Bharatanatyam dance costume with fan pleats, jewelry set, and hair accessories. Stage-ready! Includes all traditional ornaments for an authentic look.", category: "Dance Costumes", gender: "girls", age_group: "kids", rental_price_3day: 599, rental_price_7day: 899, rental_price_14day: 1399, deposit: 1500, sizes: ["S","M","L","XL"], images: [] },
  { id: "14", slug: "rajasthani-folk-dance", name: "Rajasthani Folk Dance", description: "Colorful Rajasthani folk dance costume with ghagra choli and mirror work odhni. Vibrant and authentic for stage performances.", category: "Dance Costumes", gender: "girls", age_group: "kids", rental_price_3day: 449, rental_price_7day: 699, rental_price_14day: 1099, deposit: 800, sizes: ["S","M","L"], images: [] },
  { id: "15", slug: "bhangra-dance-outfit", name: "Bhangra Dance Outfit", description: "Vibrant Punjabi bhangra costume with turban, kurta, and chaadra. Ready for dhol beats! Includes all accessories for an energetic performance.", category: "Dance Costumes", gender: "boys", age_group: "kids", rental_price_3day: 399, rental_price_7day: 649, rental_price_14day: 999, deposit: 800, sizes: ["S","M","L","XL"], images: [] },
];

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="py-6 md:py-10">
      <Container>
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-sm text-text-light mb-6">
          <Link href="/" className="hover:text-text transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/browse" className="hover:text-text transition-colors">Browse</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-text font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Image */}
          <ImageGallery productName={product.name} gender={product.gender} />

          {/* Right: Details */}
          <div className="space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant={product.gender === "girls" ? "coral" : product.gender === "boys" ? "sky" : "mint"}>
                  {product.category}
                </Badge>
                <Badge variant="default">
                  {product.gender === "boys" ? "Boys" : product.gender === "girls" ? "Girls" : "Unisex"}
                </Badge>
                <Badge variant="default">
                  {product.age_group === "toddler" ? "1-3 yrs" : product.age_group === "kids" ? "4-8 yrs" : "9-12 yrs"}
                </Badge>
              </div>
              <h1 className="font-heading text-2xl md:text-3xl font-bold text-text mb-3">
                {product.name}
              </h1>
              <p className="text-text-light leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="border-t border-gray pt-5">
              <AddToCartButton
                productId={product.id}
                productName={product.name}
                productSlug={product.slug}
                productImage={product.images[0] || "/images/products/placeholder.jpg"}
                sizes={product.sizes}
                prices={{
                  days3: product.rental_price_3day,
                  days7: product.rental_price_7day,
                  days14: product.rental_price_14day,
                }}
                deposit={product.deposit}
              />
            </div>

            <div className="border-t border-gray pt-5">
              <DeliveryOptions />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
