import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Controller, useForm } from "react-hook-form"
import { inviteMemberSchema, type TInviteMember } from "../schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { useState } from "react"
import { useInviteMember } from "../hooks"
import { useFlags } from "launchdarkly-react-client-sdk";


const DialogInviteMember = ({ hidden }: { hidden: boolean }) => {
    const [open, setOpen] = useState<boolean>(false)
  const { activateAgencyFlow } = useFlags();
    const form = useForm<TInviteMember>({
        resolver: zodResolver(inviteMemberSchema),
        defaultValues: {
            email: "",
            role: "Member",
            organization_type: "",
        },
    })

    const inviteMemberMutation = useInviteMember();

    const onSubmit = (data: TInviteMember) => {
        inviteMemberMutation.mutate(data, {
            onSuccess: () => {
                form.reset();
                setOpen(false);
            },
        });
    };


    return (
        <Dialog open={open} onOpenChange={setOpen} >
            <DialogTrigger asChild>
                <Button size={"lg"} hidden={hidden}>Invite</Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Invite Member</DialogTitle>
                    <DialogDescription>
                        Invite a new member to your workspace.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup className="gap-5">
                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="email" data-required={true}>
                                        Email
                                    </FieldLabel>
                                    <Input id="email" aria-invalid={fieldState.invalid} placeholder="Enter your email" {...field} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        {/* <Controller
                            name="role"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="role" data-required={true}>
                                        Select role
                                    </FieldLabel>
                                    <Select value={field.value} onValueChange={field.onChange}>
                                        <SelectTrigger aria-invalid={fieldState.invalid}>
                                            <SelectValue placeholder="Select role" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Member">Brand Staff</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </Field>
                            )}
                        /> */}

                        <Controller
                            name="organization_type"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="organization_type" data-required={true}>
                                        Organization type
                                    </FieldLabel>
                                    <Select value={field.value} onValueChange={field.onChange}>
                                        <SelectTrigger aria-invalid={fieldState.invalid}>
                                            <SelectValue placeholder="Select organization type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Brand">Brand Staff</SelectItem>
                                          {activateAgencyFlow && <SelectItem value="Agency">Agency Staff</SelectItem>}
                                        </SelectContent>
                                    </Select>
                                </Field>
                            )}
                        />
                        
                        <Button
                            type="submit"
                            disabled={inviteMemberMutation.isPending}
                        >
                            {inviteMemberMutation.isPending ? "Loading ..." : "Send invite"}

                        </Button>
                    </FieldGroup>
                </form>
            </DialogContent>
        </Dialog>
    )
}
export default DialogInviteMember