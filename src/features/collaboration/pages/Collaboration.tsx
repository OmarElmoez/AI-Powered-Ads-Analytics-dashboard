import { useAuthStore } from "@/features/auth/store"
import DialogInviteMember from "../components/DialogInviteMember"
import TableMembers from "../components/TableMembers"
import { useFlags } from "launchdarkly-react-client-sdk";
import { useCollaborations } from "../hooks";
import SkeletonTable from "@/components/shared/SkeletonTable";
import FaildLoadData from "@/components/shared/FaildLoadData";

const Collaboration = () => {
    const { user } = useAuthStore();
    const { activateAgencyFlow } = useFlags();
    const {
        collaborations,
        isLoadingCollaborations,
        isErrorFetchCollaboration,
        ErrorFetchCollaboration,
        refetchCollaboartion
    } = useCollaborations();
    return (
        <>

            <header>
                <div className="flex items-center justify-between mb-3">
                    <h1 className="text-xl sm:text-2xl font-semibold ">Collaborators</h1>
                    {user?.role === "Owner" && <DialogInviteMember availableSeats={collaborations?.subscription?.availableSeats} />}
                </div>

                <p className="text-sm sm:text-base text-muted-foreground mb-2">
                    Manage your workspace collaborators here. The owner can invite both <strong>Brands</strong> and <strong>Agencies</strong> to your team.
                </p>
                <p className="text-sm sm:text-base text-muted-foreground mb-4">
                    Your workspace is on the <strong>{collaborations?.subscription?.planType}</strong> plan.
                    The owner can add up to {collaborations?.subscription?.totalSeats} users.
                </p>
                <ul className="text-xs sm:text-sm text-muted-foreground list-disc list-inside">
                    <li>
                        <strong>Brand:</strong>
                        <ul className="list-disc list-inside ml-5 mt-1">
                            <li>The owner can invite new brand users to your team.</li>
                            <li>If a user is already part of another team, they cannot be added again.</li>
                            <li>Otherwise, they'll receive an invitation email to join.</li>
                        </ul>
                    </li>

                    <li className="mt-2">
                        <strong>Agency
                            {!activateAgencyFlow && <em> (coming soon) </em>}
                            :</strong>
                        <ul className="list-disc list-inside ml-5 mt-1">
                            <li>The owner can invite agencies to your team.</li>
                            <li>Existing agencies will be notified.</li>
                            <li>New agencies will receive an invitation email.</li>
                        </ul>
                    </li>
                </ul>
            </header>

            <section className="mt-3">
                {isLoadingCollaborations && <SkeletonTable column={3} row={3} />}
                {isErrorFetchCollaboration && <FaildLoadData refetch={refetchCollaboartion} text={ErrorFetchCollaboration?.message} />}
                {!isLoadingCollaborations && !isErrorFetchCollaboration && <TableMembers collaborations={collaborations} />}
            </section>
        </>
    )
}

export default Collaboration