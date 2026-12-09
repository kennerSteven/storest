"use client";

import { useState } from "react";
import { Button } from "@/components/ui/forms/Button";
import type {
  StoredAdditionalFieldValues,
  StoredProductValues,
} from "@/schemas";
import useProductDetail from "../hooks/useProductDetail";

export interface SelectedExtra {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface OrderDetail {
  nameProduct: string;
  description: string;
  additionals: SelectedExtra[];
  subtotal: number;
  detailsAdditionals: { name: string; value: number }[];
  totalValue: number;
}

export interface ProductDetailProps {
  product: StoredProductValues;
  onAdded?: () => void;
}

function PlusIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

export function ProductDetail({ product, onAdded }: ProductDetailProps) {
  const {
    totalValue,
    subtotal,
    newOrder,
    handleChangeQuantity,
    selectedExtras,
  } = useProductDetail({ product, onAdded });

  return (
    <div className="space-y-5">
      {product.imageUrl && (
        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.imageUrl}
            alt={product.name}
            className="size-full object-cover"
          />
        </div>
      )}

      <div>
        <p className="text-sm leading-relaxed text-neutral-600">
          {product.description || "Sin descripción"}
        </p>
        <p className="mt-2 text-lg font-bold tracking-tight text-black">
          ${product.price.toLocaleString("es-CO")}
        </p>
      </div>

      {product.additionalFields.length > 0 && (
        <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-black">
              Adicionales disponibles
            </p>
            <span className="text-[11px] font-medium text-neutral-500">
              Opcional
            </span>
          </div>

          <ul className="space-y-2">
            {product.additionalFields.map((extra) => {
              const qty =
                selectedExtras.find((item) => item.id === extra.id)?.quantity ??
                0;
              const max = extra.maxQuantity ?? null;
              const reachedMax = max !== null && qty >= max;

              return (
                <li
                  key={extra.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-black">
                      {extra.name}
                    </p>
                    <p className="text-xs text-neutral-500">
                      + ${extra.price.toLocaleString("es-CO")}
                      {max !== null && ` · Máx. ${max}`}
                    </p>
                  </div>

                  <div className="inline-flex shrink-0 items-center rounded-lg border border-neutral-300 bg-white">
                    <button
                      type="button"
                      disabled={qty === 0}
                      onClick={() => handleChangeQuantity(extra, -1)}
                      aria-label={`Quitar ${extra.name}`}
                      className="inline-flex size-8 cursor-pointer items-center justify-center text-sm font-semibold text-black hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      -
                    </button>
                    <span className="min-w-7 text-center text-xs font-semibold text-black">
                      {qty}
                    </span>
                    <button
                      type="button"
                      disabled={reachedMax}
                      onClick={() => handleChangeQuantity(extra, 1)}
                      aria-label={`Agregar ${extra.name}`}
                      className="inline-flex size-8 cursor-pointer items-center justify-center text-sm font-semibold text-black hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {subtotal.products.length > 0 && (
        <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-black">
            Adicionales seleccionados
          </p>

          <ul className="space-y-1.5">
            {subtotal.products.map((item, index) => (
              <li
                key={`${item.name}-${index}`}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <span className="truncate text-neutral-700">{item.name}</span>
                <span className="shrink-0 font-medium text-black">
                  + ${item.value.toLocaleString("es-CO")}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-neutral-200 pt-2.5 text-sm font-bold text-black">
            <span>Valor total a pagar</span>
            <span>${totalValue.toLocaleString("es-CO")}</span>
          </div>
        </div>
      )}
      <div className="border-t border-neutral-200 pt-4">
        <Button
          type="button"
          variant="normal"
          label="Agregar al carrito"
          icon={<PlusIcon />}
          fullWidth
          onClick={newOrder}
        />
      </div>
    </div>
  );
}

export default ProductDetail;
