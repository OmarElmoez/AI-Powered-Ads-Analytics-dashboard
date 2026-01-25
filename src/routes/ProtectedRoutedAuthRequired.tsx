import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/features/auth/store";
import { useSubscription } from "@/features/billing/hooks";
import { useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoutedAuthRequired = ({ children, setup = false }: { children: ReactNode, setup?: boolean }) => {
    const { user, isPending } = useAuthStore();
    const { subscriptionUser, isLoadingSubscription } = useSubscription();
    const navigate = useNavigate();

    useEffect(() => {
        if (isPending || isLoadingSubscription) return;

        if (!user) {
            navigate("/auth/sign-in", { replace: true });
            return;
        }

        if ((!user?.role || !user?.organization_type) && !setup) {
            navigate("/auth/organization-type", { replace: true });
            return
        }

        if (user?.organization_type === "Brand" && (!subscriptionUser || subscriptionUser.status === "Canceled")) {
            navigate("/plans", { replace: true });
            return;
        }


        if (user?.organization_type === "Brand" && (subscriptionUser && subscriptionUser.status !== "Canceled") && setup) {
            navigate("/", { replace: true });
            return;
        }


        if (user?.organization_type === "Agency" && setup) {
            navigate("/", { replace: true });
            return;
        }

    }, [isPending, user, subscriptionUser, isLoadingSubscription, navigate]);

    if (isPending || isLoadingSubscription) return <div className=" h-screen flex justify-center items-center">
        <Spinner />
    </div>



    return children
}

export default ProtectedRoutedAuthRequired