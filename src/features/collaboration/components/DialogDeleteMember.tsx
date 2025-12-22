import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import type { Dispatch, SetStateAction } from 'react'

const DialogDeleteMember = ({ openDialogDelete, setOpenDialogDelete }: { openDialogDelete: null | string, setOpenDialogDelete: Dispatch<SetStateAction<null | string>> }) => {
    return (
        <Dialog open={!!openDialogDelete} onOpenChange={() => setOpenDialogDelete(null)}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Are you sure delete this Member </DialogTitle>
                    <DialogDescription>
                        This action cannot be reversed.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className='mt-5'>
                    <Button variant={"destructive"}>Delete </Button>
                    <DialogClose asChild>
                        <Button variant={"outline"} className='w-full sm:w-fit'>Cancel</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default DialogDeleteMember
