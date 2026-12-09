import type { ReactNode } from "react";
import Image from "next/image";

const NOTES = [
  {
    title: "Catálogo con enlace propio",
    description: "Comparte tu tienda con logo y descripción en segundos.",
  },
  {
    title: "Productos y adicionales",
    description: "Administra fotos, precios, stock y opciones extra.",
  },
  {
    title: "Horarios y medios de pago",
    description: "Define tus días de atención, redes y métodos de pago.",
  },
  {
    title: "Pedidos directos a WhatsApp",
    description: "Tus clientes arman el carrito y te envían el pedido listo.",
  },
];

export interface AuthShellProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  children: ReactNode;
}

export function AuthShell({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  children,
}: AuthShellProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50/70 px-4 py-10 sm:px-6">
      <div className="grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.08)] lg:grid-cols-2">
        {/* Lado izquierdo: ilustración + notas minimalistas */}
        <div className="flex flex-col justify-between border-b border-neutral-200/70 bg-neutral-50/60 p-8 sm:p-10 lg:border-r lg:border-b-0">
          <div className="mx-auto w-full max-w-[230px]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={260}
              height={260}
              priority
              className="h-auto w-full object-contain"
            />
          </div>

          <div className="mt-6">
            <p className="text-[11px] font-medium uppercase tracking-widest text-neutral-400">
              Tu vitrina digital
            </p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-black">
              Todo lo que puedes hacer aquí
            </h2>

            <ul className="mt-4 space-y-3">
              {NOTES.map((note, index) => (
                <li key={note.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white text-[10px] font-semibold text-neutral-700">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-black">
                      {note.title}
                    </p>
                    <p className="text-xs leading-relaxed text-neutral-500">
                      {note.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lado derecho: formulario */}
        <div className="flex flex-col justify-center bg-white p-8 sm:p-10">
          <div className="mx-auto w-full max-w-sm">
            <h1 className="text-2xl font-bold tracking-tight text-black">
              {title}
            </h1>
            <p className="mt-1.5 mb-6 text-sm text-neutral-500">{subtitle}</p>
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
