import { FormSchema } from "../zod_schema/Schema";
import type { FormData } from "../zod_schema/Schema";
export const ValidateStep = (
  step: number,
  data: Partial<FormData>
): string | null => {
  if (step === 1) {
    const result = FormSchema.pick({ file: true }).safeParse(data);
    return result.success ? null : result.error.issues[0].message;
  }

  if (step === 2) {
    const result = FormSchema.pick({ description: true }).safeParse(data);
    return result.success ? null : result.error.issues[0].message;
  }

  return null;
};