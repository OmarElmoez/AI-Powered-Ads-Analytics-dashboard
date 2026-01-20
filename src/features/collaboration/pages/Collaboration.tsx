import { useAuthStore } from "@/features/auth/store"
import DialogInviteMember from "../components/DialogInviteMember"
import TableMembers from "../components/TableMembers"
import { useSubscription } from "@/features/billing/hooks";

const Collaboration = () => {
    const { user } = useAuthStore();
    const { subscriptionUser } = useSubscription();

    return (
        <>
            <header>
                <h1 className="text-2xl font-semibold mb-4">Collaborators</h1>
                <p className="text-muted-foreground">your workspace is on the {subscriptionUser?.planType} plan you can add up to {(subscriptionUser?.seatsNumber || 0) + 1 } users</p>
            </header>
            <section className="flex items-center justify-end  mt-3">
                <DialogInviteMember hidden={user?.role !== "Owner"} />
            </section>
            <section className="mt-3">
                <TableMembers />
            </section>
        </>
    )
}

export default Collaboration