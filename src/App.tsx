import { ThemeProvider } from "@/providers/Theme.tsx";
import { isApiError } from "@/lib/api-helper.ts";
import { MutationCache, QueryCache, QueryClient, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Toaster } from "./components/ui/sonner";
import Routes from "@/routes";
import { useAuthStore } from "./features/auth/store";
import { getCurrentUser } from "./features/auth/services";
import { useEffect } from "react";
import type { TUser } from "./features/auth/types";
import { authKeys } from "./lib/query-keys";



export const client = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      /*
      * if you need any query to be silent, add
      * meta: {
          errorMessage: false
        }
      * to the query.
      * */
      if (query.meta?.errorMessage === false) {
        return;
      }

      if (isApiError(error)) {
        toast.error(`Error: ${error.message}`);
      } else {
        toast.error('Something went wrong');
      }
    },
  }),


  mutationCache: new MutationCache({
    onSuccess: (_data, _variables, _context, mutation) => {
      if (mutation.meta?.disableSuccessToast) return;
      if (mutation.meta?.successMessage) {
        toast.success(mutation.meta.successMessage as string);
      } else {
        toast.success('Operation successful!');
      }
    },

    onError: (error) => {
      if (isApiError(error)) {
        toast.error(`Error: ${error.message}`);
      } else {
        toast.error('Something went wrong');
      }
    },
  }),


  defaultOptions: {
    queries: {
      retry: 1,
    },
  },
});


const App = () => {

  const { setUser, isLoggin, setIsPending, refreshToken } = useAuthStore();
  const { data, isError} = useQuery<TUser>({
    queryKey: authKeys.currentUser(),
    queryFn: () => getCurrentUser(),
    meta: {
      errorMessage: false
    },
    enabled: !!refreshToken,
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
  });

  useEffect(() => {
    if (data && !isLoggin && data?.id) {
      setUser(data);
      setIsPending(false);
    }
    if (isError) {
      setIsPending(false);
    }
  }, [data, isError]);

  return (
    <>
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <Routes />
      </ThemeProvider>
      <Toaster richColors position="top-center" />
    </>
  );
};

export default App;
