"use server";

import { revalidatePath, updateTag } from "next/cache";
import { withValidation } from "@/lib/action-middleware";
import { requireStoreOwner } from "@/lib/auth-session";
import { storedProductSchema, type StoredProductValues } from "@/schemas";
import { arrayUnion, updateDoc } from "firebase/firestore";
import { z } from "zod";

const addProductInputSchema = z.object({
  slug: z.string().trim().min(1, "Falta el slug del comercio"),
  product: storedProductSchema,
});

const deleteProductInputSchema = z.object({
  slug: z.string().trim().min(1, "Falta el slug del comercio"),
  productId: z.string().trim().min(1, "Falta el ID del producto"),
});

export const addProductToStore = withValidation(
  addProductInputSchema,
  async ({ slug, product }) => {
    const authCheck = await requireStoreOwner(slug);
    if (!authCheck.ok) {
      return { ok: false, error: authCheck.error };
    }

    await updateDoc(authCheck.ref, {
      products: arrayUnion(product),
      updatedAt: new Date().toISOString(),
    });

    updateTag(`store-${slug}`);
    revalidatePath(`/stores/personalize/${slug}`);
    revalidatePath(`/stores/${slug}`, "layout");
    return { ok: true, data: product };
  }
);

export const deleteProductFromStore = withValidation(
  deleteProductInputSchema,
  async ({ slug, productId }) => {
    const authCheck = await requireStoreOwner(slug);
    if (!authCheck.ok) {
      return { ok: false, error: authCheck.error };
    }

    const currentProducts = (authCheck.data.products ??
      []) as StoredProductValues[];
    const filteredProducts = currentProducts.filter(
      (item) => item.id !== productId
    );

    await updateDoc(authCheck.ref, {
      products: filteredProducts,
      updatedAt: new Date().toISOString(),
    });

    updateTag(`store-${slug}`);
    revalidatePath(`/stores/personalize/${slug}`);
    revalidatePath(`/stores/${slug}`, "layout");
    return { ok: true, data: { productId } };
  }
);

export const updateProductInStore = withValidation(
  addProductInputSchema,
  async ({ slug, product }) => {
    const authCheck = await requireStoreOwner(slug);
    if (!authCheck.ok) {
      return { ok: false, error: authCheck.error };
    }

    const currentProducts = (authCheck.data.products ??
      []) as StoredProductValues[];
    const updatedProducts = currentProducts.map((item) =>
      item.id === product.id ? product : item
    );

    await updateDoc(authCheck.ref, {
      products: updatedProducts,
      updatedAt: new Date().toISOString(),
    });

    updateTag(`store-${slug}`);
    revalidatePath(`/stores/personalize/${slug}`);
    revalidatePath(`/stores/${slug}`, "layout");
    return { ok: true, data: product };
  }
);
