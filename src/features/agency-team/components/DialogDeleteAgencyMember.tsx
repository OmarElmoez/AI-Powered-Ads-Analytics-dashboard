import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import type { Dispatch, SetStateAction } from 'react'
import { useDeleteAgencyMember } from '../hooks';

const DialogDeleteAgencyMember = ({ openDialogDelete, setOpenDialogDelete }: { openDialogDelete: null | string, setOpenDialogDelete: Dispatch<SetStateAction<null | string>> }) => {

    const deleteAgencyMemberMutation = useDeleteAgencyMember();

    const handleDeleteMember = () => {
        deleteAgencyMemberMutation.mutate(openDialogDelete!, {
            onSuccess: () => {
                setOpenDialogDelete(null);
            },
        });
    };


    return (
        <Dialog open={!!openDialogDelete} onOpenChange={() => setOpenDialogDelete(null)}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Are you sure you want to delete this member?</DialogTitle>
                    <DialogDescription>
                        This action cannot be reversed.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className='mt-5'>
                    <Button
                        variant={"destructive"}
                        onClick={handleDeleteMember}
                        disabled={deleteAgencyMemberMutation?.isPending}>
                        {deleteAgencyMemberMutation?.isPending ? "Loading..." : "Delete"}
                    </Button>
                    <DialogClose asChild>
                        <Button variant={"outline"} className='w-full sm:w-fit'>Cancel</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default DialogDeleteAgencyMember
