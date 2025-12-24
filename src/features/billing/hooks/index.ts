import { useAuthStore } from '@/features/auth/store';
import { authKeys } from '@/lib/query-keys';
import { useQuery } from '@tanstack/react-query';
import { getSubscriptionUser } from '../services';
import type { TSubscriptionUser } from '../types';


export const useSubscription = () => {
    const { isLoggin } = useAuthStore();
    const { data: subscriptionUser, isError: isErrorSubscription, isLoading: isLoadingSubscription } = useQuery<TSubscriptionUser>({
        queryKey: authKeys.currentSubscription(),
        queryFn: () => getSubscriptionUser(),
        meta: {
            errorMessage: false
        },
        enabled: !!isLoggin,
        staleTime: Infinity,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        retry: false,
    });

    return { subscriptionUser, isErrorSubscription, isLoadingSubscription }
};

