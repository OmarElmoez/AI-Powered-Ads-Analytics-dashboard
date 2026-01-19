import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import PasswordInput from "@/features/auth/components/PasswordInput";
import { Input } from "@/components/ui/input";
import { useAcceptInviteAgencyTeam, useGetTokenInvitationAgencyTeam } from "../hooks";
import { inviteAcceptAgencyTeamSchema, type TInviteAcceptAgencyTeam } from "../schema";
import { useEffect } from "react";
const InvitationAgencyTeam = () => {
  const {
    dataTokenInvitationAgencyTeam,
    isLoadingDataTokenInvitationAgencyTeam,
    isErrorDataTokenInvitationAgencyTeam
  } = useGetTokenInvitationAgencyTeam();

  const acceptInviteMutation = useAcceptInviteAgencyTeam();
  const form = useForm<TInviteAcceptAgencyTeam>({
    resolver: zodResolver(inviteAcceptAgencyTeamSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      password: "",
      email: dataTokenInvitationAgencyTeam?.invitation?.email || "",
    },
  })


  useEffect(() => {
    if (dataTokenInvitationAgencyTeam) {
      form.setValue("email", dataTokenInvitationAgencyTeam.invitation.email);
    }
  }, [dataTokenInvitationAgencyTeam]);

  const onSubmit = async (data: TInviteAcceptAgencyTeam) => {
    acceptInviteMutation.mutate(data);
  }

  if (isLoadingDataTokenInvitationAgencyTeam) return (
    <div className="flex items-center justify-center h-screen">
      <Spinner />
    </div>
  )

  if (isErrorDataTokenInvitationAgencyTeam) return (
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
            <AvatarImage src={dataTokenInvitationAgencyTeam?.invitation?.agency?.logo || ""} alt={dataTokenInvitationAgencyTeam?.invitation?.agency?.name || "Agency Logo"} />
            <AvatarFallback className="font-bold">
              {dataTokenInvitationAgencyTeam?.invitation?.agency?.name[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-base">
              {dataTokenInvitationAgencyTeam?.invitation?.agency?.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              invited you to join
            </p>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <p>
            <span className="text-muted-foreground font-medium">Invited email :</span>{" "}
            {dataTokenInvitationAgencyTeam?.invitation?.email}
          </p>

          <p>
            <span className="text-muted-foreground font-medium">Invited by : </span>{" "}
            {dataTokenInvitationAgencyTeam?.invitation?.invitedBy?.firstName} {dataTokenInvitationAgencyTeam?.invitation?.invitedBy?.lastName}
          </p>

          <p>
            <span className="text-muted-foreground font-medium">Expires at : </span>{" "}
            {dataTokenInvitationAgencyTeam?.invitation?.expiresAt?.slice(0, 10)}
          </p>
        </div>



        <form onSubmit={form.handleSubmit(onSubmit)}>

          <FieldGroup className="gap-5">

                <Field  >
                  <FieldLabel htmlFor="email">
                    Email
                  </FieldLabel>
                  <Input id="email" type="email" disabled readOnly />
                </Field>
 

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

export default InvitationAgencyTeam