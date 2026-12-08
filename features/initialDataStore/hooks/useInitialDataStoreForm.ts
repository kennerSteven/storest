"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createNewStore } from "@/actions/store.actions";
import { useFormSchema } from "@/components/hooks/useFormSchema";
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

    const minDelay = new Promise((resolve) =>
      setTimeout(resolve, MIN_LOADING_MS)
    );

    const [result] = await Promise.all([
      createNewStore({
        nameStore: data.nameStore,
        address: data.address,
        indications: data.indications,
      }),
      minDelay,
    ]);

    if (!result.ok) {
      setIsCreating(false);
      setServerError(result.error);
      return;
    }

    router.push(`/stores/personalize/${result.data.slug}`);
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
