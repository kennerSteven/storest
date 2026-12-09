import { cacheLife, cacheTag } from "next/cache";
import type {
  DayScheduleValues,
  SocialLinkValues,
  StoredProductValues,
} from "@/schemas";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
} from "firebase/firestore";
import { db } from "../firebase";

export async function getStoreBySlug(slug: string) {
  "use cache";
  cacheTag(`store-${slug}`);
  cacheLife("max");

  const snap = await getDoc(doc(db, "stores", slug));
  if (!snap.exists()) return null;

  return snap.data() as {
    slug: string;
    ownerId?: string;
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

export async function getStoreSlugByOwnerId(
  ownerId: string
): Promise<string | null> {
  const q = query(
    collection(db, "stores"),
    where("ownerId", "==", ownerId),
    limit(1)
  );
  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  const firstDoc = snapshot.docs[0];
  const data = firstDoc.data() as { slug?: string };
  return data.slug ?? firstDoc.id;
}
