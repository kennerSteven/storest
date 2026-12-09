import { auth } from "@/config/auth";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { headers } from "next/headers";

export async function getServerSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function requireStoreOwner(slug: string) {
  const session = await getServerSession();
  if (!session) {
    return { ok: false as const, error: "Debes iniciar sesión" };
  }

  const ref = doc(db, "stores", slug);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    return { ok: false as const, error: "El comercio no existe" };
  }

  const ownerId = snap.data().ownerId as string | undefined;
  if (!ownerId || ownerId !== session.user.id) {
    return {
      ok: false as const,
      error: "No tienes permiso para modificar este comercio",
    };
  }

  return { ok: true as const, session, ref, data: snap.data() };
}
