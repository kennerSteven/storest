import { getStoreBySlug } from "@/lib/queries/store.queries";
import { AddProductSection } from "@/features/personalize-store/components/AddProductSection";

export default async function PersonalizeStoreProductsPage({
  params,
}: {
  params: Promise<{ storeName: string }>;
}) {
  const { storeName } = await params;
  const slug = decodeURIComponent(storeName);
  const store = await getStoreBySlug(slug);




  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
        Productos
      </p>
      <h1 className="mt-1 text-xl font-semibold tracking-tight text-black">
        Catálogo de {store?.nameStore ?? slug}
      </h1>
      <p className="mt-2 text-sm text-neutral-600">
        Aquí podrás agregar y administrar los productos, precios e imágenes de
        tu comercio.
      </p>

      <AddProductSection
        slug={slug}
        initialProducts={store?.products ?? []}
      />
    </section>
  );
}
