"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/forms/Button";
import { Input } from "@/components/ui/forms/Input";
import { useRegisterForm } from "../hooks/useAuthform";
import { GoogleAuthButton } from "./GoogleAuthButton";

export function RegisterForm() {
  const { form, serverError, onSubmit } = useRegisterForm();
  const [googleError, setGoogleError] = useState<string | null>(null);
  const {
    register,
    formState: { errors, isSubmitting },
  } = form;
  const displayError = googleError ?? serverError;

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      {displayError && (
        <p
          role="alert"
          className="rounded-lg border border-black bg-neutral-100 px-3 py-2 text-xs font-medium text-black"
        >
          {displayError}
        </p>
      )}

      <Input
        label="Nombre completo"
        type="text"
        placeholder="Tu nombre"
        register={register("name")}
        error={errors.name?.message}
        disabled={isSubmitting}
      />

      <Input
        label="Correo electrónico"
        type="email"
        placeholder="tu@correo.com"
        register={register("email")}
        error={errors.email?.message}
        disabled={isSubmitting}
      />

      <Input
        label="Contraseña"
        type="password"
        placeholder="Mínimo 8 caracteres"
        register={register("password")}
        error={errors.password?.message}
        disabled={isSubmitting}
      />

      <Button
        type="submit"
        label={isSubmitting ? "Creando cuenta..." : "Crear cuenta"}
        disabled={isSubmitting}
        fullWidth
      />

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-neutral-200" />
        <span className="text-xs text-neutral-400">o</span>
        <div className="h-px flex-1 bg-neutral-200" />
      </div>

      <GoogleAuthButton disabled={isSubmitting} onError={setGoogleError} />

      <p className="text-center text-sm text-neutral-600">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-black underline">
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}
