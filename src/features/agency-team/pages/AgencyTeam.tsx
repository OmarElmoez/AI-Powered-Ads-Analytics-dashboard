import { useAuthStore } from "@/features/auth/store";
import DialogInviteAgencyMember from "../components/DialogInviteAgencyMember"
import TableAgencyTeam from "../components/TableAgencyTeam";

const AgencyTeam = () => {
    const { user } = useAuthStore();
    return (
        <>
            <header className="flex justify-between items-center">
                <h1 className="text-xl md:text-2xl font-semibold">Agency Team</h1>
                {user?.role === "Owner" &&
                    <DialogInviteAgencyMember />
                }
            </header>
            <h4 className="text-sm text-muted-foreground">Manage your agency team from one place.</h4>

            <section className="mt-3">
                <TableAgencyTeam />
            </section>
        </>
    )
}

export default AgencyTeam