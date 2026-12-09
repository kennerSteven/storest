"use client";

import { useEffect, useState } from "react";
import { useFormSchema } from "@/components/hooks/useFormSchema";
import { useOpen } from "@/components/hooks/useOpen";
import { newProductSchema, type NewProductFormValues } from "@/schemas";
import type {
  AdditionalField,
  NewProductPayload,
  ProductItem,
} from "../types/personalizeStore.types";

const INITIAL_DRAFT_EXTRA = { name: "", price: "", maxQuantity: "" };

export function useNewProductForm(
  onSuccess?: (payload: NewProductPayload) => void | Promise<void>,
  initialProduct?: ProductItem | null
) {
  const isEditing = Boolean(initialProduct);

  const { register, handleSubmit, setValue, reset, errors, isSubmitting } =
    useFormSchema<NewProductFormValues>(newProductSchema);

  const {
    isOpen: isExtrasOpen,
    open: openExtras,
    close: closeExtras,
  } = useOpen(
    Boolean(
      initialProduct?.allowExtras || initialProduct?.additionalFields.length
    )
  );

  const {
    isOpen: isAddingExtra,
    open: openAddingExtra,
    close: closeAddingExtra,
  } = useOpen(false);

  const [draftExtra, setDraftExtra] = useState(INITIAL_DRAFT_EXTRA);
  const [draftError, setDraftError] = useState<string | null>(null);
  const [additionalFields, setAdditionalFields] = useState<AdditionalField[]>(
    () => initialProduct?.additionalFields ?? []
  );

  useEffect(() => {
    if (!initialProduct) return;

    setValue("name", initialProduct.name);
    setValue("description", initialProduct.description ?? "");
    setValue("price", String(initialProduct.price));
    setValue(
      "initialStock",
      initialProduct.initialStock !== null
        ? String(initialProduct.initialStock)
        : ""
    );
  }, [initialProduct, setValue]);

  function handleToggleExtras(checked: boolean) {
    if (checked) {
      openExtras();
    } else {
      closeExtras();
      closeAddingExtra();
      setAdditionalFields([]);
      setDraftExtra(INITIAL_DRAFT_EXTRA);
      setDraftError(null);
    }
  }

  function handleOpenAddingExtra() {
    setDraftError(null);
    openAddingExtra();
  }

  function handleCancelAddingExtra() {
    setDraftExtra(INITIAL_DRAFT_EXTRA);
    setDraftError(null);
    closeAddingExtra();
  }

  function handleConfirmExtra() {
    const trimmedName = draftExtra.name.trim();
    const numericPrice = Number(draftExtra.price);
    const trimmedMax = draftExtra.maxQuantity.trim();
    const numericMax = trimmedMax ? Number(trimmedMax) : null;

    if (!trimmedName) {
      setDraftError("Ingresa el nombre del adicional");
      return;
    }

    if (
      !draftExtra.price.trim() ||
      Number.isNaN(numericPrice) ||
      numericPrice < 0
    ) {
      setDraftError("Ingresa un precio válido para el adicional");
      return;
    }

    if (
      numericMax !== null &&
      (Number.isNaN(numericMax) || !Number.isInteger(numericMax) || numericMax < 1)
    ) {
      setDraftError("La cantidad máxima debe ser un número entero mayor o igual a 1");
      return;
    }

    setAdditionalFields((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: trimmedName,
        price: numericPrice,
        maxQuantity: numericMax,
      },
    ]);

    setDraftExtra(INITIAL_DRAFT_EXTRA);
    setDraftError(null);
    closeAddingExtra();
  }

  function handleRemoveExtra(id: string) {
    setAdditionalFields((prev) => prev.filter((item) => item.id !== id));
  }

  async function onSubmit(data: NewProductFormValues) {
    const payload: NewProductPayload = {
      image: data.image ?? null,
      name: data.name,
      description: data.description ?? "",
      price: Number(data.price),
      initialStock: data.initialStock ? Number(data.initialStock) : null,
      allowExtras: isExtrasOpen,
      additionalFields: isExtrasOpen ? additionalFields : [],
    };

    await onSuccess?.(payload);
    reset();
    handleToggleExtras(false);
  }

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    setValue,
    errors,
    isSubmitting,
    isEditing,
    initialImageUrl: initialProduct?.imageUrl ?? undefined,
    isExtrasOpen,
    handleToggleExtras,
    isAddingExtra,
    handleOpenAddingExtra,
    handleCancelAddingExtra,
    draftExtra,
    setDraftExtra,
    draftError,
    additionalFields,
    handleConfirmExtra,
    handleRemoveExtra,
  };
}

export default useNewProductForm;
