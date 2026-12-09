"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";
import type { StoreTopbarProps } from "../types/personalizeStore.types";

interface SidebarNavItem {
  label: string;
  href: string;
  icon: ReactNode;
}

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
      className="size-5 text-black"
    >
      <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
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
      className="size-4 shrink-0"
    >
      <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
      <path d="M12 22V12" />
      <polyline points="3.29 7 12 12 20.71 7" />
    </svg>
  );
}

function BusinessIcon() {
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
      className="size-4 shrink-0"
    >
      <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <path d="M2 7h20" />
    </svg>
  );
}

function ExternalEyeIcon() {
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
      className="size-4 shrink-0"
    >
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function LogOutIcon() {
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
      className="size-4 shrink-0"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" x2="9" y1="12" y2="12" />
    </svg>
  );
}

export function StoreSidebar({ slug, storeName, logoUrl }: StoreTopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const basePath = `/stores/personalize/${slug}`;

  async function handleSignOut() {
    setIsSigningOut(true);
    try {
      await signOut();
      router.push("/login");
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  }

  const navItems: SidebarNavItem[] = [
    { label: "Productos", href: basePath, icon: <ProductsIcon /> },
    { label: "Negocio", href: `${basePath}/business`, icon: <BusinessIcon /> },
  ];

  return (
    <aside className="flex w-full flex-col rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm lg:sticky lg:top-6 lg:min-h-[calc(100vh-3rem)]">
      {/* Cabecera: imagen/logo arriba + nombre del negocio */}
      <div className="flex flex-col items-center border-b border-neutral-200 pb-5 text-center">
        <div className="flex size-16 items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50">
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

        <h2 className="mt-3 text-sm font-semibold tracking-tight text-black">
          {storeName}
        </h2>
        <p className="mt-0.5 text-xs text-neutral-500">Panel administrativo</p>
      </div>

      {/* Navegación vertical */}
      <nav aria-label="Secciones del comercio" className="mt-4 flex flex-col gap-1.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "flex items-center gap-2.5 rounded-xl bg-[#000000] px-3.5 py-2.5 text-sm font-medium text-[#ffffff] transition-colors duration-150 motion-reduce:transition-none"
                  : "flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-neutral-600 transition-colors duration-150 motion-reduce:transition-none hover:bg-neutral-100 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      {/* Botones inferiores: ver vista pública y cerrar sesión */}
      <div className="mt-6 space-y-2 border-t border-neutral-200 pt-4 lg:mt-auto">
        <Link
          href={`/stores/${slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-black bg-white px-3.5 py-2 text-sm font-medium text-black transition-colors duration-150 motion-reduce:transition-none hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
        >
          <ExternalEyeIcon />
          <span>Ver como usuario</span>
        </Link>

        <button
          type="button"
          onClick={handleSignOut}
          disabled={isSigningOut}
          className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-sm font-medium text-neutral-700 transition-colors duration-150 motion-reduce:transition-none hover:border-black hover:bg-neutral-100 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LogOutIcon />
          <span>{isSigningOut ? "Cerrando sesión..." : "Cerrar sesión"}</span>
        </button>
      </div>
    </aside>
  );
}

export default StoreSidebar;
