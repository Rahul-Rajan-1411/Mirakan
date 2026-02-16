import Link from "next/link";
import { Shirt, ArrowRight } from "lucide-react";
import { Card, CardContent, Badge } from "@/components/ui";
import { formatPrice } from "@/lib/utils";

interface ProductGridItem {
  slug: string;
  name: string;
  category: string;
  gender: string;
  age_group: string;
  rental_price_3day: number;
  sizes: string[];
}

export function ProductGrid({ products }: { products: ProductGridItem[] }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <Shirt className="h-16 w-16 text-text-muted mx-auto mb-4" />
        <h3 className="font-heading text-xl font-bold text-text mb-2">No costumes found</h3>
        <p className="text-text-light">Try adjusting your filters to see more results.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {products.map((product) => {
        const bgColor = product.gender === "girls" ? "bg-coral/10" : product.gender === "boys" ? "bg-sky-light" : "bg-mint-light";
        return (
          <Link key={product.slug} href={`/product/${product.slug}`}>
            <Card className="group hover:shadow-md transition-shadow duration-200 h-full">
              <div className={`${bgColor} h-48 flex items-center justify-center`}>
                <Shirt className="h-14 w-14 text-text-muted/40 group-hover:scale-110 transition-transform" />
              </div>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant={product.gender === "girls" ? "coral" : product.gender === "boys" ? "sky" : "mint"}>
                    {product.category}
                  </Badge>
                  <Badge variant="default">
                    {product.age_group === "toddler" ? "1-3 yrs" : product.age_group === "kids" ? "4-8 yrs" : "9-12 yrs"}
                  </Badge>
                </div>
                <h3 className="font-heading text-base font-bold text-text mb-1 group-hover:text-sky-dark transition-colors line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-sm text-text-light mb-2">
                  Sizes: {product.sizes.join(", ")}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-text">
                    {formatPrice(product.rental_price_3day)}
                    <span className="text-xs font-normal text-text-light"> / 3 days</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-text-muted group-hover:text-sky-dark transition-colors" />
                </div>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
