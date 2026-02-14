import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Outlet, useMatch } from "react-router-dom";
import Header from "@/features/chat/components/header/Header";
import { cn } from "@/lib/utils";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { Suspense } from "react";
// import { useAuthStore } from "@/features/auth/store";
// import { usePostHog } from "@posthog/react";

const DashboardLayout = () => {
  const isMatch = useMatch("/");
  // const user = useAuthStore((s) => s.user);
  // const postHog = usePostHog();

  // =========== These comments to identify post hog record with the user email instead of random ID.

  // useEffect(() => {
  //   if (user?.email && user?.id) {
  //     postHog.identify(
  //       user?.id,
  //       { email: user?.email }
  //     );
  //   }
  // }, [postHog, user?.email, user?.id]);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="pt-2">
        <Header />
        <div className={cn("flex flex-1 flex-col gap-4 p-4 w-full  mx-auto", isMatch ? "max-w-5xl" : "max-w-7xl")}>
          <Suspense fallback={<LoadingSpinner />}>
            <Outlet />
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default DashboardLayout
