import { z } from "zod";

export const initialDataStoreSchema = z.object({
  nameStore: z
    .string()
    .trim()
    .min(2, "Ingresa el nombre del negocio o comercio"),
  address: z.string().trim().optional(),
  indications: z.string().trim().optional(),
  logo: z
    .custom<File | null>((val) => val === null || val instanceof File)
    .optional(),
});

export type InitialDataStoreFormValues = z.infer<typeof initialDataStoreSchema>;
