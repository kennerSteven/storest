import { Suspense, type ReactNode } from "react";
import { notFound } from "next/navigation";
import { getStoreBySlug } from "@/lib/queries/store.queries";
import { PublicStoreShell } from "@/features/public-store/components/PublicStoreShell";
import { CartProvider } from "@/features/public-store/context/CartContext";

async function PublicStoreLayoutContent({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ storeName: string }>;
}) {
  const { storeName } = await params;
  const slug = decodeURIComponent(storeName);
  const store = await getStoreBySlug(slug);

  if (!store) {
    notFound();
  }

  const availableCount = (store.products ?? []).filter(
    (product) => product.isAvailable
  ).length;

  return (
    <CartProvider slug={slug}>
      <PublicStoreShell
        slug={slug}
        storeName={store.nameStore}
        logoUrl={store.logoUrl}
        productsCount={availableCount}
        whatsapp={store.whatsapp}
      >
        {children}
      </PublicStoreShell>
    </CartProvider>
  );
}

export default function PublicStoreLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ storeName: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <PublicStoreLayoutContent params={params}>
        {children}
      </PublicStoreLayoutContent>
    </Suspense>
  );
}
