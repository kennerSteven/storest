import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth-session";

async function NewStoreAuthGuard({ children }: { children: ReactNode }) {
  const session = await getServerSession();
  if (!session) {
    redirect("/login");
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
