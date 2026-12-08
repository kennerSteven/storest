import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">404 - Página no encontrada</h1>
      <Link href="/" className="text-blue-500 underline mt-4 block">
        Volver al inicio
      </Link>
    </main>
  );
}