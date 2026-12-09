import { cacheLife, cacheTag } from "next/cache";
import type {
  DayScheduleValues,
  SocialLinkValues,
  StoredProductValues,
} from "@/schemas";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export async function getStoreBySlug(slug: string) {
  "use cache";
  cacheTag(`store-${slug}`);
  cacheLife("max");

  const snap = await getDoc(doc(db, "stores", slug));
  if (!snap.exists()) return null;

  return snap.data() as {
    slug: string;
    nameStore: string;
    description?: string;
    address: string;
    addresses?: string[];
    indications: string;
    whatsapp?: string;
    logoUrl?: string;
    schedule?: DayScheduleValues[];
    socialLinks?: SocialLinkValues[];
    paymentMethods?: string[];
    products?: StoredProductValues[];
    createdAt: string;
  };
}
