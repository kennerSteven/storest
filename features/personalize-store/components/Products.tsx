"use client";

import type { ProductItem } from "../types/personalizeStore.types";
import { AddProductCard } from "./AddProductCard";
import { ProductCard } from "./ProductCard";

export interface ProductsProps {
  products: ProductItem[];
  onAddClick: () => void;
  onDelete: (product: ProductItem) => void;
  onEdit?: (product: ProductItem) => void;
}

export function Products({
  products,
  onAddClick,
  onDelete,
  onEdit,
}: ProductsProps) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}

      <div onClick={onAddClick} className="h-full w-full">
        <AddProductCard />
      </div>
    </div>
  );
}

export default Products;
