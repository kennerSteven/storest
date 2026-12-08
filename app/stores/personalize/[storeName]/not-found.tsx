import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-12">
      <div className="rounded-2xl border border-neutral-200 bg-white p-8">
        <h1 className="text-2xl font-bold text-black">Tienda no encontrada</h1>
        <p className="mt-2 text-sm text-neutral-600">
          No pudimos encontrar el comercio solicitado.
        </p>
        <Link
          href="/stores/new-store"
          className="mt-4 inline-block text-sm font-medium text-black underline underline-offset-4"
        >
          Crear un comercio nuevo
        </Link>
      </div>
    </main>
  );
}
