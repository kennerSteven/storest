import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Acerca de</h1>
      <Link href="/" className="text-blue-500 underline mt-4 block">
        Volver al inicio
      </Link>
    </main>
  );
}