"use client";

import dynamic from "next/dynamic";
import { Drawer } from "@/components/ui/drawer";
import { Input } from "@/components/ui/forms/Input";
import { useAddProduct } from "../hooks/useAddProduct";
import type { ProductItem } from "../types/personalizeStore.types";
import { Products } from "./Products";

const NewProductForm = dynamic(
  () => import("./NewProductForm").then((mod) => mod.NewProductForm),
  {
    loading: () => (
      <p className="py-6 text-center text-sm text-neutral-500">
        Cargando formulario...
      </p>
    ),
  }
);

export interface AddProductSectionProps {
  slug: string;
  initialProducts: ProductItem[];
}

export function AddProductSection({
  slug,
  initialProducts,
}: AddProductSectionProps) {
  const {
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
  } = useAddProduct({ slug, initialProducts });





  return (
    <>
      <div className="mt-5 max-w-sm">
        <Input
          type="search"
          placeholder="Buscar producto por nombre..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Products
        products={filteredProducts}
        onAddClick={handleOpenCreate}
        onDelete={handleDeleteProduct}
        onEdit={handleEditProduct}
      />

      <Drawer
        isOpen={isOpen}
        title={editingProduct ? "Editar producto" : "Agregar producto"}
        description={
          editingProduct
            ? "Modifica los datos del producto seleccionado."
            : "Completa los datos para añadir un nuevo artículo a tu catálogo."
        }
        showCloseIcon
        onClose={handleCloseDrawer}
      >
        {serverError && (
          <p
            role="alert"
            className="mb-4 rounded-lg border border-black bg-neutral-100 px-3 py-2 text-xs font-medium text-black"
          >
            {serverError}
          </p>
        )}
        {isOpen && (
          <NewProductForm
            initialProduct={editingProduct}
            onCancel={handleCloseDrawer}
            onSuccess={handleSaveProduct}
          />
        )}
      </Drawer>
    </>
  );
}

export default AddProductSection;
