"use client";

import Image from "next/image";
import { PropagateLoader } from "react-spinners";

export interface InitialDataStoreLoadingProps {
  storeName?: string;
}

export function InitialDataStoreLoading({
  storeName,
}: InitialDataStoreLoadingProps) {
  return (
    <section
      aria-live="polite"
      className="flex w-full max-w-lg flex-col items-center px-8 py-10 text-center"
    >
      <Image
        src="/images/customer-survey-rafiki.svg"
        alt="Preparando tu comercio"
        width={200}
        height={200}
        className="w-full max-w-[200px]"
        priority
      />

      <p className="mt-4 text-xs font-medium uppercase tracking-wider text-neutral-500">
        Configurando tu espacio
      </p>
      <h2 className="mt-1 text-xl font-semibold tracking-tight text-black">
        {storeName
          ? `Preparando la carta de ${storeName}...`
          : "Preparando tu carta digital..."}
      </h2>
      <p className="mt-2 max-w-sm text-sm text-neutral-600">
        Estamos guardando la información inicial de tu negocio para llevarte a
        tu panel administrativo.
      </p>

      <div className="mt-8 flex h-8 items-center justify-center">
        <PropagateLoader color="#000000" size={22} speedMultiplier={0.9} />
      </div>
    </section>
  );
}

export default InitialDataStoreLoading;
