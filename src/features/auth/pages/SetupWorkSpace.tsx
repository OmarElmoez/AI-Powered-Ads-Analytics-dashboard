import { Field, FieldGroup, FieldLabel } from "@/components/ui/field.tsx";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/components/ui/input.tsx";
import FileUpload from "@/features/auth/components/FileUpload.tsx";
import { Button } from "@/components/ui/button.tsx";
import { setupBrandSchema, type TSetupBrandValues } from "@/features/auth/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useParams } from "react-router-dom";
import TopBarUser from "../components/TopBarUser";
import { useCreateAgency, useCreateBrand } from "../hooks";
import NotFoundPage from "@/components/shared/NotFoundPage";


const SetupWorkSpace = () => {
  const { workspace } = useParams();
  const createBrandMutation = useCreateBrand();
  const emailInvite = sessionStorage.getItem("email-invite-agency")
  const createAgencyMutation = useCreateAgency();
  const { control, handleSubmit, formState: { isValid } } = useForm<TSetupBrandValues>({
    resolver: zodResolver(setupBrandSchema),
    defaultValues: {
      name: "",
    },
  })


  const onSubmit = async (data: TSetupBrandValues) => {
    if (workspace === "brand") {
      createBrandMutation.mutate(data);
      return
    }

    if (workspace === "agency") {
      createAgencyMutation.mutate(data);
      return
    }

  }

  if (emailInvite && workspace === "brand") return <NotFoundPage />
  if (workspace !== "brand" && workspace !== "agency") return <NotFoundPage />
  
  return (
    <>
      <TopBarUser />
      <h1 className="text-2xl font-semibold mt-8">Setup your {workspace} workspace</h1>
      <p className="mt-2 text-muted-foreground mb-6">Enter the details of your workspace, you can change them later in workspace settings</p>
      <form className="my-auto" onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup className='flex flex-col gap-12'>
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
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
            render={({ field, fieldState }) => (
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
          disabled={createBrandMutation.isPending || createAgencyMutation.isPending || !isValid}
        >
          Next
        </Button>
        <Link to={"/auth/organization-type"}>
          <Button
            variant={"outline"}
            type="button"
            className='mt-3 w-full'
            hidden={!!emailInvite}
          >
            Back
          </Button>
        </Link>
      </form>
    </>
  );
};

export default SetupWorkSpace;