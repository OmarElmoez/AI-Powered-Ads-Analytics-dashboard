import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { brandsKeys } from '@/lib/query-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Dispatch, SetStateAction } from 'react'
import { toast } from 'sonner';
import { deleteBrand } from '../services';

const DialogDeleteBrand = ({ openDialogDelete, setOpenDialogDelete }: { openDialogDelete: null | string, setOpenDialogDelete: Dispatch<SetStateAction<null | string>> }) => {
    const queryClient = useQueryClient();
    
    const deleteBrandMutation = useMutation({
        mutationFn: () => deleteBrand(openDialogDelete!),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: brandsKeys.allBrands() })
            setOpenDialogDelete(null)
            toast.success("removed brand success");
        },
        meta: {
            disableSuccessToast: true,
        }
    });

    const handleDeleteBrand = () => {
        deleteBrandMutation.mutate();
    }

    return (
        <Dialog open={!!openDialogDelete} onOpenChange={() => setOpenDialogDelete(null)}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Are you sure you want to remove this Brand? </DialogTitle>
                    <DialogDescription>
                        This action cannot be reversed.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className='mt-5'>
                    <Button variant={"destructive"} onClick={handleDeleteBrand} disabled={deleteBrandMutation?.isPending}>{deleteBrandMutation?.isPending ? "Loading..." : "Delete"} </Button>
                    <DialogClose asChild>
                        <Button variant={"outline"} className='w-full sm:w-fit'>Cancel</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default DialogDeleteBrand
