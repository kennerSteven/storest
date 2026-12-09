"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { updateInfoStore } from "@/actions/store.info.actions";
import { useFormSchema } from "@/components/hooks/useFormSchema";
import { useOpen } from "@/components/hooks/useOpen";
import { uploadImg } from "@/lib/storage";
import {
  businessInfoSchema,
  type BusinessInfoFormValues,
  type DayScheduleValues,
  type SocialLinkValues,
} from "@/schemas";
import type { InitialBusinessStoreData } from "../../types/personalizeStore.types";

const MAX_ADDRESSES = 3;

const DEFAULT_DAYS: DayScheduleValues[] = [
  { key: "monday", label: "Lunes", enabled: false, allDay: false, openTime: "08:00", closeTime: "18:00" },
  { key: "tuesday", label: "Martes", enabled: false, allDay: false, openTime: "08:00", closeTime: "18:00" },
  { key: "wednesday", label: "Miércoles", enabled: false, allDay: false, openTime: "08:00", closeTime: "18:00" },
  { key: "thursday", label: "Jueves", enabled: false, allDay: false, openTime: "08:00", closeTime: "18:00" },
  { key: "friday", label: "Viernes", enabled: false, allDay: false, openTime: "08:00", closeTime: "18:00" },
  { key: "saturday", label: "Sábado", enabled: false, allDay: false, openTime: "09:00", closeTime: "20:00" },
  { key: "sunday", label: "Domingo", enabled: false, allDay: false, openTime: "09:00", closeTime: "18:00" },
];

export type SocialPlatform = SocialLinkValues["platform"];

export interface SocialNetworkState {
  platform: SocialPlatform;
  label: string;
  enabled: boolean;
  url: string;
}

const DEFAULT_SOCIALS: Omit<SocialNetworkState, "enabled" | "url">[] = [
  { platform: "facebook", label: "Facebook" },
  { platform: "instagram", label: "Instagram" },
  { platform: "tiktok", label: "TikTok" },
  { platform: "website", label: "Página web" },
];

export const DEFAULT_PAYMENT_METHODS = [
  "Tarjeta débito/crédito",
  "Efectivo",
  "Llave",
];

function buildInitialAddresses(store: InitialBusinessStoreData): string[] {
  if (store.addresses && store.addresses.length > 0) {
    return store.addresses.slice(0, MAX_ADDRESSES);
  }
  if (store.address && store.address.trim()) {
    return [store.address];
  }
  return [""];
}

function buildInitialSchedule(store: InitialBusinessStoreData): DayScheduleValues[] {
  const saved = store.schedule ?? [];
  return DEFAULT_DAYS.map((day) => {
    const match = saved.find((item) => item.key === day.key);
    return match ? { ...day, ...match } : day;
  });
}

function buildInitialSocials(
  store: InitialBusinessStoreData
): SocialNetworkState[] {
  const saved = store.socialLinks ?? [];
  return DEFAULT_SOCIALS.map((net) => {
    const match = saved.find((item) => item.platform === net.platform);
    return {
      ...net,
      enabled: Boolean(match),
      url: match?.url ?? "",
    };
  });
}

function buildInitialAvailablePayments(store: InitialBusinessStoreData): string[] {
  const saved = store.paymentMethods ?? [];
  const custom = saved.filter(
    (method) => !DEFAULT_PAYMENT_METHODS.includes(method)
  );
  return [...DEFAULT_PAYMENT_METHODS, ...custom];
}

