"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/forms/Button";
import { useCart } from "../context/CartContext";
import {buildWhatsappOrderUrl} from '../utils/whatsapp'
export interface PublicStoreShellProps {
  slug: string;
  storeName: string;
  logoUrl?: string;
  productsCount: number;
  children: ReactNode;
  whatsapp?:string
}

function StoreFallbackIcon() {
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
      className="size-4 text-black"
    >
      <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <path d="M2 7h20" />
    </svg>
  );
}

function ProductsIcon() {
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
      className="size-5"
    >
      <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
      <path d="M12 22V12" />
      <polyline points="3.29 7 12 12 20.71 7" />
    </svg>
  );
}

function CartIcon() {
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
      className="size-5"
    >
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
  );
}

function InfoIcon() {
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
      className="size-5"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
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

export function PublicStoreShell({
  slug,
  storeName,
  logoUrl,
  productsCount,
  children,
   whatsapp
}: PublicStoreShellProps) {
  const pathname = usePathname();
  const {
    items,
    removeItem,
    clearCart,
    totalItems,
    totalAmount,
    isCartOpen,
    openCart,
    closeCart,
  } = useCart();

  const productsHref = `/stores/${slug}`;
  const infoHref = `/stores/${slug}/info`;
  const isProductsActive = pathname === productsHref;
  const isInfoActive = pathname === infoHref;


  const whatsappUrl = buildWhatsappOrderUrl({
    phone: whatsapp,
    storeName,
    items,
    totalAmount,
  });

  function handleSendWhatsApp() {
    if (!whatsappUrl) return;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Topbar móvil fijo al hacer scroll */}
      <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-neutral-200 bg-white/95 px-4 py-3 backdrop-blur md:hidden">
        <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoUrl}
              alt={`Logo de ${storeName}`}
              className="size-full object-cover"
            />
          ) : (
            <StoreFallbackIcon />
          )}
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-base font-bold tracking-tight text-black">
            {storeName}
          </h1>
          <p className="text-[11px] text-neutral-500">
            {productsCount}{" "}
            {productsCount === 1 ? "producto" : "productos"}
          </p>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col px-4 pb-24 pt-6 sm:px-6 md:py-10">
        {/* Cabecera escritorio */}
        <header className="hidden items-center justify-between gap-4 border-b border-neutral-200 pb-6 md:flex">
          <div className="flex items-center gap-4">
            <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50">
              {logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logoUrl}
                  alt={`Logo de ${storeName}`}
                  className="size-full object-cover"
                />
              ) : (
                <StoreFallbackIcon />
              )}
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-black">
                {storeName}
              </h1>
              <p className="mt-1 text-sm text-neutral-600">
                {productsCount}{" "}
                {productsCount === 1
                  ? "producto disponible"
                  : "productos disponibles"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <nav aria-label="Navegación de tienda" className="flex items-center gap-2">
              <Link
                href={productsHref}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isProductsActive
                    ? "bg-neutral-100 text-black"
                    : "text-neutral-600 hover:bg-neutral-50 hover:text-black"
                }`}
              >
                Productos
              </Link>
              <Link
                href={infoHref}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isInfoActive
                    ? "bg-neutral-100 text-black"
                    : "text-neutral-600 hover:bg-neutral-50 hover:text-black"
                }`}
              >
                Negocio
              </Link>
            </nav>

            <Button
              type="button"
              variant="normal"
              label={`Carrito (${totalItems})`}
              icon={<CartIcon />}
              onClick={openCart}
            />
          </div>
        </header>

        <main>{children}</main>
      </div>

      {/* Bottom Navigation Bar fija en móvil */}
      <nav
        aria-label="Menú inferior"
        className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-3 border-t border-neutral-200 bg-white md:hidden"
      >
        <Link
          href={productsHref}
          aria-current={isProductsActive ? "page" : undefined}
          className={`flex flex-col items-center justify-center gap-1 text-xs font-medium ${
            isProductsActive ? "text-black" : "text-neutral-500"
          }`}
        >
          <ProductsIcon />
          <span>Productos</span>
        </Link>

        <button
          type="button"
          onClick={openCart}
          className="relative flex cursor-pointer flex-col items-center justify-center gap-1 text-xs font-medium text-neutral-700"
        >
          <div className="relative">
            <CartIcon />
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-1.5 inline-flex min-w-4 items-center justify-center rounded-full bg-[#000000] px-1 text-[10px] font-bold text-[#ffffff]">
                {totalItems}
              </span>
            )}
          </div>
          <span>Carrito</span>
        </button>

        <Link
          href={infoHref}
          aria-current={isInfoActive ? "page" : undefined}
          className={`flex flex-col items-center justify-center gap-1 text-xs font-medium ${
            isInfoActive ? "text-black" : "text-neutral-500"
          }`}
        >
          <InfoIcon />
          <span>Negocio</span>
        </Link>
      </nav>

      {/* Drawer compartido del carrito */}
      <Drawer
        isOpen={isCartOpen}
        title="Tu carrito"
        description={
          totalItems === 0
            ? "Aún no has agregado productos."
            : `${totalItems} ${totalItems === 1 ? "producto" : "productos"} en tu pedido`
        }
        showCloseIcon
        onClose={closeCart}
      >
        {items.length === 0 ? (
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-center">
            <p className="text-sm font-medium text-black">
              Tu carrito está vacío
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Selecciona cualquier producto del catálogo para agregarlo aquí.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="rounded-xl border border-neutral-200 bg-white p-4"
                >
                  <div className="flex items-start gap-3">
                    {item.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.imageUrl}
                        alt={item.nameProduct}
                        className="size-16 shrink-0 rounded-lg border border-neutral-200 object-cover"
                      />
                    ) : (
                      <div className="flex size-16 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-100 text-[11px] font-medium text-neutral-400">
                        Sin foto
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-black">
                        {item.nameProduct}
                      </p>
                      {item.description && (
                        <p className="mt-0.5 line-clamp-2 text-xs text-neutral-500">
                          {item.description}
                        </p>
                      )}
                      {item.additionals.length > 0 && (
                        <ul className="mt-1.5 space-y-0.5 text-xs text-neutral-600">
                          {item.additionals.map((extra) => (
                            <li key={extra.id}>
                              • {extra.quantity}x {extra.name} (+ $
                              {(extra.price * extra.quantity).toLocaleString(
                                "es-CO"
                              )}
                              )
                            </li>
                          ))}
                        </ul>
                      )}
                      <p className="mt-2 text-sm font-bold text-black">
                        ${item.totalValue.toLocaleString("es-CO")}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Quitar ${item.nameProduct}`}
                      className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-black"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-3 border-t border-neutral-200 pt-4">
              <div className="flex items-center justify-between text-base font-bold text-black">
                <span>Total del pedido</span>
                <span>${totalAmount.toLocaleString("es-CO")}</span>
              </div>

              {!whatsapp && (
                <p className="text-xs text-neutral-500">
                  Este comercio aún no ha configurado su número de WhatsApp.
                </p>
              )}

              <div className="flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  label="Vaciar"
                  onClick={clearCart}
                />
                <Button
                  type="button"
                  variant="normal"
                  label="Enviar pedido por WhatsApp"
                  disabled={!whatsappUrl}
                  onClick={handleSendWhatsApp}
                />
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}

export default PublicStoreShell;
