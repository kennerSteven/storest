"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createNewStore } from "@/actions/store.actions";
import { useFormSchema } from "@/components/hooks/useFormSchema";
import { uploadImg } from "@/lib/storage";
import { createSlug } from "@/lib/utils";
import {
  initialDataStoreSchema,
  type InitialDataStoreFormValues,
} from "@/schemas";

const MIN_LOADING_MS = 2500;

export function useInitialDataStoreForm() {
  const router = useRouter();
  const [isCreating, setIsCreating] = useState(false);
  const [creatingStoreName, setCreatingStoreName] = useState<string>("");
  const [serverError, setServerError] = useState<string | null>(null);

  const { register, handleSubmit, setValue, errors, isSubmitting } =
    useFormSchema<InitialDataStoreFormValues>(initialDataStoreSchema);

  async function onSubmit(data: InitialDataStoreFormValues) {
    setServerError(null);
    setCreatingStoreName(data.nameStore);
    setIsCreating(true);

    try {
      const minDelay = new Promise((resolve) =>
        setTimeout(resolve, MIN_LOADING_MS)
      );

      const createTask = async () => {
        let logoUrl = "";

        if (data.logo) {
          const tempSlug = createSlug(data.nameStore);
          logoUrl = await uploadImg(data.logo, `stores/${tempSlug}/logo`, 400);
        }

        return createNewStore({
          nameStore: data.nameStore,
          address: data.address,
          indications: data.indications,
          logoUrl,
        });
      };

      const [result] = await Promise.all([createTask(), minDelay]);

      if (!result.ok) {
        setIsCreating(false);
        setServerError(result.error);
        return;
      }

      router.push(`/stores/personalize/${result.data.slug}`);
    } catch (error) {
      setIsCreating(false);
      setServerError(
        error instanceof Error
          ? error.message
          : "No se pudo subir el logo o crear el comercio"
      );
    }
  }

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    setValue,
    errors,
    isSubmitting,
    isCreating,
    creatingStoreName,
    serverError,
  };
}

export default useInitialDataStoreForm;
