export type ProductCategory = "cosmetics" | "jewelry" | "accessories";

export interface Product {
  id: string;
  name: string;
  description: string;
  details: string;
  format: string;
  price: number;
  image: string;
  category: ProductCategory;
  featured?: boolean;
  stock: number;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type PaymentMethod = "Orange Money" | "Wave";

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customerName: string;
  customerPhone: string;
  paymentMethod: PaymentMethod;
  status: "pending" | "confirmed" | "delivered" | "cancelled";
  createdAt: string;
}
