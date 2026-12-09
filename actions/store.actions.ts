"use server";

import { withValidation } from "@/lib/action-middleware";
import { getServerSession } from "@/lib/auth-session";
import { db } from "@/lib/firebase";
import { getStoreSlugByOwnerId } from "@/lib/queries/store.queries";
import { createSlug } from "@/lib/utils";
import { initialDataStoreSchema } from "@/schemas";
import { doc, getDoc, setDoc } from "firebase/firestore";

export const createNewStore = withValidation(
  initialDataStoreSchema.omit({ logo: true }),
  async (data) => {
    const session = await getServerSession();
    if (!session) {
      return {
        ok: false,
        error: "Debes iniciar sesión para crear un comercio",
      };
    }

    const existingSlug = await getStoreSlugByOwnerId(session.user.id);
    if (existingSlug) {
      return {
        ok: false,
        error: "Ya tienes un comercio creado con esta cuenta",
      };
    }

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
      ownerId: session.user.id,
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


