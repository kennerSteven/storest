"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type {
  StoreTab,
  StoreTopbarProps,
} from "../types/personalizeStore.types";

function StoreLogoFallbackIcon() {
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
      <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
      <path d="M2 7h20" />
    </svg>
  );
}

export function StoreTopbar({ slug, storeName, logoUrl }: StoreTopbarProps) {
  const pathname = usePathname();
  const basePath = `/stores/personalize/${slug}`;

  const tabs: StoreTab[] = [
    { label: "Productos", href: basePath },
    { label: "Negocio", href: `${basePath}/business` },
  ];

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-3.5 shadow-sm">
      {/* Izquierda: pestañas de navegación */}
      <nav aria-label="Secciones del comercio" className="flex items-center gap-2">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "rounded-lg bg-[#000000] px-3.5 py-2 text-sm font-medium text-[#ffffff] transition-colors duration-150 motion-reduce:transition-none"
                  : "rounded-lg px-3.5 py-2 text-sm font-medium text-neutral-600 transition-colors duration-150 motion-reduce:transition-none hover:bg-neutral-100 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              }
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      {/* Derecha: nombre del negocio + pequeño contenedor de logo */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold tracking-tight text-black">
          {storeName}
        </span>

        <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoUrl}
              alt={`Logo de ${storeName}`}
              className="size-full object-cover"
            />
          ) : (
            <StoreLogoFallbackIcon />
          )}
        </div>
      </div>
    </header>
  );
}

export default StoreTopbar;
