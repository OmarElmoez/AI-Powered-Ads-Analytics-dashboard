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

    if (!user?.role || !roles || !organizationType || !user.organization_type) {
        return <Navigate to="/" replace />
    }
    
    if (!roles.includes(user?.role)) {
        return <Navigate to="/" replace />
    }

    if (!organizationType.includes(user?.organization_type)) {
        return <Navigate to="/" replace />
    }

    return <>{children}</>;
};

export default ProtectedRoutedByRole;