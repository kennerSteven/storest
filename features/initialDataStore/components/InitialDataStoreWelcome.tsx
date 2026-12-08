"use client";

import Image from "next/image";
import { Button } from "@/components/ui/forms/Button";

export interface InitialDataStoreWelcomeProps {
  storeName?: string;
  continueLabel?: string;
  onContinue?: () => void;
}

function ArrowRightIcon() {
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
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

const STEPS = [
  {
    number: "01",
    title: "Configura tu comercio",
    description:
      "Completa tus datos iniciales. Luego, en tu panel administrativo podrás añadir productos con imágenes, precios, horarios de atención y métodos de pago.",
  },
  {
    number: "02",
    title: "Comparte tu enlace",
    description:
      "Cuando un cliente te escriba por WhatsApp o cualquier red, envíale el link de tu catálogo para que vea tu oferta de forma rápida.",
  },
  {
    number: "03",
    title: "Pedido directo al chat",
    description:
      "Tu cliente selecciona lo que desea (por ejemplo: 2 hamburguesas, 3 refrescos y 2 papas) y el mensaje se autocompleta en su chat de WhatsApp listo para enviártelo.",
  },
];

export function InitialDataStoreWelcome({
  storeName,
  continueLabel = "Continuar",
  onContinue,
}: InitialDataStoreWelcomeProps) {
  return (
    <section className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-2">
      {/* Lado izquierdo: título + texto centrado encima de la imagen */}
      <div className="flex flex-col items-center text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
          Bienvenido
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-black sm:text-3xl">
          {storeName
            ? `Prepara la carta digital de ${storeName}`
            : "Bienvenido a tu carta digital para recibir WhatsApps"}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-600">
          Centraliza la información de tu negocio en un enlace estático para que
          tus clientes armen su pedido en segundos, sin complicaciones.
        </p>

        <Image
          src="/images/location-review-cuate.svg"
          alt="Ubicación del comercio"
          width={420}
          height={420}
          className="mt-6 w-full max-w-sm"
          priority
        />
      </div>

      {/* Lado derecho: 3 tarjeticas + botón continuar */}
      <div className="w-full rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <ol className="mb-6 space-y-4">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="flex items-start gap-3.5 rounded-xl border border-neutral-200 p-4"
            >
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-black text-xs font-semibold text-white">
                {step.number}
              </span>
              <div>
                <h2 className="text-sm font-semibold text-black">
                  {step.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <Button
          type="button"
          variant="normal"
          label={continueLabel}
          icon={<ArrowRightIcon />}
          iconPosition="right"
          onClick={onContinue}
          fullWidth
        />
      </div>
    </section>
  );
}

export default InitialDataStoreWelcome;
