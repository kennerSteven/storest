"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { signIn, signUp } from "@/lib/auth-client";
import {
  loginSchema,
  registerSchema,
  type LoginFormValues,
  type RegisterFormValues,
} from "../../../schemas/auth.schema";

export function useLoginForm(redirectTo = "/stores/new-store") {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: LoginFormValues) {
    setServerError(null);
    const { error } = await signIn.email({
      email: values.email,
      password: values.password,
    });

    if (error) {
      setServerError(error.message ?? "Credenciales inválidas");
      return;
    }

    router.push(redirectTo);
    router.refresh();
  }

  return { form, serverError, onSubmit: form.handleSubmit(onSubmit) };
}

export function useRegisterForm(redirectTo = "/stores/new-store") {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  async function onSubmit(values: RegisterFormValues) {
    setServerError(null);
    const { error } = await signUp.email({
      name: values.name,
      email: values.email,
      password: values.password,
    });

    if (error) {
      setServerError(error.message ?? "No se pudo crear la cuenta");
      return;
    }

    router.push(redirectTo);
    router.refresh();
  }

  return { form, serverError, onSubmit: form.handleSubmit(onSubmit) };
}