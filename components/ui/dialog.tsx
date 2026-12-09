"use client";

import { useId, type ReactNode } from "react";
import { Button } from "@/components/ui/forms/Button";

export interface DialogActionButton {
  label: string;
  onClick: () => void;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface DialogProps {
  isOpen: boolean;
  title: string;
  description?: string;
  showCloseIcon?: boolean;
  closeIcon?: ReactNode;
  onClose?: () => void;
  primaryAction?: DialogActionButton;
  cancelAction?: DialogActionButton;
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

export function Dialog({
  isOpen,
  title,
  description,
  showCloseIcon = false,
  closeIcon,
  onClose,
  primaryAction,
  cancelAction,
  children,
}: DialogProps) {
  const titleId = useId();
  const descriptionId = useId();

  if (!isOpen) return null;

  const hasActions = Boolean(cancelAction || primaryAction);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-6 text-black shadow-xl"
      >
        {/* Cabecera */}
        <div className="flex items-start justify-between gap-4">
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

        {/* Contenido dinámico */}
        {children && <div className="mt-4">{children}</div>}

        {/* Botones de acción opcionales abajo a la derecha */}
        {hasActions && (
          <div className="mt-6 flex items-center justify-end gap-3">
            {cancelAction && (
              <Button
                type="button"
                variant="outline"
                label={cancelAction.label}
                icon={cancelAction.icon}
                disabled={cancelAction.disabled}
                onClick={cancelAction.onClick}
              />
            )}
            {primaryAction && (
              <Button
                type="button"
                variant="normal"
                label={primaryAction.label}
                icon={primaryAction.icon}
                disabled={primaryAction.disabled}
                onClick={primaryAction.onClick}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dialog;
