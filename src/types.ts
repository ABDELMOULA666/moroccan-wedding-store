export interface Product {
  id: string;
  name: string;
  category: 'takchita' | 'caftan' | 'men-suits';
  price: number;
  rentalPrice: number;
  description: string;
  image: string;
  available: boolean;
  forSale: boolean;
  forRent: boolean;
  sizes: string[];
  colors: string[];
  featured: boolean;
}

export interface HeroData {
  title: string;
  subtitle: string;
  description: string;
}

export interface AboutData {
  title: string;
  description: string;
  features: string[];
}

export interface ContactData {
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
}

export interface SocialMediaData {
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  whatsappCatalogUrl: string;
}

export interface MarketingData {
  facebookPixelId: string;
  tiktokPixelId: string;
  googleAnalyticsId: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  fee: number;
  freeAbove: number;
  enabled: boolean;
}

export interface StoreSettings {
  storeName: string;
  currency: string;
  whatsappMessage: string;
  socialMedia: SocialMediaData;
  marketing: MarketingData;
  delivery: DeliveryZone[];
  defaultDeliveryFee: number;
  freeDeliveryAbove: number;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  rentalPrice: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
  type: 'sale' | 'rent';
  category: string;
}

export type OrderStatus = 'new' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  rentalPrice: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
  type: 'sale' | 'rent';
  category: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  city: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface StoreData {
  storeName: string;
  hero: HeroData;
  products: Product[];
  about: AboutData;
  contact: ContactData;
  settings: StoreSettings;
}
