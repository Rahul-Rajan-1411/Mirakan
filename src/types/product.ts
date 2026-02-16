export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category_id: string;
  gender: "boys" | "girls" | "unisex";
  age_group: "toddler" | "kids" | "pre_teen";
  rental_price_3day: number;
  rental_price_7day: number;
  rental_price_14day: number;
  deposit: number;
  sizes: string[];
  images: string[];
  featured: boolean;
  available: boolean;
  created_at: string;
  // Joined fields
  category?: Category;
  occasions?: Occasion[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string | null;
}

export interface Occasion {
  id: string;
  name: string;
  slug: string;
}
