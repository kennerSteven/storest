"use client";

import { useOpen } from "@/components/hooks/useOpen";
import type { ProductItem } from "../types/personalizeStore.types";

export interface ProductCardProps {
  product: ProductItem;
  onDelete: (product: ProductItem) => void;
  onEdit?: (product: ProductItem) => void;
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

function MoreVerticalIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4"
    >
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="19" r="1" />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4"
    >
      <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
      <path d="m15 5 4 4" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4"
    >
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
  );
}

export function ProductCard({ product, onDelete, onEdit }: ProductCardProps) {
  const { isOpen: isMenuOpen, open: openMenu, close: closeMenu } = useOpen(false);
  const extrasCount = product.additionalFields.length;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
      {/* Imagen del producto + menú de 3 puntitos */}
      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-neutral-200 bg-neutral-100">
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

        <div className="absolute right-2.5 top-2.5">
          <button
            type="button"
            onClick={isMenuOpen ? closeMenu : openMenu}
            aria-label="Opciones del producto"
            aria-expanded={isMenuOpen}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white/90 text-black shadow-xs transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <MoreVerticalIcon />
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 z-10 mt-1.5 w-36 rounded-xl border border-neutral-200 bg-white p-1 shadow-lg">
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  onEdit?.(product);
                }}
                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-black transition-colors hover:bg-neutral-100"
              >
                <PencilIcon />
                <span>Editar</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  onDelete(product);
                }}
                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-black transition-colors hover:bg-neutral-100"
              >
                <TrashIcon />
                <span>Eliminar</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Cuerpo de la tarjeta */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold tracking-tight text-black">
          {product.name}
        </h3>

        <p className="mt-1.5 line-clamp-2 min-h-10 text-sm leading-relaxed text-neutral-600">
          {product.description || "Sin descripción"}
        </p>

        <p className="mt-3 text-lg font-bold tracking-tight text-black">
          ${product.price.toLocaleString("es-CO")}
        </p>

        {/* Chips de estado y adicionales */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-black">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-black"
            />
            Disponible
            {product.initialStock !== null && ` · ${product.initialStock} uds`}
          </span>

          {extrasCount > 0 && (
            <span className="inline-flex items-center rounded-lg border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700">
              {extrasCount} {extrasCount === 1 ? "adicional" : "adicionales"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
