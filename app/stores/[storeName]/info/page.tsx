import { notFound } from "next/navigation";
import { getStoreBySlug } from "@/lib/queries/store.queries";
import { InfoStore } from "@/features/public-store/components/InfoStore";

export default async function PublicStoreInfoPage({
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

  return <InfoStore store={store} />;
}
