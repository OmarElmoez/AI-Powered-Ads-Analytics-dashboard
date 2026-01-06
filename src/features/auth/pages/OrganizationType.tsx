import { Controller, useForm } from "react-hook-form";
import { roleSchema, type TRoleValues } from "@/features/auth/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle
} from "@/components/ui/field.tsx";
import { RadioGroup, RadioGroupItem, } from "@/components/ui/radio-group"
import { ORGANIZATIONS } from "@/features/auth/constants";
import { Button } from "@/components/ui/button.tsx";
import { updateUserProfile } from "@/features/auth/services";
import { isApiError } from "@/lib/api-helper.ts";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store";
import type { TUser } from "../types";

const OrganizationType = () => {
  const { setUser, user } = useAuthStore();
  const { control, handleSubmit, formState: { isSubmitting, isValid } } = useForm<TRoleValues>({
    resolver: zodResolver(roleSchema),
    defaultValues: {
      organization_type: "",
      role: 'Owner'
    },
  })

  const navigate = useNavigate();

  const onSubmit = async (data: TRoleValues) => {
    console.log(data, 'gyt')
    // You can store user data from here
    const res = await updateUserProfile({ data })
    if (isApiError(res)) {
      toast.error(res.message)
      return;
    }
    console.log(res, 'res');
    setUser({
      ...user,
      role: res.role,
      organization_type: res.organization_type
    } as TUser);

    if (data.organization_type === "Brand") {
      navigate("/auth/setup-brand");
      return;
    } else if (data.organization_type === "Agency") {
      navigate("/auth/setup-agency");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="my-auto">
      <FieldGroup>
        <FieldLegend>which best describes your business?</FieldLegend>
        <Controller
          name="organization_type"
          control={control}
          render={({ field, fieldState }) => (
            <FieldSet data-invalid={fieldState.invalid}>
              <RadioGroup
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
                aria-invalid={fieldState.invalid}
              >
                {ORGANIZATIONS.map((organization) => (
                  <FieldLabel
                    key={organization.type}
                    htmlFor={organization.type}
                  >
                    <Field
                      orientation="horizontal"
                      data-invalid={fieldState.invalid}
                    >
                      <RadioGroupItem
                        value={organization.type}
                        id={organization.type}
                        aria-invalid={fieldState.invalid}
                        disabled={!organization.available}
                      />
                      <FieldContent>
                        <FieldTitle className="w-full">{organization.title} {!organization.available &&
                          <span className="ml-auto">Coming Soon</span>}</FieldTitle>
                        <FieldDescription>
                          {organization.description}
                        </FieldDescription>
                      </FieldContent>
                    </Field>
                  </FieldLabel>
                ))}
              </RadioGroup>
            </FieldSet>
          )}
        />
      </FieldGroup>

      <Button
        type="submit"
        className='mt-6 w-full'
        disabled={isSubmitting || !isValid}
      >
        Next
      </Button>
    </form>
  );
};

export default OrganizationType;