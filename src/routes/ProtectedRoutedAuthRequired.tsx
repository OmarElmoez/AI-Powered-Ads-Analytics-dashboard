import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/features/auth/store";
import { useSubscription } from "@/features/billing/hooks";
import { hasActiveSubscription } from "@/features/billing/utils/subscription";
import { type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoutedAuthRequired = ({ children, setup = false }: { children: ReactNode, setup?: boolean }) => {
    const { user, isPending } = useAuthStore();
    const { subscriptionUser, isLoadingSubscription, isFetchedSubscription, isErrorSubscription } = useSubscription();
    const location = useLocation();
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

    if (!user) {
        return <Navigate to="/auth/sign-in" replace />
    }


    if ((!user?.role || !user?.organization_type) && !setup) {
        return <Navigate to="/auth/organization-type" replace />
    }

    if (isBrandUser && !hasEntitledSubscription) {
        const searchParams = new URLSearchParams(location.search);
        const isShopifyRedirect =
            location.pathname === "/settings/data-sources" &&
            searchParams.get("platform") === "shopify";

        if (isShopifyRedirect) {
            searchParams.delete("platform");
            searchParams.set("returnTo", "/plans");

            if (!searchParams.has("interval")) {
                searchParams.set("interval", "Monthly");
            }

            return (
                <Navigate
                    to={`/plans/shopify?${searchParams.toString()}`}
                    replace
                />
            );
        }

        return <Navigate to="/plans" replace />
    }

    if (isBrandUser && hasEntitledSubscription && setup) {
        return <Navigate to="/" replace />
    }

    if (user?.organization_type === "Agency" && setup) {
        return <Navigate to="/" replace />
    }

    return children
}

export default ProtectedRoutedAuthRequired
