import { z } from "zod";

export const productExtraSchema = z.object({
  name: z.string().trim().min(1, "Ingresa el nombre del adicional"),
  price: z
    .string()
    .trim()
    .min(1, "Ingresa el precio")
    .refine(
      (val) => !Number.isNaN(Number(val)) && Number(val) >= 0,
      "Precio inválido"
    ),
});

export const newProductSchema = z.object({
  name: z.string().trim().min(2, "Ingresa el nombre del producto"),
  description: z.string().trim().optional(),
  price: z
    .string()
    .trim()
    .min(1, "Ingresa el precio del producto")
    .refine(
      (val) => !Number.isNaN(Number(val)) && Number(val) > 0,
      "Ingresa un precio mayor a 0"
    ),
  initialStock: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || (!Number.isNaN(Number(val)) && Number(val) >= 0),
      "Ingresa una cantidad válida"
    ),
  allowExtras: z.boolean().optional(),
  extras: z.array(productExtraSchema).optional(),
  image: z
    .custom<File | null>((val) => val === null || val instanceof File)
    .optional(),
});

export type ProductExtraValues = z.infer<typeof productExtraSchema>;
export type NewProductFormValues = z.infer<typeof newProductSchema>;

export const storedAdditionalFieldSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(1),
  price: z.number().min(0),
  maxQuantity: z.number().int().min(1).nullable().optional(),
});

export const storedProductSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(2),
  description: z.string().trim(),
  price: z.number().positive(),
  initialStock: z.number().min(0).nullable(),
  imageUrl: z.string().nullable(),
  allowExtras: z.boolean(),
  additionalFields: z.array(storedAdditionalFieldSchema),
  isAvailable: z.boolean(),
});

export type StoredAdditionalFieldValues = z.infer<
  typeof storedAdditionalFieldSchema
>;
export type StoredProductValues = z.infer<typeof storedProductSchema>;
