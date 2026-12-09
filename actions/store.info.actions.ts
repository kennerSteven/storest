"use server";

import { revalidatePath, updateTag } from "next/cache";
import { withValidation } from "@/lib/action-middleware";
import { requireStoreOwner } from "@/lib/auth-session";
import { updateStoreSchema } from "@/schemas";
import { updateDoc } from "firebase/firestore";
import { z } from "zod";

const updateStoreInputSchema = updateStoreSchema.extend({
  slug: z.string().trim().min(1, "Falta el slug del comercio"),
});

export const updateInfoStore = withValidation(
  updateStoreInputSchema,
  async ({ slug, ...fields }) => {
    const authCheck = await requireStoreOwner(slug);
    if (!authCheck.ok) {
      return { ok: false, error: authCheck.error };
    }

    await updateDoc(authCheck.ref, {
      ...fields,
      updatedAt: new Date().toISOString(),
    });

    updateTag(`store-${slug}`);
    revalidatePath(`/stores/personalize/${slug}`, "layout");
    revalidatePath(`/stores/${slug}`, "layout");
    return { ok: true, data: { slug } };
  }
);
