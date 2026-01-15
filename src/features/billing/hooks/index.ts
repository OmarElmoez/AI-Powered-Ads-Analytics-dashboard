import { useAuthStore } from '@/features/auth/store';
import { authKeys, billingKeys } from '@/lib/query-keys';
import { useQuery } from '@tanstack/react-query';
import { getInformationBilling, getSubscriptionUser } from '../services';
import type { TResponseBilling, TSubscriptionUser } from '../types';


export const useSubscription = () => {
    const { isLoggin, user } = useAuthStore();
    const { data: subscriptionUser, isError: isErrorSubscription, isLoading: isLoadingSubscription } = useQuery<TSubscriptionUser>({
        queryKey: authKeys.currentSubscription(),
        queryFn: () => getSubscriptionUser(),
        meta: {
            errorMessage: false
        },
        enabled: !!isLoggin && user?.organization_type === "Brand",
        staleTime: Infinity,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        retry: false,
    });

    return { subscriptionUser, isErrorSubscription, isLoadingSubscription }
};



export const useGetInformationBilling = () => {
    const { data: dataInformationBilling, isLoading: isLoadingInformationBilling } = useQuery<TResponseBilling>({
        queryKey: billingKeys.informationBilling(),
        queryFn: () => getInformationBilling(),
        staleTime: 0,
        refetchOnWindowFocus: true,
        refetchOnMount: true,

    });

    return { dataInformationBilling, isLoadingInformationBilling }
};
