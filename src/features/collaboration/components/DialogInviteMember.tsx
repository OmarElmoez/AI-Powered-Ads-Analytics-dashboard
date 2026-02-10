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


const DialogInviteMember = ({ availableSeats }: { availableSeats: number }) => {
    const showBillingAlert = availableSeats === 0;
    const [agreeBilling, setAgreeBilling] = useState(false);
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
        if (showBillingAlert && !agreeBilling) return;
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
                <Button size={"lg"}>Invite</Button>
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

                        {showBillingAlert &&
                            <div className="rounded-lg border border-yellow-300 bg-yellow-50 dark:bg-transparent p-4 text-sm">
                                <p className="text-yellow-800 dark:text-yellow-600 mb-1">
                                    Adding this member will increase your subscription cost.
                                    Do you want to continue?
                                </p>
                                {!agreeBilling &&
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={() => setAgreeBilling(true)}
                                    >
                                        yes
                                    </Button>
                                }
                            </div>
                        }
                        <Button
                            type="submit"
                            disabled={inviteMemberMutation.isPending || (showBillingAlert && !agreeBilling)}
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