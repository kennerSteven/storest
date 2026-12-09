"use client";

import { useId, type ReactNode } from "react";

export interface DrawerProps {
  isOpen: boolean;
  title: string;
  description?: string;
  showCloseIcon?: boolean;
  closeIcon?: ReactNode;
  onClose?: () => void;
  children?: ReactNode;
}

function DefaultCloseIcon() {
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
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function Drawer({
  isOpen,
  title,
  description,
  showCloseIcon = true,
  closeIcon,
  onClose,
  children,
}: DrawerProps) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-200 motion-reduce:transition-none ${
        isOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      {/* Fondo oscuro (scrim) */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50"
      />

      {/* Panel lateral que entra de derecha a izquierda */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={`relative z-10 flex h-full w-full max-w-lg flex-col border-l border-neutral-200 bg-white text-black shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Cabecera fija */}
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 px-6 py-5">
          <div>
            <h2 id={titleId} className="text-lg font-semibold tracking-tight">
              {title}
            </h2>
            {description && (
              <p
                id={descriptionId}
                className="mt-1 text-sm text-neutral-600"
              >
                {description}
              </p>
            )}
          </div>

          {showCloseIcon && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-neutral-600 transition-colors duration-150 motion-reduce:transition-none hover:bg-neutral-100 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              {closeIcon ?? <DefaultCloseIcon />}
            </button>
          )}
        </div>

        {/* Contenido dinámico con scroll interno */}
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
      </aside>
    </div>
  );
}

export default Drawer;
