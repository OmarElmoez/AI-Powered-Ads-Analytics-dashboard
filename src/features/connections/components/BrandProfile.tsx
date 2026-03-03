import { Controller, useForm, useWatch } from "react-hook-form";
import brandProfileSchema, {
  type brandProfileValues
} from "../schemas/brand-profile.tsx";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field.tsx";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { DollarSign, Info } from 'lucide-react';
// import { Input } from "@/components/ui/input.tsx";
import { Separator } from "@/components/ui/separator.tsx";

const BrandProfile = () => {

  const {handleSubmit, control} = useForm<brandProfileValues>({
    resolver: zodResolver(brandProfileSchema),
    mode: "onChange",
    defaultValues: {
      meta_budget: "",
      google_budget: "",
      roas: "",
      mer: "",
      cpa: ""
    }
  })

  const [meta, google] = useWatch({
    control,
    name: ["meta_budget", "google_budget"],
  });

  const total = new Intl.NumberFormat("en-US").format(
    (Number(meta.replace(/,/g, "")) || 0) + (Number(google.replace(/,/, "") || 0))
  );

  const onSubmit = (data: brandProfileValues) => {
    console.log(data)
  }

  return (
    <section className="mt-20">
      <h2 className="text-xl font-bold text-gray-900">Brand Profile</h2>
      <p className="text-gray-500 mt-1">This data helps ATMK make budget-aware recommendations for your daily operations</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-14">
        <FieldGroup>
          <div className="flex gap-6">
            <Controller
              name="meta_budget"
              control={control}
              render={({ field, fieldState}) => (
                <Field data-invalid={fieldState.invalid} className="gap-2 flex-2">
                  <div className="flex items-center gap-4">
                    <FieldLabel htmlFor={field.name} className="text-sm font-semibold text-gray-700">Meta Monthly Budget *</FieldLabel>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </div>
                  <InputGroup>
                    <InputGroupInput placeholder="4500" {...field} id={field.name} aria-invalid={fieldState.invalid} />
                    <InputGroupAddon>
                      <DollarSign />
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldDescription>Total planned spend across all Meta properties.</FieldDescription>
                </Field>
              )}
            />

            <Controller
              name="roas"
              control={control}
              render={({ field, fieldState}) => (
                <Field data-invalid={fieldState.invalid} className="gap-2 flex-1">
                  <FieldLabel htmlFor={field.name} className="text-sm font-semibold text-gray-700">Target ROAS</FieldLabel>
                  {/*<Input*/}
                  {/*  {...field}*/}
                  {/*  id={field.name}*/}
                  {/*  aria-invalid={fieldState.invalid}*/}
                  {/*  placeholder="e.g. 4.5x"*/}
                  {/*/>*/}
                  <InputGroup>
                    <InputGroupInput {...field} id={field.name} aria-invalid={fieldState.invalid} placeholder="e.g. 4.5x" />
                    <InputGroupAddon align="inline-end">
                      x
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
              )}
            />

            <Controller
              name="mer"
              control={control}
              render={({ field, fieldState}) => (
                <Field data-invalid={fieldState.invalid} className="gap-2 flex-1">
                  <FieldLabel htmlFor={field.name} className="text-sm font-semibold text-gray-700">Target MER</FieldLabel>
                  {/*<Input*/}
                  {/*  {...field}*/}
                  {/*  id={field.name}*/}
                  {/*  aria-invalid={fieldState.invalid}*/}
                  {/*  placeholder="e.g. 25%"*/}
                  {/*/>*/}
                  <InputGroup>
                    <InputGroupInput {...field} id={field.name} aria-invalid={fieldState.invalid} placeholder="e.g. 25%" />
                    <InputGroupAddon align="inline-end">
                      %
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
              )}
            />
          </div>

          <div className="flex gap-6">
            <Controller
              name="google_budget"
              control={control}
              render={({ field, fieldState}) => (
                <Field data-invalid={fieldState.invalid} className="gap-2 flex-2">
                  <div className="flex items-center gap-4">
                    <FieldLabel htmlFor={field.name} className="text-sm font-semibold text-gray-700">Google Monthly Budget *</FieldLabel>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </div>
                  <InputGroup>
                    <InputGroupInput placeholder="3200" {...field} id={field.name} aria-invalid={fieldState.invalid} />
                    <InputGroupAddon>
                      <DollarSign />
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldDescription>Total planned spend for Search, Display, and Video.</FieldDescription>
                </Field>
              )}
            />

            <Controller
              name="cpa"
              control={control}
              render={({ field, fieldState}) => (
                <Field data-invalid={fieldState.invalid} className="gap-2 flex-1">
                  <FieldLabel htmlFor={field.name} className="text-sm font-semibold text-gray-700">Target CPA</FieldLabel>
                  {/*<Input*/}
                  {/*  {...field}*/}
                  {/*  id={field.name}*/}
                  {/*  aria-invalid={fieldState.invalid}*/}
                  {/*  placeholder="e.g. 4.5x"*/}
                  {/*/>*/}
                  <InputGroup>
                    <InputGroupInput {...field} id={field.name} aria-invalid={fieldState.invalid} placeholder="e.g. 4.5x" />
                    <InputGroupAddon align="inline-end">
                      x
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
              )}
            />
          </div>
        </FieldGroup>

        <section className="mt-10 border-3 border-gray-200 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-50 rounded-full text-gray-400">
              <DollarSign />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Total Monthly Ad Budget</h3>
              <p className="text-sm text-gray-500">Consolidated spend target for ATMK optimization.</p>
            </div>
          </div>
          <div className="text-4xl font-bold tracking-tight text-black">{`$${total}`}</div>
        </section>

        <Separator className="mt-8 h-0.5!" />

        <section className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Info className="text-gray-400" width={13} />
            <span className="text-gray-400 text-xs">Changes will be reflected to AI recommendations immediately.</span>
          </div>
          <button
            className="bg-slate-900 text-white px-8 py-2.5 rounded-lg text-sm font-semibold hover:bg-black transition-colors cursor-pointer">
            Save Profile
          </button>
        </section>
      </form>
    </section>
  )
}

export default BrandProfile;