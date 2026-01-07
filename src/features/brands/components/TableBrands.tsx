import FaildLoadData from "@/components/shared/FaildLoadData"
import SkeletonTable from "@/components/shared/SkeletonTable"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trash } from "lucide-react"
import { useGetBrands } from "../hooks"


const TableBrands = () => {

    const { brands, isErrorBrands, errorBrands, refetchBrands, isLoadingBrands } = useGetBrands();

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

                        <TableHead
                            className=" w-[225px]"
                        >
                            Action
                        </TableHead>

                    </TableRow>
                </TableHeader>
                <TableBody>

                    {brands && brands?.length > 0 ? brands?.map((brand) => (
                        <TableRow key={brand?.brand?.name} className="w-full divide-x divide-accent">
                            <TableCell className="font-medium flex gap-3 items-center">
                                <Avatar className="h-10 w-10 rounded-lg ">
                                    <AvatarImage src={brand?.brand?.logo || ""} alt={brand?.brand?.name} />
                                    <AvatarFallback className="h-12 w-12 rounded-lg border-3">{brand?.brand?.name?.slice(0, 2)?.toUpperCase()}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="text-muted-foreground">{brand?.brand?.name}</p>
                                </div>
                            </TableCell>

                            <TableCell>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant={"outline"}>Manage Brand</Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-56" align="start">
                                        <DropdownMenuItem>
                                            <Trash />
                                            Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    )) :
                        <TableRow>
                            <TableCell colSpan={3} className='text-center font-medium p-6 text-muted-foreground'>
                                No Brands found
                            </TableCell>
                        </TableRow>
                    }


                </TableBody>
            </Table>
        </div>
    )
}

export default TableBrands