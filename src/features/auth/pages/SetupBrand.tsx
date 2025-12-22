import { Field, FieldGroup, FieldLabel } from "@/components/ui/field.tsx";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/components/ui/input.tsx";
import FileUpload from "@/features/auth/components/FileUpload.tsx";
import { Button } from "@/components/ui/button.tsx";

const SetupBrand = () => {

  const {control, handleSubmit} = useForm()

  const onSubmit = (data: any) => {
    console.log(data);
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
            name="image"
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
          // disabled={isSubmitting || !isValid}
        >
          Next
        </Button>
      </form>
    </>
  );
};

export default SetupBrand;