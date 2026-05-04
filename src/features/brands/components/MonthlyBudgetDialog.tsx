import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useChat } from "@/features/chat/hooks/useChat";
import type {
  brandProfileReceivedValues,
  brandProfileValues,
} from "@/features/connections/schemas/brand-profile";
import brandProfileSchema from "@/features/connections/schemas/brand-profile";
import { brandsKeys } from "@/lib/query-keys";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { ChevronUp, DollarSign, Info } from "lucide-react";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { setBrandProfile } from "../services";

const removeCommas = (value: string) => {
  return value.replace(/,/g, "");
};

const MonthlyBudgetDialog = ({
  brandId,
  brandProfile,
}: {
  brandId?: string | null;
  brandProfile: brandProfileReceivedValues;
}) => {
  const isOpen = brandProfile?.requiresMonthlyUpdate ?? false;
  const [isPerformanceOpen, setIsPerformanceOpen] = useState(true);
  const { setInformAI } = useChat();
  const queryClient = useQueryClient();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<brandProfileValues>({
    resolver: zodResolver(brandProfileSchema),
    mode: "onChange",
    values: {
      metaBudget: brandProfile
        ? new Intl.NumberFormat("en-US").format(brandProfile.metaBudget)
        : "",
      googleBudget: brandProfile
        ? new Intl.NumberFormat("en-US").format(brandProfile.googleBudget)
        : "",
      targetROAS: brandProfile ? String(brandProfile.targetROAS) : "",
      targetMER: brandProfile ? String(brandProfile.targetMER) : "",
      targetCPA: brandProfile ? String(brandProfile.targetCPA) : "",
    },
  });

  const [meta, google] = useWatch({
    control,
    name: ["metaBudget", "googleBudget"],
  });

  const total = new Intl.NumberFormat("en-US").format(
    (Number(removeCommas(meta)) || 0) + (Number(removeCommas(google)) || 0),
  );

  const onSubmit = async (data: brandProfileValues) => {
    const modifiedGoogleBudget = removeCommas(google);
    const modifiedMetaBudget = removeCommas(meta);

    const formattedData = {
      ...data,
      googleBudget: modifiedGoogleBudget,
      metaBudget: modifiedMetaBudget,
    };
    await setBrandProfile(formattedData, brandId).then((r) => {
      if (r.success) {
        toast.success(r.message);
        setInformAI(true);
        queryClient.setQueryData<brandProfileReceivedValues | undefined>(
          brandsKeys.brandProfile(brandId),
          (currentBrandProfile) =>
            currentBrandProfile
              ? { ...currentBrandProfile, requiresMonthlyUpdate: false }
              : currentBrandProfile,
        );
        queryClient.invalidateQueries({
          queryKey: brandsKeys.brandProfile(brandId),
        });
      } else {
        toast.error(r.message);
      }
    });
  };

  return (
    <Dialog open={isOpen}>
      <DialogContent
        className="max-w-[800px]! p-6 sm:p-10 rounded-3xl border-none shadow-2xl max-h-[90vh] overflow-y-auto"
        showCloseButton={false}
      >
        <div className="flex flex-col items-center text-center space-y-4 sm:space-y-5 mb-6 sm:mb-8">
          <div className="bg-slate-100 p-3 rounded-full">
            <Info className="w-6 h-6 text-slate-600" strokeWidth={2} />
          </div>
          <DialogHeader className="space-y-3">
            <DialogTitle className="text-[24px] sm:text-[28px] font-bold text-[#1a1a1a] tracking-tight">
              Update Your Monthly Budgets and KPIs
            </DialogTitle>
            <DialogDescription className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-[480px] mx-auto">
              New month, fresh numbers. Confirm your ad budgets and performance
              targets so every recommendation stays tied to what you're
              actually working toward.
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <FieldGroup className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            <Controller
              name="metaBudget"
              control={control}
              render={({ field, fieldState }) => (
                <Field className="flex flex-col gap-2">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500"
                  >
                    Meta Budget *
                  </FieldLabel>
                  <InputGroup className="h-[52px] border-slate-200 rounded-lg overflow-hidden">
                    <InputGroupAddon className="pl-4 pr-1 bg-transparent border-none text-gray-700 text-lg">
                      <DollarSign />
                    </InputGroupAddon>
                    <InputGroupInput
                      {...field}
                      className="border-none focus-visible:ring-0 text-lg font-medium text-slate-700"
                      aria-invalid={fieldState.invalid}
                      id={field.name}
                    />
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="googleBudget"
              control={control}
              render={({ field, fieldState }) => (
                <Field className="flex flex-col gap-2">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500"
                  >
                    Google Budget *
                  </FieldLabel>
                  <InputGroup className="h-[52px] border-slate-200 rounded-lg overflow-hidden">
                    <InputGroupAddon className="pl-4 pr-1 bg-transparent border-none text-gray-700 text-lg">
                      <DollarSign />
                    </InputGroupAddon>
                    <InputGroupInput
                      {...field}
                      className="border-none focus-visible:ring-0 text-lg font-medium text-slate-700"
                      aria-invalid={fieldState.invalid}
                      id={field.name}
                    />
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Field className="flex flex-col gap-2">
              <FieldLabel className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500">
                Calculated Total
              </FieldLabel>
              <div className="h-[52px] flex items-center justify-center bg-[#fafafb] border border-slate-100 rounded-lg text-[20px] font-bold text-slate-800">
                {`$${total}`}
              </div>
            </Field>
          </FieldGroup>

          <Collapsible
            open={isPerformanceOpen}
            onOpenChange={setIsPerformanceOpen}
            className="border rounded-xl overflow-hidden"
          >
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                className="w-full flex justify-between items-center px-4 sm:px-5 py-4 h-auto bg-[#fcfcfd] hover:bg-[#fcfcfd] text-slate-800"
              >
                <span className="font-bold text-[15px]">
                  KPIs & Performance Targets (Optional, but recommended)
                </span>
                <ChevronUp
                  className={`w-5 h-5 transition-transform ${isPerformanceOpen ? "" : "rotate-180"}`}
                />
              </Button>
            </CollapsibleTrigger>

            <CollapsibleContent className="px-4 sm:px-5 py-3 bg-slate-50 border-t">
              <FieldGroup className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <Controller
                  name="targetROAS"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field className="gap-2">
                      <FieldLabel
                        htmlFor={field.name}
                        className="text-[11px] font-bold uppercase tracking-widest text-gray-700"
                      >
                        Target ROAS
                      </FieldLabel>
                      <InputGroup className="h-12 border-slate-100 bg-white">
                        <InputGroupInput
                          {...field}
                          id={field.name}
                          aria-invalid={fieldState.invalid}
                          placeholder="e.g. 4.5"
                          className="placeholder:text-slate-300"
                        />
                        <InputGroupAddon align="inline-end">x</InputGroupAddon>
                      </InputGroup>
                      <div className="h-3">
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </div>
                    </Field>
                  )}
                />
                <Controller
                  name="targetCPA"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field className="gap-2">
                      <FieldLabel
                        htmlFor={field.name}
                        className="text-[11px] font-bold uppercase tracking-widest text-gray-700"
                      >
                        Target CPA
                      </FieldLabel>
                      <InputGroup className="h-12 border-slate-100 bg-white">
                        <InputGroupInput
                          {...field}
                          id={field.name}
                          aria-invalid={fieldState.invalid}
                          placeholder="e.g. 25.00"
                          className="placeholder:text-slate-300"
                        />
                        <InputGroupAddon align="inline-end">x</InputGroupAddon>
                      </InputGroup>
                      <div className="h-3">
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </div>
                    </Field>
                  )}
                />
              </FieldGroup>

              <div className="w-full sm:w-1/2 pr-0 sm:pr-2 mt-3">
                <Controller
                  name="targetMER"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field className="gap-2">
                      <FieldLabel
                        htmlFor={field.name}
                        className="text-[11px] font-bold uppercase tracking-widest text-gray-700"
                      >
                        Target MER
                      </FieldLabel>
                      <InputGroup className="h-12 border-slate-100 bg-white">
                        <InputGroupInput
                          {...field}
                          id={field.name}
                          aria-invalid={fieldState.invalid}
                          placeholder="e.g. 50%"
                          className="placeholder:text-slate-300"
                        />
                        <InputGroupAddon align="inline-end">%</InputGroupAddon>
                      </InputGroup>
                      <div className="h-3">
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </div>
                    </Field>
                  )}
                />
              </div>
            </CollapsibleContent>
          </Collapsible>

          <Button
            type="submit"
            className="w-full bg-[#4e5a65] hover:bg-[#3f4952] text-white h-14 text-base font-bold rounded-lg shadow-md transition-all mt-4"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Save & Continue"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default MonthlyBudgetDialog;
