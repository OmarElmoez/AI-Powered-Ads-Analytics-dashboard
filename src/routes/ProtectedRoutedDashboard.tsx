import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/features/auth/store";
import { useSubscription } from "@/features/billing/hooks";
import { useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoutedDashboard = ({ children }: { children: ReactNode }) => {
    const { user, isPending } = useAuthStore();
    const { subscriptionUser, isLoadingSubscription } = useSubscription();
    const navigate = useNavigate();

    useEffect(() => {
        if (isPending || isLoadingSubscription) return;

        if (!user) {
            navigate("/auth/sign-in");
            return;
        }

        if (!user?.role || !user?.organization_type) {
            navigate("/auth/organization-type", { replace: true });
            return
        }

        // if (!user?.brand && !user?.agencyId) {
        //     if (user?.organization_type === "Brand") {
        //         navigate('/auth/setup-brand', { replace: true })
        //         return
        //     }

        //     if (user?.organization_type === "Agency") {
        //         navigate('/auth/setup-agency', { replace: true })
        //         return
        //     }
        // }

        if (user?.brand && (!subscriptionUser || subscriptionUser.status === "Canceled")) {
            navigate("/plans");
            return;
        }

    }, [isPending, user, subscriptionUser, isLoadingSubscription, navigate]);

    if (isPending || isLoadingSubscription) return <div className=" h-screen flex justify-center items-center">
        <Spinner />
    </div>
    return children
}

export default ProtectedRoutedDashboard