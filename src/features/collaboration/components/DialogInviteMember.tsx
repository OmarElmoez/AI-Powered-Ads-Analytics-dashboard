import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Controller, useForm } from "react-hook-form"
import { inviteMemberSchema, type TInviteMember } from "../schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { sendInviteCollaboration } from "../services"
import { collaborationKeys } from "@/lib/query-keys"
import { useState } from "react"


const DialogInviteMember = ({ hidden }: { hidden: boolean }) => {
    const [open, setOpen] = useState<boolean>(false)
    const queryClient = useQueryClient();
    const form = useForm<TInviteMember>({
        resolver: zodResolver(inviteMemberSchema),
        defaultValues: {
            email: "",
            role: "",
        },
    })

    const inviteMemberMutation = useMutation({
        mutationFn: (data: TInviteMember) => sendInviteCollaboration(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: collaborationKeys.allCollaborations() })
            form.reset();
            setOpen(false)
        },
        meta: {
            successMessage: "Invite Memeber Successfully !"
        }
    });

    const onSubmit = async (data: TInviteMember) => {
        inviteMemberMutation.mutate(data);
    }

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

                        <Controller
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