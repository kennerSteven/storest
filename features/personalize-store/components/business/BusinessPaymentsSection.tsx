"use client";

import type { ReactNode } from "react";
import { Dialog } from "@/components/ui/dialog";
import { SelectableCard } from "@/components/ui/SelectableCard";
import { Input } from "@/components/ui/forms/Input";

export interface BusinessPaymentsSectionProps {
  availablePayments: string[];
  selectedPayments: string[];
  onTogglePayment: (method: string) => void;
  isPaymentModalOpen: boolean;
  onOpenPaymentModal: () => void;
  onClosePaymentModal: () => void;
  customPaymentName: string;
  onCustomPaymentNameChange: (value: string) => void;
  customPaymentError: string | null;
  onCreateCustomPayment: () => void;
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
      aria-hidden="true"
      className="size-4"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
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
      className="size-4 shrink-0 text-neutral-600"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

function getPaymentIcon(method: string): ReactNode {
  const normalized = method.toLowerCase();

  if (normalized.includes("tarjeta")) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
      >
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <line x1="2" x2="22" y1="10" y2="10" />
      </svg>
    );
  }

  if (normalized.includes("efectivo")) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
      >
        <rect width="20" height="12" x="2" y="6" rx="2" />
        <circle cx="12" cy="12" r="2" />
        <path d="M6 12h.01M18 12h.01" />
      </svg>
    );
  }

  if (normalized.includes("llave")) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
      >
        <path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" />
        <path d="m21 2-9.6 9.6" />
        <circle cx="7.5" cy="15.5" r="5.5" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </svg>
  );
}

export function BusinessPaymentsSection({
  availablePayments,
  selectedPayments,
  onTogglePayment,
  isPaymentModalOpen,
  onOpenPaymentModal,
  onClosePaymentModal,
  customPaymentName,
  onCustomPaymentNameChange,
  customPaymentError,
  onCreateCustomPayment,
}: BusinessPaymentsSectionProps) {
  return (
    <>
      <div className="space-y-4 border-t border-neutral-200 pt-6">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Medios de pago
          </h2>
          <div className="mt-2 flex items-start gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs text-neutral-600">
            <InfoIcon />
            <p>
              Esta sección es únicamente <strong>informativa</strong> para que
              tus clientes sepan con qué medios pueden pagar; no procesa cobros
              dentro de la aplicación.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {availablePayments.map((method) => (
            <SelectableCard
              key={method}
              label={method}
              selected={selectedPayments.includes(method)}
              icon={getPaymentIcon(method)}
              onClick={() => onTogglePayment(method)}
            />
          ))}

          <button
            type="button"
            onClick={onOpenPaymentModal}
            className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-neutral-300 bg-white px-4 py-3 text-sm font-medium text-neutral-700 transition-colors duration-150 motion-reduce:transition-none hover:border-black hover:bg-neutral-50 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            <PlusIcon />
            <span>Agregar método</span>
          </button>
        </div>
      </div>

      <Dialog
        isOpen={isPaymentModalOpen}
        title="Nuevo método de pago"
        description="Agrega un medio de pago informativo para mostrar en tu carta."
        showCloseIcon
        onClose={onClosePaymentModal}
        cancelAction={{ label: "Cancelar", onClick: onClosePaymentModal }}
        primaryAction={{
          label: "Agregar",
          onClick: onCreateCustomPayment,
          icon: <PlusIcon />,
        }}
      >
        <Input
          label="Nombre del método de pago"
          placeholder="Ej. Nequi, Daviplata, Transferencia"
          value={customPaymentName}
          onChange={(e) => onCustomPaymentNameChange(e.target.value)}
          error={customPaymentError ?? undefined}
        />
      </Dialog>
    </>
  );
}
