"use server";

import { withValidation } from "@/lib/action-middleware";
import { db } from "@/lib/firebase";
import { createSlug } from "@/lib/utils";
import {
  initialDataStoreSchema,
  type DayScheduleValues,
  type SocialLinkValues,
  type StoredProductValues,
} from "@/schemas";
import { doc, getDoc, setDoc } from "firebase/firestore";

export const createNewStore = withValidation(
  initialDataStoreSchema.omit({ logo: true }),
  async (data) => {
    const slug = createSlug(data.nameStore);

    if (!slug) {
      return {
        ok: false,
        error: "The name should have letters or numbers",
      };
    }

    const ref = doc(db, "stores", slug);
    const exists = await getDoc(ref);

    if (exists.exists()) {
      return {
        ok: false,
        error: "Ya existe un comercio con ese nombre",
      };
    }

    await setDoc(ref, {
      slug,
      logoUrl: data.logoUrl ?? "",
      nameStore: data.nameStore,
      address: data.address ?? "",
      indications: data.indications ?? "",
      products: [],
      createdAt: new Date().toISOString(),
    });

    return { ok: true, data: { slug } };
  }
);


