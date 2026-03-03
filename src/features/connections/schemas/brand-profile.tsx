import z from "zod";

const currencyToNumber = z.string().min(1, "Please set a budget").regex(
  /^[0-9,.]+$/,
  "Only numbers, commas, and periods are allowed"
).refine((n) => !isNaN(Number(n.replace(/,/, ""))), "Invalid number format");

const brandProfileSchema = z.object({
  meta_budget: currencyToNumber,
  google_budget: currencyToNumber,
  roas: z.string().optional(),
  mer: z.string().optional(),
  cpa: z.string().optional(),
})

export type brandProfileValues = z.input<typeof brandProfileSchema>

export default brandProfileSchema