import { Field, FieldGroup, FieldLabel } from "@/components/ui/field.tsx";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/components/ui/input.tsx";
import FileUpload from "@/features/auth/components/FileUpload.tsx";
import { Button } from "@/components/ui/button.tsx";
import { setupBrandSchema, type TSetupBrandValues } from "@/features/auth/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { createBrand } from "@/features/auth/services";
import { isApiError } from "@/lib/api-helper.ts";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const SetupBrand = () => {

  const {control, handleSubmit, formState: {isSubmitting, isValid}} = useForm<TSetupBrandValues>({
    resolver: zodResolver(setupBrandSchema),
    defaultValues: {
      name: "",
      logo: undefined
    },
  })

  const navigate = useNavigate();

  const onSubmit = async (data: TSetupBrandValues) => {
    console.log('data from setup brand: ', data)
    const res = await createBrand({data})
    console.log('res from setup brand: ', res)
    if (isApiError(res)) {
      toast.error(res.message)
      return;
    }

    navigate("/plans");
  }

  return (
    <>
      <h1 className="text-2xl font-semibold">Setup your brand workspace</h1>
      <p className="mt-2 text-muted-foreground">Enter the details of your workspace, you can change them later in workspace settings</p>
      <form className="my-auto" onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup className='flex flex-col gap-12'>
          <Controller
            name="name"
            control={control}
            render={({field, fieldState}) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="name" data-required={true}>
                  Workspace Name
                </FieldLabel>
                <Input id="name" aria-invalid={fieldState.invalid} placeholder="Enter workspace name" {...field} />
              </Field>
            )}
          />

          <Controller
            name="logo"
            control={control}
            render={({field, fieldState}) => (
              <Field data-invalid={fieldState.invalid}>
                <FileUpload
                  onFileSelect={(file) => field.onChange(file)}
                  value={field.value}
                />
              </Field>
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

export default SetupBrand;