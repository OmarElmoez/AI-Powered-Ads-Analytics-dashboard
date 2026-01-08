import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/features/auth/store";
import { useSubscription } from "@/features/billing/hooks";
import { useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoutedNotAuthRequired = ({ children }: { children: ReactNode }) => {
    const { user, isPending } = useAuthStore();
    const isFoundEmailInvite = sessionStorage.getItem("email-invite-agency") ? true : false
    const { subscriptionUser, isLoadingSubscription } = useSubscription();
    const navigate = useNavigate();

    useEffect(() => {
        if (isPending || isLoadingSubscription) return;

        if (user) {

            if (!user?.organization_type && !isFoundEmailInvite) {
                navigate("/auth/organization-type", { replace: true });
                return
            }

            if (!user?.organization_type && isFoundEmailInvite) {
                navigate("/auth/setup-workspace/agency", { replace: true });
                return
            }


            if ( user?.organization_type === "Agency") {
                navigate("/", { replace: true });
                return
            }


            if (user?.organization_type === "Brand" && (!subscriptionUser || subscriptionUser.status === "Canceled")) {
                navigate("/plans", { replace: true });
                return;
            }


            if (user?.organization_type === "Brand" && (subscriptionUser && subscriptionUser.status !== "Canceled")) {
                navigate("/", { replace: true });
                return;
            }

        }



    }, [isPending, user, subscriptionUser, isLoadingSubscription, navigate]);

    if (isPending) return <div className=" h-screen flex justify-center items-center">
        <Spinner />
    </div>



    return children
}

export default ProtectedRoutedNotAuthRequired