import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { collaborationKeys } from '@/lib/query-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Dispatch, SetStateAction } from 'react'
import { deleteMemberInvite } from '../services';
import { toast } from 'sonner';

const DialogDeleteMember = ({ openDialogDelete, setOpenDialogDelete }: { openDialogDelete: null | string, setOpenDialogDelete: Dispatch<SetStateAction<null | string>> }) => {
    const queryClient = useQueryClient();
    const deleteMemberMutation = useMutation({
        mutationFn: () => deleteMemberInvite(openDialogDelete!),
        onSuccess: async (data) => {
            if (!data.billingUrl) {
                await queryClient.invalidateQueries({ queryKey: collaborationKeys.allCollaborations() })
            }
            setOpenDialogDelete(null)

            toast.success(
                data.message ??
                    (data.billingUrl
                        ? "Member removed. Redirecting to Shopify to confirm the annual seat change."
                        : "Delete member successfully!"),
            );

            if (data.billingUrl) {
                window.location.href = data.billingUrl;
            }
        },
        meta: {
            disableSuccessToast: true,
        }
    });

    const handleDeleteMember = () => {
        deleteMemberMutation.mutate();
    }

    return (
        <Dialog open={!!openDialogDelete} onOpenChange={() => setOpenDialogDelete(null)}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Are you sure you want to delete this member? </DialogTitle>
                    <DialogDescription>
                        This action cannot be reversed.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className='mt-5'>
                    <Button variant={"destructive"} onClick={handleDeleteMember} disabled={deleteMemberMutation?.isPending}>{deleteMemberMutation?.isPending ? "Loading..." : "Delete"} </Button>
                    <DialogClose asChild>
                        <Button variant={"outline"} className='w-full sm:w-fit'>Cancel</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default DialogDeleteMember
