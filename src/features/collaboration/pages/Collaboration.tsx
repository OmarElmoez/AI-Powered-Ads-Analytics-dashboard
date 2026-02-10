import { useAuthStore } from "@/features/auth/store"
import DialogInviteMember from "../components/DialogInviteMember"
import TableMembers from "../components/TableMembers"
import { useSubscription } from "@/features/billing/hooks";
import { useFlags } from "launchdarkly-react-client-sdk";

const Collaboration = () => {
    const { user } = useAuthStore();
    const { subscriptionUser } = useSubscription();
    const { activateAgencyFlow } = useFlags();

    return (
        <>

            <header>
                <div className="flex items-center justify-between mb-3">
                    <h1 className="text-xl sm:text-2xl font-semibold ">Collaborators</h1>
                    <DialogInviteMember hidden={user?.role !== "Owner"} />
                </div>

                <p className="text-sm sm:text-base text-muted-foreground mb-2">
                    Manage your workspace collaborators here. Owner can invite both <strong>Brands</strong> and <strong>Agencies</strong> to your team.
                </p>
                <p className="text-sm sm:text-base text-muted-foreground mb-4">
                    Your workspace is on the <strong>{subscriptionUser?.planType}</strong> plan.
                    Owner can add up to {subscriptionUser && subscriptionUser?.seatsNumber < 0 ? "Unlimited" : (subscriptionUser?.seatsNumber || 0) + 1} users.
                </p>
                <ul className="text-xs sm:text-sm text-muted-foreground list-disc list-inside">
                    <li>
                        <strong>Brand:</strong>
                        <ul className="list-disc list-inside ml-5 mt-1">
                            <li>Owner can invite new brand users to your team.</li>
                            <li>If the user is already part of your team, they cannot be added again.</li>
                            <li>Otherwise, they'll receive an invitation email to join.</li>
                        </ul>
                    </li>

                    <li className="mt-2">
                        <strong>Agency
                            {!activateAgencyFlow && <em> (coming soon) </em>}
                            :</strong>
                        <ul className="list-disc list-inside ml-5 mt-1">
                            <li>Owner can invite agencies to your team.</li>
                            <li>Existing agencies will be notified.</li>
                            <li>New agencies will receive an invitation email.</li>
                        </ul>
                    </li>
                </ul>
            </header>

            <section className="mt-3">
                <TableMembers />
            </section>
        </>
    )
}

export default Collaboration