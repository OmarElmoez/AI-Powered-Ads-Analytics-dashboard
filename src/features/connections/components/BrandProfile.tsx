import { Button } from "@/components/ui/button.tsx";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field.tsx";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator.tsx";
import { useAuthStore } from "@/features/auth/store";
import { getBrandProfile, setBrandProfile } from "@/features/brands/services";
import { useBrandStore } from "@/features/brands/store";
import { useChat } from "@/features/chat/hooks/useChat.ts";
import { brandsKeys } from "@/lib/query-keys";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { DollarSign, Info } from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import brandProfileSchema, {
  type brandProfileReceivedValues,
  type brandProfileValues,
} from "../schemas/brand-profile.tsx";

const removeCommas = (value: string) => {
  return value.replace(/,/g, "");
};

const BrandProfile = () => {
  const { setInformAI } = useChat();
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const brandIdConnection = useBrandStore(
    (state) => state.selectBrandForConnection,
  );
  const profileBrandId =
    user?.organization_type === "Brand" ? user?.brandId : brandIdConnection;

  const { data: brandProfile } = useQuery<brandProfileReceivedValues>({
    queryKey: brandsKeys.brandProfile(profileBrandId),
    queryFn: () => getBrandProfile(profileBrandId),
    enabled: !!profileBrandId,
  });
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<brandProfileValues>({
    resolver: zodResolver(brandProfileSchema),
    mode: "onChange",
    values: {
      metaBudget: brandProfile ? new Intl.NumberFormat("en-US").format(brandProfile.metaBudget) : "",
      googleBudget: brandProfile ? new Intl.NumberFormat("en-US").format(brandProfile.googleBudget) : "",
      targetROAS: brandProfile ? String(brandProfile.targetROAS) : "",
      targetMER: brandProfile ? String(brandProfile.targetMER) : "",
      targetCPA: brandProfile ? String(brandProfile.targetCPA) : "",
      marginPercent:
        brandProfile?.marginPercent != null
          ? String(brandProfile.marginPercent)
          : "",
    },
  });

  const [meta, google] = useWatch({
    control,
    name: ["metaBudget", "googleBudget"],
  });

  const total = new Intl.NumberFormat("en-US").format(
    (Number(removeCommas(meta)) || 0) + (Number(removeCommas(google)) || 0)
  );

  const onSubmit = async (data: brandProfileValues) => {
    const modifiedGoogleBudget = removeCommas(google);
    const modifiedMetaBudget = removeCommas(meta);

    const formattedData = {
      ...data,
      googleBudget: modifiedGoogleBudget,
      metaBudget: modifiedMetaBudget,
    };
    // Blank margin = "use the system default" → omit it so the backend does not
    // coerce an empty value into a 0% override.
    if (!formattedData.marginPercent || formattedData.marginPercent.trim() === "") {
      delete formattedData.marginPercent;
    }
    await setBrandProfile(formattedData, profileBrandId).then((r) => {
      if (r.success) {
        toast.success(r.message);
        setInformAI(true);
        queryClient.invalidateQueries({
          queryKey: brandsKeys.brandProfile(profileBrandId),
        });
      } else {
        toast.error(r.message);
      }
    });
  };

  if (!profileBrandId) return null;

  return (
    <section className="mt-20">
      <h2 className="text-xl font-bold text-gray-900">Brand Profile</h2>
      <p className="text-gray-500 mt-1">
        This data helps ATMK make budget-aware recommendations for your daily
        operations
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-14">
        <FieldGroup>
          <div className="flex gap-6">
            <Controller
              name="metaBudget"
              control={control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="gap-2 flex-2"
                >
                  <div className="flex items-center gap-4">
                    <FieldLabel
                      htmlFor={field.name}
                      className="text-sm font-semibold text-gray-700"
                    >
                      Meta Monthly Budget *
                    </FieldLabel>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </div>
                  <InputGroup>
                    <InputGroupInput
                      placeholder="4500"
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                    />
                    <InputGroupAddon>
                      <DollarSign />
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldDescription>
                    Total planned spend across all Meta properties.
                  </FieldDescription>
                </Field>
              )}
            />

            <Controller
              name="targetROAS"
              control={control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="gap-2 flex-1"
                >
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-semibold text-gray-700"
                  >
                    Target ROAS
                  </FieldLabel>
                  {/*<Input*/}
                  {/*  {...field}*/}
                  {/*  id={field.name}*/}
                  {/*  aria-invalid={fieldState.invalid}*/}
                  {/*  placeholder="e.g. 4.5x"*/}
                  {/*/>*/}
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. 4.5x"
                    />
                    <InputGroupAddon align="inline-end">x</InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="targetMER"
              control={control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="gap-2 flex-1"
                >
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-semibold text-gray-700 min-w-max"
                  >
                    Target MER
                  </FieldLabel>
                  {/*<Input*/}
                  {/*  {...field}*/}
                  {/*  id={field.name}*/}
                  {/*  aria-invalid={fieldState.invalid}*/}
                  {/*  placeholder="e.g. 25%"*/}
                  {/*/>*/}
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. 25%"
                    />
                    <InputGroupAddon align="inline-end">%</InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>

          <div className="flex gap-6">
            <Controller
              name="googleBudget"
              control={control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="gap-2 flex-2"
                >
                  <div className="flex items-center gap-4">
                    <FieldLabel
                      htmlFor={field.name}
                      className="text-sm font-semibold text-gray-700"
                    >
                      Google Monthly Budget *
                    </FieldLabel>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </div>
                  <InputGroup>
                    <InputGroupInput
                      placeholder="3200"
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                    />
                    <InputGroupAddon>
                      <DollarSign />
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldDescription>
                    Total planned spend for Search, Display, and Video.
                  </FieldDescription>
                </Field>
              )}
            />

            <Controller
              name="targetCPA"
              control={control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="gap-2 flex-1"
                >
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-semibold text-gray-700"
                  >
                    Target CPA
                  </FieldLabel>
                  {/*<Input*/}
                  {/*  {...field}*/}
                  {/*  id={field.name}*/}
                  {/*  aria-invalid={fieldState.invalid}*/}
                  {/*  placeholder="e.g. 4.5x"*/}
                  {/*/>*/}
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. 4.5x"
                    />
                    <InputGroupAddon align="inline-end">x</InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="marginPercent"
              control={control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="gap-2 flex-1"
                >
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-semibold text-gray-700 min-w-max"
                  >
                    Contribution Margin
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. 40"
                    />
                    <InputGroupAddon align="inline-end">%</InputGroupAddon>
                  </InputGroup>
                  <FieldDescription>
                    Gross margin used for the LTV:CAC metric. Leave blank to use
                    the system default.
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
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
              <h3 className="font-bold text-gray-900">
                Total Monthly Ad Budget
              </h3>
              <p className="text-sm text-gray-500">
                Consolidated spend target for ATMK optimization.
              </p>
            </div>
          </div>
          <div className="text-4xl font-bold tracking-tight text-black">{`$${total}`}</div>
        </section>

        <Separator className="mt-8 h-0.5!" />

        <section className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Info className="text-gray-400" width={13} />
            <span className="text-gray-400 text-xs">
              Changes will be reflected to AI recommendations immediately.
            </span>
          </div>
          <Button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Saving..." : "Save Profile"}
          </Button>
        </section>
      </form>
    </section>
  );
};

export default BrandProfile;