export function useBusinessForm(initialStore: InitialBusinessStoreData) {
  const params = useParams<{ storeName: string }>();
  const slug = decodeURIComponent(params.storeName ?? initialStore.slug);

  const { register, handleSubmit, setValue, errors, isSubmitting } =
    useFormSchema<BusinessInfoFormValues>(businessInfoSchema);

  // Precargar campos simples del paso 1 o guardados previamente
  useEffect(() => {
    setValue("nameStore", initialStore.nameStore);
    setValue("description", initialStore.description ?? "");
    setValue("whatsapp", initialStore.whatsapp ?? "");
  }, [
    initialStore.nameStore,
    initialStore.description,
    initialStore.whatsapp,
    setValue,
  ]);

  // Logo nuevo opcional
  const [logoFile, setLogoFile] = useState<File | null>(null);

  // 1. Direcciones / sucursales (hasta 3)
  const [addresses, setAddresses] = useState<string[]>(() =>
    buildInitialAddresses(initialStore)
  );

  function handleAddressChange(index: number, value: string) {
    setAddresses((prev) => prev.map((item, i) => (i === index ? value : item)));
  }

  function handleAddAddress() {
    if (addresses.length >= MAX_ADDRESSES) return;
    setAddresses((prev) => [...prev, ""]);
  }

  function handleRemoveAddress(index: number) {
    if (addresses.length <= 1) return;
    setAddresses((prev) => prev.filter((_, i) => i !== index));
  }

  // 2. Días y horarios de atención (cards clickeables + 24/7)
  const [schedule, setSchedule] = useState<DayScheduleValues[]>(() =>
    buildInitialSchedule(initialStore)
  );

  function handleToggleDay(key: string) {
    setSchedule((prev) =>
      prev.map((day) =>
        day.key === key ? { ...day, enabled: !day.enabled } : day
      )
    );
  }

  function handleToggleAllDay(key: string, allDay: boolean) {
    setSchedule((prev) =>
      prev.map((day) => (day.key === key ? { ...day, allDay } : day))
    );
  }

  function handleTimeChange(
    key: string,
    field: "openTime" | "closeTime",
    value: string
  ) {
    setSchedule((prev) =>
      prev.map((day) => (day.key === key ? { ...day, [field]: value } : day))
    );
  }

  // 3. Redes sociales (cards precargadas)
  const [socials, setSocials] = useState<SocialNetworkState[]>(() =>
    buildInitialSocials(initialStore)
  );

  function handleToggleSocial(platform: SocialPlatform) {
    setSocials((prev) =>
      prev.map((item) =>
        item.platform === platform ? { ...item, enabled: !item.enabled } : item
      )
    );
  }

  function handleSocialUrlChange(platform: SocialPlatform, url: string) {
    setSocials((prev) =>
      prev.map((item) =>
        item.platform === platform ? { ...item, url } : item
      )
    );
  }

  // 4. Métodos de pago + modal para crear uno personalizado
  const [availablePayments, setAvailablePayments] = useState<string[]>(() =>
    buildInitialAvailablePayments(initialStore)
  );
  const [selectedPayments, setSelectedPayments] = useState<string[]>(
    () => initialStore.paymentMethods ?? ["Efectivo"]
  );
  const {
    isOpen: isPaymentModalOpen,
    open: openPaymentModal,
    close: closePaymentModal,
  } = useOpen(false);
  const [customPaymentName, setCustomPaymentName] = useState("");
  const [customPaymentError, setCustomPaymentError] = useState<string | null>(
    null
  );

  function handleTogglePayment(method: string) {
    setSelectedPayments((prev) =>
      prev.includes(method)
        ? prev.filter((item) => item !== method)
        : [...prev, method]
    );
  }

  function handleOpenPaymentModal() {
    setCustomPaymentName("");
    setCustomPaymentError(null);
    openPaymentModal();
  }

  function handleCreateCustomPayment() {
    const trimmed = customPaymentName.trim();
    if (!trimmed) {
      setCustomPaymentError("Ingresa el nombre del método de pago");
      return;
    }

    const exists = availablePayments.some(
      (item) => item.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      setCustomPaymentError("Ese método de pago ya existe");
      return;
    }

    setAvailablePayments((prev) => [...prev, trimmed]);
    setSelectedPayments((prev) => [...prev, trimmed]);
    setCustomPaymentName("");
    setCustomPaymentError(null);
    closePaymentModal();
  }

  // 5. Guardar (updateDoc via updateInfoStore)
  const [savedNotice, setSavedNotice] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  async function onSubmit(data: BusinessInfoFormValues) {
    setServerError(null);
    setSavedNotice(false);

    try {
      let logoUrl = initialStore.logoUrl ?? "";
      if (logoFile) {
        logoUrl = await uploadImg(logoFile, `stores/${slug}/logo`, 400);
      }

      const activeSocials: SocialLinkValues[] = socials
        .filter((item) => item.enabled && item.url.trim().length > 0)
        .map(({ platform, label, url }) => ({
          platform,
          label,
          url: url.trim(),
        }));

      const result = await updateInfoStore({
        slug,
        nameStore: data.nameStore,
        description: data.description ?? "",
        whatsapp: data.whatsapp ?? "",
        logoUrl,
        addresses: addresses.map((a) => a.trim()).filter(Boolean),
        schedule: schedule.filter((day) => day.enabled),
        socialLinks: activeSocials,
        paymentMethods: selectedPayments,
      });

      if (!result.ok) {
        setServerError(result.error);
        return;
      }

      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "No se pudo actualizar la información del negocio"
      );
    }
  }

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    isSubmitting,
    savedNotice,
    serverError,
    initialLogoUrl: initialStore.logoUrl,
    setLogoFile,
    addresses,
    canAddMoreAddresses: addresses.length < MAX_ADDRESSES,
    handleAddressChange,
    handleAddAddress,
    handleRemoveAddress,
    schedule,
    handleToggleDay,
    handleToggleAllDay,
    handleTimeChange,
    socials,
    handleToggleSocial,
    handleSocialUrlChange,
    availablePayments,
    selectedPayments,
    handleTogglePayment,
    isPaymentModalOpen,
    handleOpenPaymentModal,
    closePaymentModal,
    customPaymentName,
    setCustomPaymentName,
    customPaymentError,
    handleCreateCustomPayment,
  };
}

export default useBusinessForm;
