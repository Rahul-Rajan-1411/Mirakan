import { Suspense } from "react";
import { Metadata } from "next";
import { Container } from "@/components/ui";
import { FilterSidebar, FilterDrawer, SortDropdown, ProductGrid, Pagination } from "@/components/browse";

export const metadata: Metadata = {
  title: "Browse Costumes",
  description: "Browse our collection of kids costumes and clothing rentals. Filter by category, age, and gender.",
};

// Mock products for when Supabase isn't connected
const allProducts = [
  { slug: "royal-sherwani-set", name: "Royal Sherwani Set", category: "Traditional Wear", categorySlug: "traditional-wear", gender: "boys", age_group: "kids" as const, rental_price_3day: 499, sizes: ["S","M","L","XL"] },
  { slug: "princess-lehenga-choli", name: "Princess Lehenga Choli", category: "Traditional Wear", categorySlug: "traditional-wear", gender: "girls", age_group: "kids" as const, rental_price_3day: 599, sizes: ["S","M","L","XL"] },
  { slug: "silk-pavadai-sattai", name: "Silk Pavadai Sattai", category: "Traditional Wear", categorySlug: "traditional-wear", gender: "girls", age_group: "toddler" as const, rental_price_3day: 399, sizes: ["XS","S","M"] },
  { slug: "little-krishna-costume", name: "Little Krishna Costume", category: "Fancy Dress", categorySlug: "fancy-dress", gender: "boys", age_group: "toddler" as const, rental_price_3day: 349, sizes: ["XS","S","M"] },
  { slug: "rani-laxmibai-warrior", name: "Rani Laxmibai Warrior", category: "Fancy Dress", categorySlug: "fancy-dress", gender: "girls", age_group: "kids" as const, rental_price_3day: 449, sizes: ["S","M","L"] },
  { slug: "mahatma-gandhi-set", name: "Mahatma Gandhi Set", category: "Fancy Dress", categorySlug: "fancy-dress", gender: "unisex", age_group: "kids" as const, rental_price_3day: 299, sizes: ["S","M","L","XL"] },
  { slug: "diwali-sparkle-kurta", name: "Diwali Sparkle Kurta", category: "Festive Wear", categorySlug: "festive-wear", gender: "boys", age_group: "kids" as const, rental_price_3day: 399, sizes: ["S","M","L","XL"] },
  { slug: "festive-anarkali-dress", name: "Festive Anarkali Dress", category: "Festive Wear", categorySlug: "festive-wear", gender: "girls", age_group: "pre_teen" as const, rental_price_3day: 549, sizes: ["M","L","XL","XXL"] },
  { slug: "christmas-elf-outfit", name: "Christmas Elf Outfit", category: "Festive Wear", categorySlug: "festive-wear", gender: "unisex", age_group: "toddler" as const, rental_price_3day: 299, sizes: ["XS","S","M"] },
  { slug: "superhero-cape-set", name: "Superhero Cape Set", category: "Theme Costumes", categorySlug: "theme-costumes", gender: "unisex", age_group: "kids" as const, rental_price_3day: 349, sizes: ["S","M","L","XL"] },
  { slug: "fairy-princess-gown", name: "Fairy Princess Gown", category: "Theme Costumes", categorySlug: "theme-costumes", gender: "girls", age_group: "kids" as const, rental_price_3day: 449, sizes: ["S","M","L"] },
  { slug: "space-astronaut-suit", name: "Space Astronaut Suit", category: "Theme Costumes", categorySlug: "theme-costumes", gender: "unisex", age_group: "pre_teen" as const, rental_price_3day: 499, sizes: ["M","L","XL"] },
  { slug: "bharatanatyam-classic", name: "Bharatanatyam Classic", category: "Dance Costumes", categorySlug: "dance-costumes", gender: "girls", age_group: "kids" as const, rental_price_3day: 599, sizes: ["S","M","L","XL"] },
  { slug: "rajasthani-folk-dance", name: "Rajasthani Folk Dance", category: "Dance Costumes", categorySlug: "dance-costumes", gender: "girls", age_group: "kids" as const, rental_price_3day: 449, sizes: ["S","M","L"] },
  { slug: "bhangra-dance-outfit", name: "Bhangra Dance Outfit", category: "Dance Costumes", categorySlug: "dance-costumes", gender: "boys", age_group: "kids" as const, rental_price_3day: 399, sizes: ["S","M","L","XL"] },
];

const ITEMS_PER_PAGE = 9;

interface BrowsePageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function BrowsePage({ searchParams }: BrowsePageProps) {
  const params = await searchParams;
  const categories = (typeof params.category === "string" ? params.category.split(",") : []).filter(Boolean);
  const genders = (typeof params.gender === "string" ? params.gender.split(",") : []).filter(Boolean);
  const ageGroups = (typeof params.age === "string" ? params.age.split(",") : []).filter(Boolean);
  const sort = typeof params.sort === "string" ? params.sort : "newest";
  const page = typeof params.page === "string" ? parseInt(params.page) || 1 : 1;

  // Filter
  const filtered = allProducts.filter((p) => {
    if (categories.length > 0 && !categories.includes(p.categorySlug)) return false;
    if (genders.length > 0 && !genders.includes(p.gender)) return false;
    if (ageGroups.length > 0 && !ageGroups.includes(p.age_group)) return false;
    return true;
  });

  // Sort
  if (sort === "price_low") filtered.sort((a, b) => a.rental_price_3day - b.rental_price_3day);
  else if (sort === "price_high") filtered.sort((a, b) => b.rental_price_3day - a.rental_price_3day);
  else if (sort === "name_asc") filtered.sort((a, b) => a.name.localeCompare(b.name));

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedProducts = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <div className="py-8 md:py-12">
      <Container>
        <div className="mb-8">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-text mb-2">
            Browse Costumes
          </h1>
          <p className="text-text-light">
            Find the perfect outfit for your little one
          </p>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-20 rounded-2xl bg-white border border-gray p-5">
              <Suspense fallback={null}>
                <FilterSidebar />
              </Suspense>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6 gap-4">
              <div className="flex items-center gap-3">
                <Suspense fallback={null}>
                  <FilterDrawer />
                </Suspense>
                <p className="text-sm text-text-light">
                  {filtered.length} costume{filtered.length !== 1 ? "s" : ""} found
                </p>
              </div>
              <Suspense fallback={null}>
                <SortDropdown />
              </Suspense>
            </div>

            <ProductGrid products={paginatedProducts} />

            <Suspense fallback={null}>
              <Pagination currentPage={page} totalPages={totalPages} />
            </Suspense>
          </div>
        </div>
      </Container>
    </div>
  );
}
