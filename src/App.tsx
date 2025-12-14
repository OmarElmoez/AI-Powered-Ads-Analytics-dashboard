import DashboardLayout from "@/layouts/Dashboard.tsx";
import { ThemeProvider } from "@/providers/Theme.tsx";
import { isApiError } from "@/lib/api-helper.ts";
import { QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { toast } from "sonner";
import { Toaster } from "./components/ui/sonner";

const App = () => {

  const client = new QueryClient({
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
    defaultOptions: {
      queries: {
        retry: 1,
      },
    },
  });

  return (
    <QueryClientProvider client={client}>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <DashboardLayout/>
      </ThemeProvider>
      <Toaster richColors position="top-center"/>
    </QueryClientProvider>
  );
};

export default App;
