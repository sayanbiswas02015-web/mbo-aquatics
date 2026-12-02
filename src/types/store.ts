export type CategorySlug =
  | "guppy"
  | "betta"
  | "shrimp"
  | "discus"
  | "arowana"
  | "koi-carp"
  | "monster-fish"
  | "aquatic-plants"
  | "stem-plants"
  | "rhizome-plants"
  | "moss-carpets"
  | "combos"
  | "crayfish"
  | "snails"
  | "fish-food"
  | "accessories"
  | "sale";

export interface Category {
  slug: CategorySlug;
  name: string;
  image: string;
  description: string;
  parentSlug?: CategorySlug;
  isStoryVisible?: boolean;
}

export interface CareGuide {
  ph: string;
  temperature: string;
  tankSize: string;
  temperament: string;
  diet: string;
  originOrType: string;
  acclimatization: string[];
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  unitLabel: string;
  categorySlug: CategorySlug;
  subcategorySlug?: CategorySlug;
  categoryName: string;
  regularPrice: number;
  salePrice: number;
  stock: number;
  soldRecently: number;
  isLiveStock: boolean;
  isPopular?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  images: string[];
  shortDescription: string;
  description: string;
  careGuide: CareGuide;
  reviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface IndianStateShipping {
  code: string;
  name: string;
  zone: "Local (West Bengal)" | "Metro & East" | "North & Central" | "South & West" | "North-East & Islands";
  shippingFee: number;
  estimatedDays: string;
}

export interface OrderRecord {
  orderId: string;
  email: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  items: {
    productId: string;
    name: string;
    unitLabel: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  couponCode?: string;
  total: number;
  paymentMethod: string;
  status: "Order Confirmed" | "Quarantine & Conditioning" | "Packed in Oxygen Bag" | "Dispatched via Express Air" | "Delivered";
  dispatchDate: string;
  courierPartner: string;
  trackingNumber: string;
  createdAt: string;
}

export interface WholesaleInquiry {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  buyerType: string;
  addressPin: string;
  requirements: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}
