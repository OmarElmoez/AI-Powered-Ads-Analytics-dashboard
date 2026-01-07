import FaildLoadData from "@/components/shared/FaildLoadData"
import SkeletonTable from "@/components/shared/SkeletonTable"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { Trash } from "lucide-react"

const BRANDS = [
    {
        name: "adlyft",
        image: "https://as2.ftcdn.net/jpg/00/84/99/81/1000_F_84998124_ND54CwERY6RqH3smQzSnsIer0kSrAPiN.jpg",
        status: "Pending"
    },

    {
        name: "commando",
        image: "https://as2.ftcdn.net/jpg/00/84/99/81/1000_F_84998124_ND54CwERY6RqH3smQzSnsIer0kSrAPiN.jpg",
        status: "Active"
    },
    {
        name: "otomatike",
        image: "https://as2.ftcdn.net/jpg/00/84/99/81/1000_F_84998124_ND54CwERY6RqH3smQzSnsIer0kSrAPiN.jpg",
        status: "Active"
    },


]

const TableBrands = () => {

    if (false) return <SkeletonTable column={3} row={3} />
    if (false) return <FaildLoadData refetch={() => { }} text={""} />
    return (
        <div className="border rounded-lg overflow-hidden">

            <Table className="lg:table-fixed">
                <TableHeader className=" rounded-3xl">
                    <TableRow className="divide-x divide-accent">
                        <TableHead  >
                            Member
                        </TableHead>
                        <TableHead
                        >
                            Status
                        </TableHead>
                        <TableHead
                            className=" w-[225px]"
                        >
                            Action
                        </TableHead>

                    </TableRow>
                </TableHeader>
                <TableBody>

                    {BRANDS && BRANDS?.length > 0 ? BRANDS?.map((member) => (
                        <TableRow key={member.name} className="w-full divide-x divide-accent">
                            <TableCell className="font-medium flex gap-3 items-center">
                                <Avatar className="h-10 w-10 rounded-lg ">
                                    <AvatarImage src={member?.image} alt={member?.name} />
                                    <AvatarFallback className="h-12 w-12 rounded-lg border-3">{member?.name?.slice(0, 2)?.toUpperCase()}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="text-muted-foreground">{member?.name}</p>
                                </div>
                            </TableCell>

                            <TableCell className={cn("text-green-500 font-medium")}>
                                {member?.status === "Pending" ?
                                    <span className=" text-yellow-500">Pending Activation</span> :
                                    <span>Activation</span>
                                }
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