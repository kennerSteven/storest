import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth-session";
import { getStoreSlugByOwnerId } from "@/lib/queries/store.queries";

async function NewStoreAuthGuard({ children }: { children: ReactNode }) {
  const session = await getServerSession();
  if (!session) {
    redirect("/login");
  }

  const existingSlug = await getStoreSlugByOwnerId(session.user.id);
  if (existingSlug) {
    redirect(`/stores/personalize/${existingSlug}`);
  }

  return <>{children}</>;
}

export default function NewStoreLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <NewStoreAuthGuard>{children}</NewStoreAuthGuard>
    </Suspense>
  );
}
