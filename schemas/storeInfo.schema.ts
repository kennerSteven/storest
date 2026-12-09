import { z } from "zod";
import { storedProductSchema } from "./newProduct.schema";

export const dayScheduleSchema = z.object({
  key: z.string(),
  label: z.string(),
  enabled: z.boolean(),
  allDay: z.boolean(),
  openTime: z.string(),
  closeTime: z.string(),
});

export const socialLinkSchema = z.object({
  platform: z.enum(["facebook", "instagram", "tiktok", "website"]),
  label: z.string(),
  url: z.string().trim(),
});

// Schema maestro único del documento `stores/{slug}` en Firestore
export const storeSchema = z.object({
  ownerId: z.string().optional(),
  nameStore: z
    .string()
    .trim()
    .min(2, "Ingresa el nombre del negocio o comercio"),
  description: z
    .string()
    .trim()
    .max(300, "La descripción no puede superar los 300 caracteres")
    .optional(),
  address: z.string().trim().optional(),
  indications: z.string().trim().optional(),
  addresses: z
    .array(z.string().trim().min(3, "Ingresa una dirección válida"))
    .max(3, "Puedes agregar máximo 3 sucursales")
    .optional(),
  whatsapp: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^[+\d\s()-]{7,20}$/.test(val),
      "Ingresa un número de WhatsApp válido"
    ),
  schedule: z.array(dayScheduleSchema).optional(),
  socialLinks: z.array(socialLinkSchema).optional(),
  paymentMethods: z.array(z.string().trim().min(1)).optional(),
  logo: z
    .custom<File | null>((val) => val === null || val instanceof File)
    .optional(),
  logoUrl: z.string().optional(),
  products: z.array(storedProductSchema).optional(),
});

// Derivados del mismo schema maestro (sin duplicar definiciones)
export const initialDataStoreSchema = storeSchema.pick({
  nameStore: true,
  address: true,
  indications: true,
  logo: true,
  logoUrl: true,
});

export const businessInfoSchema = storeSchema.pick({
  nameStore: true,
  description: true,
  whatsapp: true,
});

export const updateStoreSchema = storeSchema.omit({ logo: true }).partial();

export type DayScheduleValues = z.infer<typeof dayScheduleSchema>;
export type SocialLinkValues = z.infer<typeof socialLinkSchema>;
export type StoreValues = z.infer<typeof storeSchema>;
export type InitialDataStoreFormValues = z.infer<typeof initialDataStoreSchema>;
export type BusinessInfoFormValues = z.infer<typeof businessInfoSchema>;
export type UpdateStoreValues = z.infer<typeof updateStoreSchema>;
