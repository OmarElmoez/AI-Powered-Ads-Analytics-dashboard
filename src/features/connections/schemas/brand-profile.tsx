import z from "zod";

const decimalNumber = z.string().min(1, "Please set a budget").regex(
  /^[0-9,.]+$/,
  "Only numbers, commas, and periods are allowed"
).refine((n) => !isNaN(Number(n.replace(/,/, ""))), "Invalid number format")
.refine((n) => !/\.$/.test(n), "Period must be followed by at least one number")

const decimalNumberNoCommas = z.string()
  .regex(/^[0-9.]+$/, "Only numbers, and periods are allowed")
  .refine((n) => !isNaN(Number(n.replace(/,/, ""))), "Invalid number format")
  .refine((n) => !/\.$/.test(n), "Period must be followed by at least one number")
  .optional();

const brandProfileSchema = z.object({
  metaBudget: decimalNumber,
  googleBudget: decimalNumber,
  targetROAS: decimalNumberNoCommas,
  targetMER: decimalNumberNoCommas,
  targetCPA: decimalNumberNoCommas
})

export type brandProfileValues = z.input<typeof brandProfileSchema>

export default brandProfileSchema