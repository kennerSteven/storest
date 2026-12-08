export default function Loading() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-12">
      <div className="rounded-2xl border border-neutral-200 bg-white p-8">
        <div className="h-3 w-28 animate-pulse rounded bg-neutral-200" />
        <div className="mt-3 h-7 w-48 animate-pulse rounded bg-neutral-200" />
        <div className="mt-6 h-10 w-full animate-pulse rounded-lg bg-neutral-200" />
      </div>
    </main>
  );
}
