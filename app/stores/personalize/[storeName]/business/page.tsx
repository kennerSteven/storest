import { notFound } from "next/navigation";
import { getStoreBySlug } from "@/lib/queries/store.queries";
import { BusinessForm } from "@/features/personalize-store/components/business/BusinessForm";

export default async function PersonalizeStoreBusinessPage({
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

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
        Negocio
      </p>
      <h1 className="mt-1 text-xl font-semibold tracking-tight text-black">
        Información de {store.nameStore}
      </h1>
      <p className="mt-2 text-sm text-neutral-600">
        Configura los datos generales, WhatsApp de pedidos, sucursales, horarios
        de atención, redes sociales y medios de pago de tu comercio.
      </p>

      <BusinessForm initialStore={store} />
    </section>
  );
}
