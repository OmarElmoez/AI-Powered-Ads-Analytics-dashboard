import { useAuthStore } from "@/features/auth/store";
import { useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoutedByRole = ({ children }: { children: ReactNode }) => {
    const { user, isPending } = useAuthStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.role !== "Owner") {
            navigate("/");
            return
        }
    }, [isPending, user, navigate]);

    return children
}

export default ProtectedRoutedByRole