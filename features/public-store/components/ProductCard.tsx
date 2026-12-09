"use client";

import { Button } from "@/components/ui/forms/Button";
import type { StoredProductValues } from "@/schemas";

export interface PublicProductCardProps {
  product: StoredProductValues;
  onSelect?: (product: StoredProductValues) => void;
}

function ImagePlaceholderIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-8 text-neutral-400"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  );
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

export function ProductCard({ product, onSelect }: PublicProductCardProps) {
  const hasExtras = product.additionalFields.length > 0;

  return (
    <article onClick={()=>onSelect?.(product)} className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-shadow duration-150 hover:shadow-md">
      {/* Imagen */}
      <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-neutral-200 bg-neutral-100">
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        ) : (
          <ImagePlaceholderIcon />
        )}
      </div>

      {/* Información */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold tracking-tight text-black">
            {product.name}
          </h3>
          {hasExtras && (
            <span className="shrink-0 rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[11px] font-medium text-neutral-700">
              Personalizable
            </span>
          )}
        </div>

        <p className="mt-1.5 line-clamp-2 min-h-10 text-sm leading-relaxed text-neutral-600">
          {product.description || "Sin descripción"}
        </p>

        {/* Pie: precio + botón agregar */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-neutral-100 pt-4">
          <p className="text-lg font-bold tracking-tight text-black">
            ${product.price.toLocaleString("es-CO")}
          </p>

        </div>
      </div>
    </article>
  );
}

export default ProductCard;