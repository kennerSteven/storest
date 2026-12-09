"use server";

import { revalidatePath, updateTag } from "next/cache";
import { withValidation } from "@/lib/action-middleware";
import { db } from "@/lib/firebase";
import { storedProductSchema, type StoredProductValues } from "@/schemas";
import { arrayUnion, doc, getDoc, updateDoc } from "firebase/firestore";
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
    const ref = doc(db, "stores", slug);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      return { ok: false, error: "El comercio no existe" };
    }

    await updateDoc(ref, {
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
    const ref = doc(db, "stores", slug);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      return { ok: false, error: "El comercio no existe" };
    }

    const currentProducts = (snap.data().products ??
      []) as StoredProductValues[];
    const filteredProducts = currentProducts.filter(
      (item) => item.id !== productId
    );

    await updateDoc(ref, {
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
    const ref = doc(db, "stores", slug);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      return { ok: false, error: "El comercio no existe" };
    }

    const currentProducts = (snap.data().products ??
      []) as StoredProductValues[];
    const updatedProducts = currentProducts.map((item) =>
      item.id === product.id ? product : item
    );

    await updateDoc(ref, {
      products: updatedProducts,
      updatedAt: new Date().toISOString(),
    });

    updateTag(`store-${slug}`);
    revalidatePath(`/stores/personalize/${slug}`);
    revalidatePath(`/stores/${slug}`, "layout");
    return { ok: true, data: product };
  }
);
