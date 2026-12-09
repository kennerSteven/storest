"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useOpen } from "@/components/hooks/useOpen";
import { Drawer } from "@/components/ui/drawer";
import { Input } from "@/components/ui/forms/Input";
import type { StoredProductValues } from "@/schemas";
import { ProductCard } from "./ProductCard";

const ProductDetail = dynamic(
  () => import("./ProductDetail").then((mod) => mod.ProductDetail),
  {
    loading: () => (
      <p className="py-6 text-center text-sm text-neutral-500">
        Cargando detalle...
      </p>
    ),
  }
);

export interface ProductListProps {
  products: StoredProductValues[];
}

export default function Product({ products }: ProductListProps) {
  const [selected, setSelected] = useState<StoredProductValues | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { isOpen, open, close } = useOpen();

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return products;

    return products.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );
  }, [products, searchTerm]);

  function handleSelect(product: StoredProductValues) {
    setSelected(product);
    open();
  }

  if (products.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-8 text-center">
        <p className="text-sm font-medium text-black">
          Aún no hay productos disponibles en este comercio.
        </p>
        <p className="mt-1 text-xs text-neutral-500">
          Vuelve pronto para ver el catálogo actualizado.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mt-6 max-w-sm">
        <Input
          type="search"
          placeholder="Buscar producto..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-8 text-center">
          <p className="text-sm font-medium text-black">
            No encontramos productos para &ldquo;{searchTerm}&rdquo;.
          </p>
        </div>
      ) : (
        <section
          aria-label="Catálogo de productos"
          className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              onSelect={handleSelect}
              product={product}
            />
          ))}
        </section>
      )}

      <Drawer
        isOpen={isOpen}
        title={selected?.name ?? ""}
        showCloseIcon
        onClose={close}
      >
        {isOpen && selected && (
          <ProductDetail product={selected} onAdded={close} />
        )}
      </Drawer>
    </>
  );
}
