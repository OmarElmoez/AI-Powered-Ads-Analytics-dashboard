import FaildLoadData from "@/components/shared/FaildLoadData"
import SkeletonTable from "@/components/shared/SkeletonTable"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useGetAgencyTeam } from "../hooks"
import { useAuthStore } from "@/features/auth/store"
import { useState } from "react"
import { toast } from "sonner"
import DialogDeleteAgencyMember from "./DialogDeleteAgencyMember"
import type {  TCombainedMembersAgencySchema, TPendingTeamMemberSchema, TTeamMemberSchema } from "../schema"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import DialogViewBrands from "./DialogViewBrands"


const TableAgencyTeam = () => {
    const { user } = useAuthStore();
    const [openDialogDelete, setOpenDialogDelete] = useState<null | string>(null);
    const [openDialogViewBrands, setOpenDialogViewBrands] = useState<null | TCombainedMembersAgencySchema>(null);
    const { agencyTeam, isErrorAgencyTeam, errorAgencyTeam, refetchAgencyTeam, isLoadingAgencyTeam } = useGetAgencyTeam();

    const handleOpenDeleteDialog = (userId: string) => {
        if (userId === user?.id) {
            toast.error("cannot delete your account ");
            return;
        }
        setOpenDialogDelete(userId);
    }


    const agencyTeamCombined: TCombainedMembersAgencySchema[] = [
        {
            userId: user?.id || "",
            email: user?.email || "",
            firstName: user?.firstName || "",
            lastName: user?.lastName || "",
            role: user?.role || "",
            status: "Accepted" as const,
            image: user?.image || "",
            brands: []
        },
        ...(agencyTeam?.teamMembers || []).map((member: TTeamMemberSchema) =>
        ({
            userId: member?.id,
            email: member?.email,
            firstName: member?.firstName,
            lastName: member?.lastName,
            role: member?.role,
            image: member?.image || "",
            status: "Accepted" as const,
            brands: member?.brands || [],
        })),
        ...(agencyTeam?.pendingInvitations || [])?.map((member: TPendingTeamMemberSchema) =>
        ({
            userId: member?.id,
            email: member?.email,
            firstName: "",
            lastName: "",
            role: member?.role,
            status: "Pending" as const,
            image: "",
            brands: [],
        })),
    ];


    if (isLoadingAgencyTeam) return <SkeletonTable column={3} row={3} />
    if (isErrorAgencyTeam) return <FaildLoadData refetch={refetchAgencyTeam} text={errorAgencyTeam?.message} />


    return (
        <>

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
                                Role
                            </TableHead>
                            <TableHead>
                                Action
                            </TableHead>

                        </TableRow>
                    </TableHeader>
                    <TableBody>

                        {agencyTeam && agencyTeamCombined?.length > 0 ? agencyTeamCombined?.map((member) => (
                            <TableRow key={member?.userId} className="w-full divide-x divide-accent">
                                <TableCell className="font-medium flex gap-3 items-center">
                                    <Avatar className="h-12 w-12 rounded-lg ">
                                        <AvatarImage src={member?.image || ""} alt={member?.firstName} />
                                        <AvatarFallback className="h-12 w-12 rounded-lg border-3">{member?.email?.slice(0, 2)?.toUpperCase()}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <h4>{member?.firstName ? member?.firstName + " " + member?.lastName : "Not Name"}</h4>
                                        <p className="text-muted-foreground">{member?.email}</p>
                                    </div>
                                </TableCell>

                                <TableCell className={cn(member?.status === "Accepted" ? "text-green-500" : "text-blue-400", "font-medium")}>
                                    {member?.status}

                                </TableCell>
                                <TableCell className="font-semibold">
                                    {member?.role === "Owner" ? "Agency Owner" : "Agency Staff"}
                                </TableCell>

                                <TableCell>
                                    {user?.role === "Owner" && member?.userId !== user?.id ?
                                        <div className="flex items-center gap-2">
                                            <Button variant={"destructive"} size={"sm"} onClick={() => handleOpenDeleteDialog(member?.userId)}>
                                                Delete
                                            </Button>
                                            {member?.status === "Accepted" && <Button variant={"outline"} size={"sm"} onClick={() => setOpenDialogViewBrands(member)}>
                                                View Brands
                                            </Button>}
                                        </div>
                                        : "-"
                                    }
                                </TableCell>


                            </TableRow>
                        )) :
                            <TableRow>
                                <TableCell colSpan={3} className='text-center font-medium p-6 text-muted-foreground'>
                                    No Agency Member found
                                </TableCell>
                            </TableRow>
                        }


                    </TableBody>
                </Table>

            </div >


            <DialogDeleteAgencyMember
                openDialogDelete={openDialogDelete}
                setOpenDialogDelete={setOpenDialogDelete}
            />
            <DialogViewBrands
                openDialogViewBrands={openDialogViewBrands}
                setOpenDialogViewBrands={setOpenDialogViewBrands}
            />
        </>

    )
}

export default TableAgencyTeam