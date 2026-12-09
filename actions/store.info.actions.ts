"use server";

import { revalidatePath, updateTag } from "next/cache";
import { withValidation } from "@/lib/action-middleware";
import { db } from "@/lib/firebase";
import { updateStoreSchema } from "@/schemas";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { z } from "zod";

const updateStoreInputSchema = updateStoreSchema.extend({
  slug: z.string().trim().min(1, "Falta el slug del comercio"),
});

export const updateInfoStore = withValidation(
  updateStoreInputSchema,
  async ({ slug, ...fields }) => {
    const ref = doc(db, "stores", slug);
    const exists = await getDoc(ref);

    if (!exists.exists()) {
      return { ok: false, error: "El comercio no existe" };
    }

    await updateDoc(ref, {
      ...fields,
      updatedAt: new Date().toISOString(),
    });

    updateTag(`store-${slug}`);
    revalidatePath(`/stores/personalize/${slug}`, "layout");
    revalidatePath(`/stores/${slug}`, "layout");
    return { ok: true, data: { slug } };
  }
);
