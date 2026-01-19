import { useAuthStore } from "@/features/auth/store";
import { useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoutedByRole = ({ children, organizationType, roles }: { children: ReactNode, organizationType?: string[], roles?: string[]; }) => {
    const { user, isPending } = useAuthStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.role && roles && !roles.includes(user?.role)) {
            navigate("/");
            return
        }
        if (user?.organization_type && organizationType && !organizationType.includes(user?.organization_type)) {
            navigate("/");
            return
        }
    }, [isPending, user, navigate]);

    return children
}

export default ProtectedRoutedByRole