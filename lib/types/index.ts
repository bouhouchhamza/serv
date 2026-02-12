export type ApplianceType =
  | "Wasmachine"
  | "Koelkast"
  | "Oven"
  | "Vaatwasser"
  | "Droger"
  | "Overig";

export type ProductCategory =
  | "Pompen"
  | "Filters"
  | "Verwarming"
  | "Sensoren"
  | "Accessoires"
  | "Overig";

export interface Product {
  id: string;
  slug: string;
  title: string;
  brand: string;
  category: ProductCategory;
  price: number;
  inStock: boolean;
  image: string;
  shortDescription: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface BookingFormValues {
  name: string;
  email: string;
  phone: string;
  applianceType: ApplianceType;
  brand: string;
  description: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface BrandItem {
  name: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}
