import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAcceptInvite, useGetTokenInvitation } from "../hooks"
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { inviteAcceptSchema, type TInviteAccept } from "../schema";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import PasswordInput from "@/features/auth/components/PasswordInput";
import { Input } from "@/components/ui/input";
import FileUpload from "@/features/auth/components/FileUpload";
import { useEffect } from "react";
const Invitations = () => {
    const { dataTokenInvitation, isLoadingDataTokenInvitation, isErrorDataTokenInvitation } = useGetTokenInvitation();
    console.log(dataTokenInvitation, 'g');

    const isInviteAgency = dataTokenInvitation?.invitation?.organization_type === "Agency" && !dataTokenInvitation?.userExists;
    const acceptInviteMutation = useAcceptInvite(isInviteAgency);
    const form = useForm<TInviteAccept>({
        resolver: zodResolver(inviteAcceptSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            password: "",
            email: dataTokenInvitation?.invitation?.email || "",
            workspaceName: "",
            logo: undefined,
            requiresExtraInfo: isInviteAgency,
        },
    })

    useEffect(() => {
        if (dataTokenInvitation) {
            form.setValue("requiresExtraInfo", isInviteAgency);
            form.setValue("email", dataTokenInvitation.invitation.email);
        }
    }, [dataTokenInvitation]);

    const onSubmit = async (data: TInviteAccept) => {
        acceptInviteMutation.mutate(data);
    }

    if (isLoadingDataTokenInvitation) return (
        <div className="flex items-center justify-center h-screen">
            <Spinner />
        </div>
    )

    if (isErrorDataTokenInvitation) return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center gap-4">
            <h2 className="text-xl font-semibold">Invitation not available</h2>
            <p className="text-muted-foreground max-w-sm">
                This invitation may have expired or is no longer valid.
                Please ask the owner to send you a new invitation.
            </p>
        </div>
    )

    return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="w-full max-w-md border rounded-xl p-6 space-y-6 shadow-sm">

                <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                        <AvatarFallback className="font-bold">
                            {dataTokenInvitation?.invitation?.brand?.name[0]?.toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="font-semibold text-lg">
                            {dataTokenInvitation?.invitation?.brand?.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                            invited you to join
                        </p>
                    </div>
                </div>

                <div className="space-y-2 text-sm">
                    <p>
                        <span className="text-muted-foreground font-medium">Invited email :</span>{" "}
                        {dataTokenInvitation?.invitation?.email}
                    </p>

                    <p>
                        <span className="text-muted-foreground font-medium">Invited by : </span>{" "}
                        {dataTokenInvitation?.invitation?.invitedBy?.firstName} {dataTokenInvitation?.invitation?.invitedBy?.lastName}
                    </p>

                    <p>
                        <span className="text-muted-foreground font-medium">Expires at : </span>{" "}
                        {dataTokenInvitation?.invitation?.expiresAt?.slice(0, 10)}
                    </p>
                </div>



                <form onSubmit={form.handleSubmit(onSubmit)}>

                    <FieldGroup className="gap-5">

                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field}) => (
                                <Field  >
                                    <FieldLabel htmlFor="email">
                                        Email
                                    </FieldLabel>
                                    <Input type="email" disabled readOnly {...field}/>
                                </Field>
                            )}
                        />

                        <Controller
                            name="firstName"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} >
                                    <FieldLabel htmlFor="fname" data-required={true}>
                                        First Name
                                    </FieldLabel>
                                    <Input id="fname" aria-invalid={fieldState.invalid} placeholder="Enter your first name" {...field} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            name="lastName"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} >
                                    <FieldLabel htmlFor="lname" data-required={true}>
                                        Last Name
                                    </FieldLabel>
                                    <Input id="lname" aria-invalid={fieldState.invalid} placeholder="Enter your last name" {...field} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />


                        <Controller
                            name="password"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="password" data-required={true}>
                                        Password
                                    </FieldLabel>
                                    <PasswordInput aria_invalid={fieldState.invalid} id="password" field={field} hasError={fieldState.invalid} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />


                        {
                            form.watch("requiresExtraInfo") &&
                            <>


                                <Controller
                                    name="workspaceName"
                                    control={form.control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid} >
                                            <FieldLabel htmlFor="workspaceName" data-required={true}>
                                                Workspace name
                                            </FieldLabel>
                                            <Input id="workspaceName" aria-invalid={fieldState.invalid} placeholder="Enter your name workspace" {...field} />
                                            {fieldState.invalid && (
                                                <FieldError errors={[fieldState.error]} />
                                            )}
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
                            </>
                        }

                        <Button
                            type="submit"
                            disabled={acceptInviteMutation.isPending}
                        >
                            {acceptInviteMutation.isPending ? "Loading ..." : " Accept Invitation"}

                        </Button>
                    </FieldGroup>
                </form>
            </div>
        </div>
    )
}

export default Invitations