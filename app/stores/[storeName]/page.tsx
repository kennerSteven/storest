import { notFound } from "next/navigation";
import { getStoreBySlug } from "@/lib/queries/store.queries";
import Product from "@/features/public-store/components/Product";

export default async function PublicStorePage({
  params,
}: {
  params: Promise<{ storeName: string }>;
}) {
  const { storeName } = await params;
  const slug = decodeURIComponent(storeName);
  const store = await getStoreBySlug(slug);

  if (!store) {
    notFound();
  }

  const availableProducts = (store.products ?? []).filter(
    (product) => product.isAvailable
  );

  return <Product products={availableProducts} />;
}
