import FaildLoadData from "@/components/shared/FaildLoadData"
import SkeletonTable from "@/components/shared/SkeletonTable"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useGetBrands } from "../hooks"
import { cn } from "@/lib/utils"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { useBrandStore } from "../store"
import { useAuthStore } from "@/features/auth/store"
import { useState } from "react"
import DialogDeleteBrand from "./DialogDeleteBrand"


const TableBrands = () => {
    const [openDialogDelete, setOpenDialogDelete] = useState<null | string>(null);
    const { brands, isErrorBrands, errorBrands, refetchBrands, isLoadingBrands } = useGetBrands();
    const { user } = useAuthStore()
    const setSelectBrandForConnection = useBrandStore((state) => state?.setSelectBrandForConnection);
    if (isLoadingBrands) return <SkeletonTable column={3} row={3} />
    if (isErrorBrands) return <FaildLoadData refetch={refetchBrands} text={errorBrands?.message} />

    return (
        <div className="border rounded-lg overflow-hidden">

            <Table className="lg:table-fixed">
                <TableHeader className=" rounded-3xl">
                    <TableRow className="divide-x divide-accent">

                        <TableHead  >
                            Member
                        </TableHead>

                        <TableHead>
                            Status
                        </TableHead>

                        <TableHead>
                            Manage Brand
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>

                    {brands && brands?.length > 0 ? brands?.map((brand) => (
                        <TableRow key={brand?.brand?.name} className="w-full divide-x divide-accent">
                            <TableCell className="font-medium flex gap-3 items-center">
                                <Avatar className="h-12 w-12 rounded-lg ">
                                    <AvatarImage src={brand?.brand?.logo || ""} alt={brand?.brand?.name} />
                                    <AvatarFallback className="h-12 w-12 rounded-lg border-3">{brand?.brand?.name?.slice(0, 2)?.toUpperCase()}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="text-muted-foreground">{brand?.brand?.name}</p>
                                </div>
                            </TableCell>

                            <TableCell className={cn(brand.status === "Active" ? "text-green-500" : "text-blue-400", "font-medium")}>
                                {brand?.status}

                            </TableCell>

                            <TableCell className="flex gap-3">
                                {brand?.status === "Active" ?
                                    <Link to={`/settings/data-sources`} onClick={() => setSelectBrandForConnection(brand?.brandId)}>
                                        <Button variant={"outline"}>
                                            Manage Account
                                        </Button>
                                    </Link> : "-"}

                                {brand?.status === "Active" && user?.role === "Owner" ?
                                    <Link
                                        to={`/settings/brands/invite/${brand?.brandId}`}
                                        onClick={() => setSelectBrandForConnection(brand?.brandId)}
                                    >
                                        <Button
                                            variant={"secondary"}
                                            className="border"
                                        >
                                            Invite Members
                                        </Button>
                                    </Link>
                                    : ""}

                                {brand?.status === "Active" && user?.role === "Owner" ?

                                    <Button
                                        variant={"destructive"}
                                        className="border"
                                        onClick={() =>  setOpenDialogDelete(brand?.brandId)}
                                    >
                                        Remove
                                    </Button>

                                    : ""}

                            </TableCell>
                        </TableRow>
                    )) :
                        <TableRow>
                            <TableCell colSpan={3} className='text-center font-medium p-6 text-muted-foreground'>
                                No brands found
                            </TableCell>
                        </TableRow>
                    }


                </TableBody>
            </Table>

            <DialogDeleteBrand
                openDialogDelete={openDialogDelete}
                setOpenDialogDelete={setOpenDialogDelete}
            />
        </div>
    )
}

export default TableBrands