import { Suspense, type ReactNode } from "react";
import { notFound, redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth-session";
import { getStoreBySlug } from "@/lib/queries/store.queries";
import { StoreSidebar } from "@/features/personalize-store/components/StoreSidebar";

async function PersonalizeLayoutContent({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ storeName: string }>;
}) {
  const session = await getServerSession();
  if (!session) {
    redirect("/login");
  }

  const { storeName } = await params;
  const slug = decodeURIComponent(storeName);
  const store = await getStoreBySlug(slug);

  if (!store || !store.ownerId || store.ownerId !== session.user.id) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white p-4 text-black sm:p-6">
      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-[240px_1fr]">
        <StoreSidebar
          slug={slug}
          storeName={store?.nameStore ?? slug}
          logoUrl={store?.logoUrl}
        />
        <main className="min-w-0 w-full">{children}</main>
      </div>
    </div>
  );
}

export default function PersonalizeLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ storeName: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <PersonalizeLayoutContent params={params}>
        {children}
      </PersonalizeLayoutContent>
    </Suspense>
  );
}
