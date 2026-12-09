import type { ReactNode } from "react";
import type { DayScheduleValues, SocialLinkValues } from "@/schemas";

export interface InfoStoreProps {
  store: {
    nameStore: string;
    description?: string;
    address?: string;
    addresses?: string[];
    indications?: string;
    whatsapp?: string;
    logoUrl?: string;
    schedule?: DayScheduleValues[];
    socialLinks?: SocialLinkValues[];
    paymentMethods?: string[];
  };
}

function MapPinIcon() {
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
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon() {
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
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function PhoneIcon() {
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
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WalletIcon() {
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
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </svg>
  );
}

function ShareIcon() {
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
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

function ExternalArrowIcon() {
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
      className="size-3.5 text-neutral-400"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function getSocialIcon(platform: SocialLinkValues["platform"]): ReactNode {
  switch (platform) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-4">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-4">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-4">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    default:
      return <ShareIcon />;
  }
}

function getPaymentIcon(method: string): ReactNode {
  const normalized = method.toLowerCase();
  if (normalized.includes("tarjeta")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-3.5">
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <line x1="2" x2="22" y1="10" y2="10" />
      </svg>
    );
  }
  if (normalized.includes("efectivo")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-3.5">
        <rect width="20" height="12" x="2" y="6" rx="2" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    );
  }
  if (normalized.includes("llave")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-3.5">
        <path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" />
        <path d="m21 2-9.6 9.6" />
        <circle cx="7.5" cy="15.5" r="5.5" />
      </svg>
    );
  }
  return <WalletIcon />;
}

export function InfoStore({ store }: InfoStoreProps) {
  const addresses =
    store.addresses && store.addresses.length > 0
      ? store.addresses
      : store.address
        ? [store.address]
        : [];
  const schedule = store.schedule ?? [];
  const paymentMethods = store.paymentMethods ?? [];
  const socialLinks = store.socialLinks ?? [];
  const cleanWhatsapp = store.whatsapp?.replace(/[^\d]/g, "") ?? "";

  return (
    <section className="mt-6 space-y-5">
      {/* Cabecera: descripción + botón directo de WhatsApp */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Sobre nosotros
          </p>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-neutral-700">
            {store.description ||
              "Conoce nuestras sedes, horarios de atención, medios de pago y canales de contacto."}
          </p>
        </div>

        {store.whatsapp && cleanWhatsapp && (
          <a
            href={`https://wa.me/${cleanWhatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#000000] px-4 py-2.5 text-sm font-medium text-[#ffffff] transition-colors hover:bg-[#262626]"
          >
            <PhoneIcon />
            <span>WhatsApp · {store.whatsapp}</span>
          </a>
        )}
      </div>

      {/* Grid asimétrico equilibrado */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Columna izquierda: Horarios */}
        <article className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2.5 pb-4">
            <span className="inline-flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50">
              <ClockIcon />
            </span>
            <h2 className="text-sm font-semibold tracking-tight text-black">
              Horarios de atención
            </h2>
          </div>

          {schedule.length > 0 ? (
            <ul className="divide-y divide-neutral-100 border-t border-neutral-100">
              {schedule.map((day) => (
                <li
                  key={day.key}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <span className="font-medium text-black">{day.label}</span>
                  <span className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700">
                    {day.allDay ? "24/7" : `${day.openTime} - ${day.closeTime}`}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="border-t border-neutral-100 pt-4 text-sm text-neutral-500">
              Sin horarios registrados.
            </p>
          )}
        </article>

        {/* Columna derecha apilada: Ubicación + Medios de pago + Redes */}
        <div className="space-y-5">
          <article className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2.5 pb-3">
              <span className="inline-flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50">
                <MapPinIcon />
              </span>
              <h2 className="text-sm font-semibold tracking-tight text-black">
                Ubicación y sucursales
              </h2>
            </div>

            {addresses.length > 0 ? (
              <ul className="mt-2 space-y-2">
                {addresses.map((addr, index) => (
                  <li
                    key={`${addr}-${index}`}
                    className="flex items-center gap-2.5 rounded-xl border border-neutral-200 bg-neutral-50/60 px-3 py-2.5 text-sm text-black"
                  >
                    <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-black text-[11px] font-semibold text-white">
                      {index + 1}
                    </span>
                    <span>{addr}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-neutral-500">
                Sin dirección registrada.
              </p>
            )}

            {store.indications && (
              <p className="mt-3 text-xs text-neutral-600">
                <strong className="text-black">Referencia:</strong>{" "}
                {store.indications}
              </p>
            )}
          </article>

          <article className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2.5 pb-3">
              <span className="inline-flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50">
                <WalletIcon />
              </span>
              <h2 className="text-sm font-semibold tracking-tight text-black">
                Medios de pago
              </h2>
            </div>

            {paymentMethods.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {paymentMethods.map((method) => (
                  <span
                    key={method}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-black"
                  >
                    {getPaymentIcon(method)}
                    <span>{method}</span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-neutral-500">
                Sin medios de pago registrados.
              </p>
            )}
          </article>

          {socialLinks.length > 0 && (
            <article className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
              <div className="flex items-center gap-2.5 pb-3">
                <span className="inline-flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50">
                  <ShareIcon />
                </span>
                <h2 className="text-sm font-semibold tracking-tight text-black">
                  Redes y web
                </h2>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-neutral-50/70 px-3 py-2 text-xs font-medium text-black transition-colors hover:border-black hover:bg-neutral-100"
                  >
                    <span className="flex items-center gap-2 truncate">
                      {getSocialIcon(social.platform)}
                      <span className="truncate">{social.label}</span>
                    </span>
                    <ExternalArrowIcon />
                  </a>
                ))}
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

export default InfoStore;
