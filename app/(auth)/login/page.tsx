import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth-session";
import { AuthShell } from "@/features/auth/components/AuthShell";
import { LoginForm } from "@/features/auth/components/LoginForm";

async function LoginContent() {
  const session = await getServerSession();
  if (session) {
    redirect("/stores/new-store");
  }

  return (
    <AuthShell
      title="Iniciar sesión"
      subtitle="Accede a tu cuenta para administrar tu comercio."
      imageSrc="/images/mobile-login-pana.svg"
      imageAlt="Ilustración de inicio de sesión móvil"
    >
      <LoginForm />
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginContent />
    </Suspense>
  );
}
