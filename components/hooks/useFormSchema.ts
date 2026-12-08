"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type FieldValues } from "react-hook-form";
import type { ZodType } from "zod";

export function useFormSchema<T extends FieldValues>(schema: ZodType<T, T>) {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm<T>({
    resolver: zodResolver(schema),
  });

  return {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    control,
    errors,
    isSubmitting,
  };
}

export default useFormSchema;
