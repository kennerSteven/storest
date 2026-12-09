import Image from "next/image";

const FEATURES = [
  {
    title: "Catálogo digital en minutos",
    description:
      "Crea tu tienda con logo, descripción y enlace propio para compartirlo con tus clientes.",
  },
  {
    title: "Productos, precios y adicionales",
    description:
      "Administra tu menú con fotos, inventario y opciones adicionales personalizables.",
  },
  {
    title: "Horarios, redes y medios de pago",
    description:
      "Configura tus días de atención, canales de contacto y métodos de pago aceptados.",
  },
  {
    title: "Pedidos directos a tu WhatsApp",
    description:
      "Tus clientes arman su carrito desde el celular y te envían el pedido listo al chat.",
  },
];

export interface AuthShowcaseProps {
  imageSrc?: string;
  imageAlt?: string;
}

export function AuthShowcase({
  imageSrc = "/images/mobile-login-bro.svg",
  imageAlt = "Ilustración de acceso a tu tienda",
}: AuthShowcaseProps) {
  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
      <div className="mb-6 w-full max-w-sm self-center lg:self-start">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={380}
          height={380}
          priority
          className="h-auto w-full object-contain"
        />
      </div>

      <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
        Tu vitrina digital
      </p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-black">
        Todo lo que necesitas para vender por enlace
      </h2>

      <ul className="mt-5 grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-2">
        {FEATURES.map((item) => (
          <li
            key={item.title}
            className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5"
          >
            <p className="text-sm font-semibold text-black">{item.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-600">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
