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
import { useNavigate } from "react-router-dom";
import TopBarUser from "../components/TopBarUser";
import { useFlags } from "launchdarkly-react-client-sdk";

const OrganizationType = () => {
  const { control, handleSubmit, formState: { isSubmitting, isValid } } = useForm<TRoleValues>({
    resolver: zodResolver(roleSchema),
    defaultValues: {
      organization_type: "",
      role: 'Owner'
    },
  })
  const navigate = useNavigate();
  const { activateAgencyFlow } = useFlags();

  const onSubmit = async (data: TRoleValues) => {
    if (data.organization_type === "Brand") {
      navigate("/auth/setup-workspace/brand");
      return;
    } else if (data.organization_type === "Agency") {
      navigate("/auth/setup-workspace/agency");
    }
  }

  const ORGANIZATIONS_OPTIONS = ORGANIZATIONS.map(org => ({
    ...org,
    available: org.type === 'Agency' ? activateAgencyFlow : org.available
  }));

  return (
    <>
      <TopBarUser />
      <form onSubmit={handleSubmit(onSubmit)} className="h-full flex flex-col items-center justify-center">
        <FieldGroup>
          <FieldLegend>Select your account type</FieldLegend>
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
                  {ORGANIZATIONS_OPTIONS.map((organization) => (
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
                            <span className="ml-auto">Coming soon!</span>}</FieldTitle>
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
    </>
  );
};

export default OrganizationType;