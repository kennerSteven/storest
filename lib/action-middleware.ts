import type { ZodType } from "zod";

export type ActionResult<TData = unknown> =
  | { ok: true; data: TData }
  | { ok: false; error: string };

export function withValidation<TInput, TOutput>(
  schema: ZodType<TInput, TInput>,
  handler: (data: TInput) => Promise<ActionResult<TOutput>>,
) {
  return async (input: TInput): Promise<ActionResult<TOutput>> => {
    const parsed = schema.safeParse(input);

    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid Data",
      };
    }

    try {
      return await handler(parsed.data);
    } catch (error) {
      return {
        ok: false,
        error:
          error instanceof Error ? error.message : "Unexpected server error",
      };
    }
  };
}
