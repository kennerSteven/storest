"use client";

import { useState } from "react";
import { signIn } from "@/lib/auth-client";

function GoogleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4 shrink-0"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.08.72-2.45 1.16-4.22 1.16-3.25 0-6-2.19-6.98-5.14H1.01v3.14C3.03 21.16 7.19 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.02 14.01A7.18 7.18 0 0 1 4.64 12c0-.7.13-1.38.38-2.01V6.85H1.01A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.01 5.15l4.01-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.19 0 3.03 2.84 1.01 6.85l4.01 3.14C6 6.94 8.75 4.75 12 4.75Z"
      />
    </svg>
  );
}

export interface GoogleAuthButtonProps {
  disabled?: boolean;
  onError?: (message: string) => void;
}

export function GoogleAuthButton({
  disabled = false,
  onError,
}: GoogleAuthButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleGoogleSignIn() {
    setIsLoading(true);
    try {
      const { error } = await signIn.social({
        provider: "google",
        callbackURL: "/stores/new-store",
      });
      if (error) {
        onError?.(error.message ?? "No se pudo iniciar sesión con Google");
        setIsLoading(false);
      }
    } catch {
      onError?.("No se pudo conectar con Google");
      setIsLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleGoogleSignIn}
      disabled={disabled || isLoading}
      className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-black transition-colors duration-150 motion-reduce:transition-none hover:border-black hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <GoogleIcon />
      <span>{isLoading ? "Conectando con Google..." : "Continuar con Google"}</span>
    </button>
  );
}
