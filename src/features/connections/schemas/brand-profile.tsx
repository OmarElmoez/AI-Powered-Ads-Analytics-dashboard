import z from "zod";

const decimalNumber = z
  .string()
  .min(1, "Please set a budget")
  .regex(/^[0-9,.]+$/, "Only numbers, commas, and periods are allowed")
  .refine((n) => !isNaN(Number(n.replace(/,/g, ""))), "Invalid number format")
  .refine(
    (n) => !/\.$/.test(n),
    "Period must be followed by at least one number",
  );

const decimalNumberNoCommas = z
  .string()
  .regex(/^$|^[0-9.]+$/, "Only numbers, and periods are allowed")
  .refine((n) => !isNaN(Number(n)), "Invalid number format")
  .refine(
    (n) => !/\.$/.test(n),
    "Period must be followed by at least one number",
  )
  .optional();

// Percentage 0–100, optional. Blank means "use the system default margin" and
// is omitted from the PATCH payload by the form (so it is not coerced to 0%).
const percentNumberNoCommas = z
  .string()
  .regex(/^$|^[0-9.]+$/, "Only numbers, and periods are allowed")
  .refine((n) => !isNaN(Number(n)), "Invalid number format")
  .refine(
    (n) => !/\.$/.test(n),
    "Period must be followed by at least one number",
  )
  .refine(
    (n) => n === "" || (Number(n) >= 0 && Number(n) <= 100),
    "Must be between 0 and 100",
  )
  .optional();

const brandProfileSchema = z.object({
  metaBudget: decimalNumber,
  googleBudget: decimalNumber,
  targetROAS: decimalNumberNoCommas,
  targetMER: decimalNumberNoCommas,
  targetCPA: decimalNumberNoCommas,
  marginPercent: percentNumberNoCommas,
});

export const getBrandProfileSchema = z.object({
  metaBudget: z.number(),
  googleBudget: z.number(),
  targetROAS: z.number(),
  targetMER: z.number(),
  targetCPA: z.number(),
  // Optional for forward/backward compatibility with backend deploy ordering.
  marginPercent: z.number().optional(),
  requiresMonthlyUpdate: z.boolean(),
});

export type brandProfileValues = z.input<typeof brandProfileSchema>;
export type brandProfileReceivedValues = z.input<typeof getBrandProfileSchema>;

export default brandProfileSchema;
