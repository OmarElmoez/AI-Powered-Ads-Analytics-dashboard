// import { useAuthStore } from "@/features/auth/store";
// import { useEffect, type ReactNode } from "react";
// import { useNavigate } from "react-router-dom";
//
// const ProtectedRoutedByRole = ({ children, organizationType, roles }: { children: ReactNode, organizationType?: string[], roles?: string[]; }) => {
//     const { user, isPending } = useAuthStore();
//     const navigate = useNavigate();
//
//     useEffect(() => {
//         if (user?.role && roles && !roles.includes(user?.role)) {
//             navigate("/");
//             return
//         }
//         if (user?.organization_type && organizationType && !organizationType.includes(user?.organization_type)) {
//             navigate("/");
//             return
//         }
//     }, [isPending, user, navigate]);
//
//     return children
// }
//
// export default ProtectedRoutedByRole

import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from "@/features/auth/store";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";

interface Props {
    children: ReactNode;
    organizationType?: string[];
    roles?: string[];
}

const ProtectedRoutedByRole = ({ children, organizationType, roles }: Props) => {
    const { user, isPending } = useAuthStore();

    if (isPending) {
        return <LoadingSpinner size={15} />;
    }

    const hasRoleAccess = !roles || (user?.role && roles.includes(user?.role));
    const hasOrgAccess = !organizationType || (user?.organization_type && organizationType.includes(user?.organization_type));

    if (!hasRoleAccess || !hasOrgAccess) {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoutedByRole;