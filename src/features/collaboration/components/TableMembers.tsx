import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { CircleCheck, Ellipsis, Trash, User, UsersRound } from "lucide-react";
import { useState } from "react";
import DialogDeleteMember from "./DialogDeleteMember";
import { useCollaborations } from "../hooks";
import type { TCombainedMembers, TMemberPendingInvitations, TMemberSeatsInvitations } from "../types";
import { useAuthStore } from "@/features/auth/store";
import { toast } from "sonner";
import SkeletonTable from "@/components/shared/SkeletonTable";
import FaildLoadData from "@/components/shared/FaildLoadData";


const TableMembers = () => {

    const [openDialogDelete, setOpenDialogDelete] = useState<null | string>(null);
    const { user } = useAuthStore();
    const {
        collaborations,
        isLoadingCollaborations,
        isErrorFetchCollaboration,
        ErrorFetchCollaboration,
        refetchCollaboartion
    } = useCollaborations();

    const collaborationsCombined: TCombainedMembers[] = [

        ...(collaborations?.seats || []).map((member: TMemberSeatsInvitations) =>
        ({
            userId: member?.userId,
            email: member?.user?.email,
            firstName: member?.user?.firstName,
            lastName: member?.user?.lastName,
            role: member?.user?.role,
            image: member?.user?.image,
            status: "accepted",
            organization_type: member?.user?.organization_type || "Brand",
            isRestricted: member?.isRestricted,
        })),
        ...(collaborations?.pendingInvitations || [])?.map((member: TMemberPendingInvitations) =>
        ({
            userId: member?.id,
            email: member?.email,
            firstName: "",
            lastName: "",
            role: member?.role,
            status: "pending",
            organization_type: member?.organizationType,
            isRestricted: false,
        })),
    ];

    const handleOpenDeleteDialog = (member: TCombainedMembers) => {
        if (member?.userId === user?.id) {
            toast.error("cannot delete your account ");
            return;
        }
        setOpenDialogDelete(member?.userId);
    }



    if (isLoadingCollaborations) return <SkeletonTable column={3} row={3} />
    if (isErrorFetchCollaboration) return <FaildLoadData refetch={refetchCollaboartion} text={ErrorFetchCollaboration?.message} />

    return (
        <>

            <div className="border rounded-lg overflow-hidden">

                <Table >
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
                            {user?.role === "Owner" &&
                                <TableHead
                                    className=" w-[225px]"
                                    icon={<CircleCheck className="w-5 h-5" />}
                                >
                                    Action
                                </TableHead>
                            }
                        </TableRow>
                    </TableHeader>
                    <TableBody>

                        {collaborationsCombined && collaborationsCombined?.length > 0 ? collaborationsCombined?.map((member: TCombainedMembers) => (
                            <TableRow key={member.userId} className="w-full divide-x divide-accent">
                                <TableCell className="font-medium flex gap-3">
                                    <Avatar className="h-12 w-12 rounded-lg ">
                                        <AvatarImage src={member?.image} alt={member?.email} />
                                        <AvatarFallback className="h-12 w-12 rounded-lg border-3">{member?.email?.slice(0, 2)?.toUpperCase()}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <h4>{member?.firstName ? member?.firstName + " " + member?.lastName : "Not Name"}</h4>
                                        <p className="text-muted-foreground">{member?.email}</p>
                                    </div>
                                </TableCell>

                                <TableCell className={cn(" font-medium")}>
                                    {member?.organization_type === "Agency" ?
                                        member?.role === "Owner" ?
                                            "Agency Owner" :
                                            "Agency Staff" :
                                        member?.organization_type === "Brand" ?
                                            member?.role === "Owner" ?
                                                "Brand Owner" :
                                                "Brand Staff"
                                            : ""}
                                    {member?.role === "Owner" && member?.organization_type === "Brand" &&
                                        <>
                                            <br />
                                            <span className="text-xs text-muted-foreground">Finance (View and manage)</span>
                                        </>
                                    }

                                    {member?.status === "pending" &&
                                        <>
                                            <br />
                                            <span className="text-xs text-muted-foreground">pending...</span>
                                        </>
                                    }
                                    {member?.isRestricted &&
                                        <>
                                            <br />
                                            <span className="text-xs text-muted-foreground">Restricted</span>
                                        </>
                                    }
                                </TableCell>
                                {user?.role === "Owner" &&
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Ellipsis />
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent className="w-56" align="start">
                                                <DropdownMenuItem onClick={() => handleOpenDeleteDialog(member)}>
                                                    <Trash />
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                }
                            </TableRow>
                        )) :
                            <TableRow>
                                <TableCell colSpan={user?.role === "Owner" ? 3 : 2} className='text-center font-medium p-6 text-muted-foreground'>
                                    No Member found
                                </TableCell>
                            </TableRow>
                        }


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