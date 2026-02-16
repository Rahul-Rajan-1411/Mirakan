export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          image_url: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["categories"]["Row"], "id" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["categories"]["Insert"]>;
      };
      occasions: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["occasions"]["Row"], "id" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["occasions"]["Insert"]>;
      };
      products: {
        Row: {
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
        };
        Insert: Omit<Database["public"]["Tables"]["products"]["Row"], "id" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["products"]["Insert"]>;
      };
      product_occasions: {
        Row: {
          product_id: string;
          occasion_id: string;
        };
        Insert: Database["public"]["Tables"]["product_occasions"]["Row"];
        Update: Partial<Database["public"]["Tables"]["product_occasions"]["Insert"]>;
      };
      size_charts: {
        Row: {
          id: string;
          size_label: string;
          age_range: string;
          height_cm: string;
          chest_cm: string;
          waist_cm: string;
          hip_cm: string;
          shoulder_cm: string;
          arm_length_cm: string;
          leg_length_cm: string;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["size_charts"]["Row"], "id" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["size_charts"]["Insert"]>;
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          customer_name: string;
          customer_email: string;
          customer_phone: string;
          delivery_method: "home_delivery" | "store_pickup";
          delivery_address: string | null;
          return_method: "courier_return" | "store_dropoff";
          items: unknown;
          subtotal: number;
          deposit_total: number;
          delivery_fee: number;
          return_fee: number;
          total: number;
          status: "pending" | "confirmed" | "delivered" | "returned" | "completed";
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["orders"]["Row"], "id" | "order_number" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["orders"]["Insert"]>;
      };
    };
  };
}
