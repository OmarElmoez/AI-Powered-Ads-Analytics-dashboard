import { useAuthStore } from "@/features/auth/store"
import DialogInviteMember from "../components/DialogInviteMember"
import TableMembers from "../components/TableMembers"
import { useSubscription } from "@/features/billing/hooks";

const Collaboration = () => {
    const { user } = useAuthStore();
    const {subscriptionUser} = useSubscription();
    return (
        <>
            <header>
                <h1 className="text-2xl font-semibold mb-4">Collaborators</h1>
                <p className="text-muted-foreground">your workspace is on the {subscriptionUser?.planType} plan you can add up to 5 users</p>
            </header>
            {user?.role === "Owner" &&
                <section className="flex items-center justify-end  mt-3">
                    <DialogInviteMember />
                </section>
            }
            <section className="mt-3">
                <TableMembers />
            </section>
        </>
    )
}

export default Collaboration