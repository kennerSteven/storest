import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth-session";
import { AuthShell } from "@/features/auth/components/AuthShell";
import { RegisterForm } from "@/features/auth/components/RegisterForm";

async function RegisterContent() {
  const session = await getServerSession();
  if (session) {
    redirect("/stores/new-store");
  }

  return (
    <AuthShell
      title="Crear cuenta"
      subtitle="Regístrate para crear y administrar tu catálogo digital."
      imageSrc="/images/mobile-login-bro.svg"
      imageAlt="Ilustración de registro de cuenta"
    >
      <RegisterForm />
    </AuthShell>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterContent />
    </Suspense>
  );
}
