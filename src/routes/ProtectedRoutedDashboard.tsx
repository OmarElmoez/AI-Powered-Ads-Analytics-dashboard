import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/features/auth/store";
import { useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoutedDashboard = ({ children }: { children: ReactNode }) => {
    const { subscription, user, isPending } = useAuthStore();

    const navigate = useNavigate()
    useEffect(() => {
        if (isPending) return;

        // if (!user) {
        //     navigate("/auth/sign-in");
        //     return;
        // }
        //
        // if (!subscription) {
        //     navigate("/plans");
        //     return;
        // }
    }, [isPending, user, subscription, navigate]);

    if (isPending) return <div className="h-screen flex justify-center items-center">
        <Spinner />
    </div>
    return children
}

export default ProtectedRoutedDashboard