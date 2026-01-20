import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { useState } from "react"
import { useInviteAgencyMember } from "../hooks"
import { inviteAgencyMemberSchema, type TInviteAgencyMember } from "../schema"

const DialogInviteAgencyMember = () => {
    const [open, setOpen] = useState<boolean>(false)
    const form = useForm<TInviteAgencyMember>({
        resolver: zodResolver(inviteAgencyMemberSchema),
        defaultValues: {
            email: "",
            role: "",
        },
    })

    const inviteAgencyMemberMutation = useInviteAgencyMember();

    const onSubmit = (data: TInviteAgencyMember) => {
        inviteAgencyMemberMutation.mutate(data, {
            onSuccess: () => {
                form.reset();
                setOpen(false);
            },
        });
    };


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size={"lg"}>Invite Member</Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Invite Agency Member</DialogTitle>
                    <DialogDescription>
                        Invite a new Agency member to your team.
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
                            name="role"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="role" data-required={true}>
                                        Select role
                                    </FieldLabel>
                                    <Select value={field.value} onValueChange={field.onChange} >
                                        <SelectTrigger aria-invalid={fieldState.invalid}>
                                            <SelectValue placeholder="Select role" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Member">Agency Staff</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </Field>
                            )}
                        />

                        <Button
                            type="submit"
                            disabled={inviteAgencyMemberMutation.isPending}
                        >
                            {inviteAgencyMemberMutation.isPending ? "Loading ..." : "Send invite"}

                        </Button>

                    </FieldGroup>
                </form>
            </DialogContent>
        </Dialog>
    )
}
export default DialogInviteAgencyMember