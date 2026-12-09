"use client";

import { useOpen } from "@/components/hooks/useOpen";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/forms/Button";
import { useCart } from "../context/CartContext";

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
    >
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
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

export function CartDrawerButton() {
  const { isOpen, open, close } = useOpen(false);
  const { items, removeItem, clearCart, totalItems, totalAmount } = useCart();

  return (
    <>
      <Button
        type="button"
        variant="normal"
        label={`Carrito (${totalItems})`}
        icon={<CartIcon />}
        onClick={open}
      />

      <Drawer
        isOpen={isOpen}
        title="Tu carrito"
        description={
          totalItems === 0
            ? "Aún no has agregado productos."
            : `${totalItems} ${totalItems === 1 ? "producto" : "productos"} en tu pedido`
        }
        showCloseIcon
        onClose={close}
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

              <div className="flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  label="Vaciar"
                  onClick={clearCart}
                />
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </>
  );
}

export default CartDrawerButton;
