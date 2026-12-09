import type {
  DayScheduleValues,
  SocialLinkValues,
  StoredProductValues,
} from "@/schemas";

export interface StoreTab {
  label: string;
  href: string;
}

export interface StoreTopbarProps {
  slug: string;
  storeName: string;
  logoUrl?: string;
}

export interface AdditionalField {
  id: string;
  name: string;
  price: number;
  maxQuantity?: number | null;
}

export interface NewProductPayload {
  image: File | null;
  name: string;
  description: string;
  price: number;
  initialStock: number | null;
  allowExtras: boolean;
  additionalFields: AdditionalField[];
}

export interface ProductItem {
  id: string;
  name: string;
  description: string;
  price: number;
  initialStock: number | null;
  imageUrl: string | null;
  allowExtras: boolean;
  additionalFields: AdditionalField[];
  isAvailable: boolean;
}

export interface DaySchedule {
  key: string;
  label: string;
  enabled: boolean;
  allDay: boolean;
  openTime: string;
  closeTime: string;
}

export interface BusinessInfoPayload {
  nameStore: string;
  description: string;
  addresses: string[];
  whatsapp: string;
  schedule: DayScheduleValues[];
  socialLinks: SocialLinkValues[];
  paymentMethods: string[];
  logoUrl?: string;
}

export interface InitialBusinessStoreData {
  slug: string;
  nameStore: string;
  description?: string;
  address?: string;
  addresses?: string[];
  whatsapp?: string;
  logoUrl?: string;
  schedule?: DayScheduleValues[];
  socialLinks?: SocialLinkValues[];
  paymentMethods?: string[];
  products?: StoredProductValues[];
}
