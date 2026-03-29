import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/features/auth/store";
import { useSubscription } from "@/features/billing/hooks";
import { isActiveSubscriptionStatus } from "@/features/billing/utils/subscription";
import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoutedNotAuthRequired = ({ children }: { children: ReactNode }) => {
    const { user, isPending } = useAuthStore();
    const { subscriptionUser, isLoadingSubscription } = useSubscription();

    if (isPending || isLoadingSubscription) return <div className=" h-screen flex justify-center items-center">
        <Spinner />
    </div>

    if (user) {
        if (!user?.organization_type) {
            return <Navigate to="/auth/organization-type" replace />
        }

        if (user?.organization_type === "Agency") {
            return <Navigate to="/" replace />
        }

        if (user?.organization_type === "Brand" && !isActiveSubscriptionStatus(subscriptionUser?.status)) {
            return <Navigate to="/plans" replace />
        }

        if (user?.organization_type === "Brand" && isActiveSubscriptionStatus(subscriptionUser?.status)) {
            return <Navigate to="/" replace />
        }
    }

    return children
}

export default ProtectedRoutedNotAuthRequired
