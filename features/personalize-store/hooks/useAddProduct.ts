"use client";

import { useMemo, useState } from "react";
import {
  addProductToStore,
  deleteProductFromStore,
  updateProductInStore,
} from "@/actions/newProduct.actions";
import { useOpen } from "@/components/hooks/useOpen";
import { deleteImageByUrl, uploadImg } from "@/lib/storage";
import type {
  NewProductPayload,
  ProductItem,
} from "../types/personalizeStore.types";

export interface UseAddProductParams {
  slug: string;
  initialProducts: ProductItem[];
}

export function useAddProduct({ slug, initialProducts }: UseAddProductParams) {
  const { isOpen, open, close } = useOpen();
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(
    null
  );
  const [serverError, setServerError] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return products;

    return products.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );
  }, [products, searchTerm]);

  function handleCloseDrawer() {
    setEditingProduct(null);
    setServerError(null);
    close();
  }

  async function handleSaveProduct(payload: NewProductPayload) {
    setServerError(null);

    try {
      if (editingProduct) {
        let imageUrl = editingProduct.imageUrl;

        if (payload.image) {
          imageUrl = await uploadImg(
            payload.image,
            `stores/${slug}/products`,
            800
          );
          if (editingProduct.imageUrl) {
            try {
              await deleteImageByUrl(editingProduct.imageUrl);
            } catch {
              // Ignorar si la imagen anterior ya no existía
            }
          }
        }

        const updatedProduct: ProductItem = {
          ...editingProduct,
          name: payload.name,
          description: payload.description,
          price: payload.price,
          initialStock: payload.initialStock,
          imageUrl,
          allowExtras: payload.allowExtras,
          additionalFields: payload.additionalFields,
        };

        const result = await updateProductInStore({
          slug,
          product: updatedProduct,
        });

        if (!result.ok) {
          setServerError(result.error);
          return;
        }

        setProducts((prev) =>
          prev.map((item) =>
            item.id === updatedProduct.id ? result.data : item
          )
        );
        handleCloseDrawer();
        return;
      }

      let imageUrl: string | null = null;
      if (payload.image) {
        imageUrl = await uploadImg(
          payload.image,
          `stores/${slug}/products`,
          800
        );
      }

      const newProduct: ProductItem = {
        id: crypto.randomUUID(),
        name: payload.name,
        description: payload.description,
        price: payload.price,
        initialStock: payload.initialStock,
        imageUrl,
        allowExtras: payload.allowExtras,
        additionalFields: payload.additionalFields,
        isAvailable: true,
      };

      const result = await addProductToStore({
        slug,
        product: newProduct,
      });

      if (!result.ok) {
        setServerError(result.error);
        return;
      }

      setProducts((prev) => [...prev, result.data]);
      handleCloseDrawer();
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "No se pudo guardar el producto"
      );
    }
  }

  async function handleDeleteProduct(product: ProductItem) {
    const result = await deleteProductFromStore({
      slug,
      productId: product.id,
    });

    if (!result.ok) {
      setServerError(result.error);
      return;
    }

    if (product.imageUrl) {
      try {
        await deleteImageByUrl(product.imageUrl);
      } catch {
        // Si la imagen ya no existía en Storage, continuamos sin bloquear
      }
    }

    setProducts((prev) => prev.filter((item) => item.id !== product.id));
  }

  function handleEditProduct(product: ProductItem) {
    setServerError(null);
    setEditingProduct(product);
    open();
  }

  function handleOpenCreate() {
    setEditingProduct(null);
    setServerError(null);
    open();
  }

  return {
    isOpen,
    searchTerm,
    setSearchTerm,
    filteredProducts,
    editingProduct,
    serverError,
    handleOpenCreate,
    handleCloseDrawer,
    handleSaveProduct,
    handleDeleteProduct,
    handleEditProduct,
  };
}