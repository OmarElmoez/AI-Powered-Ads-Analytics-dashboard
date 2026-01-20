import type { Dispatch, SetStateAction } from "react"
import type { TCombainedMembersAgencySchema } from "../schema"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const DialogViewBrands = ({
    openDialogViewBrands,
    setOpenDialogViewBrands
}: {
    openDialogViewBrands: null | TCombainedMembersAgencySchema,
    setOpenDialogViewBrands: Dispatch<SetStateAction<null | TCombainedMembersAgencySchema>>
}) => {

    return (
        <Dialog
            open={!!openDialogViewBrands}
            onOpenChange={() => setOpenDialogViewBrands(null)}
        >
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>
                        Brands access for {openDialogViewBrands?.firstName} {openDialogViewBrands?.lastName}
                    </DialogTitle>
                </DialogHeader>

                <div className="mt-4 space-y-3">
                    {openDialogViewBrands?.brands.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            This member has no assigned brands.
                        </p>
                    ) : (
                        openDialogViewBrands?.brands.map((item) => (
                            <div
                                key={item.brandId}
                                className="flex items-center justify-between rounded-lg border p-3"
                            >
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={item.brand.logo ?? undefined} />
                                        <AvatarFallback>
                                            {item?.brand?.name?.charAt(0).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>

                                    <span className="font-medium">
                                        {item?.brand?.name}
                                    </span>
                                </div>

                                <Badge
                                    variant={item.isRestricted ? "destructive" : "secondary"}
                                >
                                    {item.isRestricted ? "Restricted" : "Full access"}
                                </Badge>
                            </div>
                        ))
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default DialogViewBrands