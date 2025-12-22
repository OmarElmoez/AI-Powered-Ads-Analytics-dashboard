import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { CircleCheck, Ellipsis, Trash, User, UsersRound } from "lucide-react";
import { useState } from "react";
import DialogDeleteMember from "./DialogDeleteMember";


const TEAMS = [
    {
        id: "1",
        name: "ahmed rashad",
        email: "rashad@otomatica.tech",
        role: "brand owner",
        pending: false,
    },
    {
        id: "2",
        name: "john doe",
        email: "john@otomatica.tech",
        role: "brand staff",
        pending: false,
    },
    {
        id: "3",
        name: "jane smith",
        email: "jane@otomatica.tech",
        role: "brand staff",
        pending: true,
    }
]
const TableMembers = () => {
    const [openDialogDelete, setOpenDialogDelete] = useState<null | string>(null);

    return (
        <>

            <div className="border rounded-lg overflow-hidden">

                <Table className="md:table-fixed">
                    <TableHeader className=" rounded-3xl">
                        <TableRow className="divide-x divide-accent">
                            <TableHead icon={<UsersRound />} >
                                Member
                            </TableHead>
                            <TableHead
                                icon={<User />}
                            >
                                Role
                            </TableHead>
                            <TableHead
                                className=" w-[225px]"
                                icon={<CircleCheck className="w-5 h-5" />}
                            >
                                Action
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {TEAMS.map((member) => (
                            <TableRow key={member.id} className="w-full divide-x divide-accent">
                                <TableCell className="font-medium flex gap-3">
                                    <Avatar className="h-12 w-12 rounded-lg border-3">
                                        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <h4 className="text-lg">{member.name}</h4>
                                        <p className="text-muted-foreground">{member.email}</p>
                                    </div>
                                </TableCell>

                                <TableCell className={cn("text-green-500 font-medium", member.role === "brand owner" ? "text-green-500" : "text-blue-400")}>
                                    {member.role}
                                    {member.pending === true &&
                                        <>
                                            <br />
                                            <span className="text-xs text-yellow-500">pending...</span>
                                        </>

                                    }
                                </TableCell>
                                <TableCell className="">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Ellipsis />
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
                        ))}


                    </TableBody>
                </Table>
            </div>

            <DialogDeleteMember
                openDialogDelete={openDialogDelete}
                setOpenDialogDelete={setOpenDialogDelete}
            />

        </>
    )
}

export default TableMembers