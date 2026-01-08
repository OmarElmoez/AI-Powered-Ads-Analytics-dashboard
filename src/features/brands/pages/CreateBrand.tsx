import { Button } from "@/components/ui/button"
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react"
import { Controller, useForm } from "react-hook-form";
import { Link } from "react-router-dom"
import { setupBrandByAgencySchema, type TSetupBrandByAgencyValues } from "../schema";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import FileUpload from "@/features/auth/components/FileUpload";
import { Input } from "@/components/ui/input";
import { useCreateBrandByAgency } from "../hooks";
import { useQueryClient } from "@tanstack/react-query";
import { brandsKeys } from "@/lib/query-keys";


const CreateBrand = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const queryclient = useQueryClient();
    const createBrandByAgencyMutation = useCreateBrandByAgency();
    const form = useForm<TSetupBrandByAgencyValues>({
        resolver: zodResolver(setupBrandByAgencySchema),
        mode: "onChange",
        defaultValues: {
            name: "",
            ownerEmail: "",
            logo: undefined,

        }
    });

    const handleCreateBrand = async (data: TSetupBrandByAgencyValues) => {
        if (currentStep === 1) {
            const isValid = await form.trigger(["name", "logo"]);
            if (!isValid) return;

            setCurrentStep(2);
            return;
        }

        if (currentStep === 2) {
            const isValid = await form.trigger(["ownerEmail"]);
            if (!isValid) return;
            createBrandByAgencyMutation.mutate(data, {
                onSuccess: () => {
                    console.log("inv")
                    queryclient.invalidateQueries({
                        queryKey: brandsKeys.allBrands(),
                    });
                }
            });
        }
    };

    return (
        <>
            <header className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold mb-4">Brand Details</h1>
                <Button asChild size="lg">
                    <Link to="/settings/brands">Brands</Link>
                </Button>
            </header>
            <section className="h-full flex justify-center items-center w-full ">

                <form role='form' className="w-full max-w-4xl" onSubmit={async (e) => {
                    e.preventDefault();
                    await handleCreateBrand(form.getValues())
                }}>
                    {currentStep === 1 &&
                        <FieldGroup >
                            <Controller
                                name="name"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="name" data-required={true}>
                                            Brand Name
                                        </FieldLabel>
                                        <Input id="name" aria-invalid={fieldState.invalid} placeholder="Enter Brand name" {...field} />
                                    </Field>
                                )}
                            />

                            <Controller
                                name="logo"
                                control={form.control}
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
                    }

                    {
                        currentStep === 2 &&
                        <FieldGroup >
                            <Controller
                                name="ownerEmail"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="ownerEmail" data-required={true}>
                                            Owner Email
                                        </FieldLabel>
                                        <Input id="ownerEmail" type="email" aria-invalid={fieldState.invalid} placeholder="Enter owner email" {...field} />
                                    </Field>
                                )}
                            />
                        </FieldGroup>
                    }

                    <Button
                        type="submit"
                        className='cursor-pointer w-full mt-6'
                        disabled={createBrandByAgencyMutation?.isPending}
                    >
                        {currentStep === 1 ? "Next" : "Invite"}
                    </Button>

                    {currentStep === 2 &&
                        <Button
                            type="button"
                            className="mt-6 w-full"
                            variant={"outline"}
                            onClick={() => setCurrentStep(1)}
                        >
                            Back
                        </Button>
                    }
                </form>

            </section>

        </>
    )
}

export default CreateBrand







