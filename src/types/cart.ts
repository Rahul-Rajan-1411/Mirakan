export interface CartItem {
  productId: string;
  productName: string;
  productSlug: string;
  productImage: string;
  size: string;
  rentalDays: 3 | 7 | 14;
  rentalPrice: number;
  deposit: number;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

export type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: { productId: string; size: string } }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; size: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartItem[] };
