export default async function PersonalizeStorePage({
  params,
}: {
  params: Promise<{ storeName: string }>;
}) {
  const { storeName } = await params;
  const decodedStoreName = decodeURIComponent(storeName);

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-12">
      <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
          Panel administrativo
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-black">
          {decodedStoreName}
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Aquí configurarás los productos, imágenes, horarios y métodos de pago
          de tu comercio.
        </p>
      </div>
    </main>
  );
}
