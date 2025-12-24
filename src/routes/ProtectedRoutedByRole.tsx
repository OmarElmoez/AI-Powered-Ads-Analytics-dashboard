import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/features/auth/store";
import { useSubscription } from "@/features/billing/hooks";
import { useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoutedByRole = ({ children }: { children: ReactNode }) => {
    const { user, isPending } = useAuthStore();
    const { subscriptionUser, isLoadingSubscription } = useSubscription();
    const navigate = useNavigate();

    useEffect(() => {
        if (isPending) return;

        if (!user) {
            navigate("/auth/sign-in");
            return;
        }

        if (!subscriptionUser || subscriptionUser.status === "Canceled") {
            navigate("/plans");
            return;
        }

        if (user?.role !== "Owner") {
            navigate("/");
            return
        }

    }, [isPending, user, subscriptionUser, isLoadingSubscription]);

    if (isPending || isLoadingSubscription) return <div className=" h-[600px] flex justify-center items-center">
        <Spinner />
    </div>
    return children
}

export default ProtectedRoutedByRole