import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const DialogInviteMember = () => {
    return (
        <Dialog>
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

            </DialogContent>
        </Dialog>
    )
}
export default DialogInviteMember