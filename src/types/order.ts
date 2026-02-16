export interface OrderFormData {
  // Contact
  fullName: string;
  email: string;
  phone: string;
  // Delivery
  deliveryMethod: "home_delivery" | "store_pickup";
  address?: string;
  city?: string;
  pincode?: string;
  // Return
  returnMethod: "courier_return" | "store_dropoff";
  // Agreement
  agreedToTerms: boolean;
}

export interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_method: "home_delivery" | "store_pickup";
  delivery_address: string | null;
  return_method: "courier_return" | "store_dropoff";
  items: OrderItem[];
  subtotal: number;
  deposit_total: number;
  delivery_fee: number;
  return_fee: number;
  total: number;
  status: "pending" | "confirmed" | "delivered" | "returned" | "completed";
  created_at: string;
}

export interface OrderItem {
  product_id: string;
  product_name: string;
  product_image: string;
  size: string;
  rental_days: number;
  rental_price: number;
  deposit: number;
  quantity: number;
}
