import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/features/auth/store";
import { useSubscription } from "@/features/billing/hooks";
import { hasActiveSubscription } from "@/features/billing/utils/subscription";
import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoutedNotAuthRequired = ({ children }: { children: ReactNode }) => {
    const { user, isPending } = useAuthStore();
    const { subscriptionUser, isLoadingSubscription, isFetchedSubscription, isErrorSubscription } = useSubscription();
    const isBrandUser = user?.organization_type === "Brand";
    const hasEntitledSubscription = hasActiveSubscription(
        subscriptionUser,
        isErrorSubscription,
    );
    const isResolvingBrandSubscription =
        isBrandUser &&
        !isLoadingSubscription &&
        !isFetchedSubscription &&
        !isErrorSubscription;

    if (isPending || isLoadingSubscription || isResolvingBrandSubscription) return <div className=" h-screen flex justify-center items-center">
        <Spinner />
    </div>

    if (user) {
        if (!user?.organization_type) {
            return <Navigate to="/auth/organization-type" replace />
        }

        if (user?.organization_type === "Agency") {
            return <Navigate to="/" replace />
        }

        if (isBrandUser && !hasEntitledSubscription) {
            return <Navigate to="/plans" replace />
        }

        if (isBrandUser && hasEntitledSubscription) {
            return <Navigate to="/" replace />
        }
    }

    return children
}

export default ProtectedRoutedNotAuthRequired
