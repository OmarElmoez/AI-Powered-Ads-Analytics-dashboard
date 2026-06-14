import { AppSidebar } from "@/components/app-sidebar";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import {
  SidebarInset,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar";
import { useAuthStore } from "@/features/auth/store";
import Header from "@/features/chat/components/header/Header";
import { cn } from "@/lib/utils";
import { usePostHog } from "@posthog/react";
import { Suspense, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

const DashboardContent = () => {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";
  const sidebarWidth = isCollapsed ? "50px" : "16rem";

  return (
    <SidebarInset className="pt-2 mx-auto overflow-y-hidden">
      <Header />
      <div
        className={cn("flex flex-1 flex-col gap-4 p-4 w-full mx-auto")}
        style={{ maxWidth: `min(min(calc(100% - ${sidebarWidth}), 100%), 1280px)` }}
      >
        <Suspense fallback={<LoadingSpinner />}>
          <Outlet />
        </Suspense>
      </div>
    </SidebarInset>
  );
};

const DashboardLayout = () => {
  // const isMatch = useMatch("/");
  const user = useAuthStore((s) => s.user);
  const postHog = usePostHog();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (user?.email && user?.id) {
      postHog.identify(user?.id, { email: user?.email });
    }
  }, [postHog, user?.email, user?.id]);

  // After a Shopify seat cap-raise approval the merchant returns to the app's
  // default URL (the cap-raise mutation carries no returnUrl). If we flagged a
  // pending return before redirecting, forward them back to the billing page.
  useEffect(() => {
    let pending = false;
    try {
      pending = sessionStorage.getItem("atmk_return_to_billing") === "1";
    } catch {
      pending = false;
    }
    if (!pending) return;
    try {
      sessionStorage.removeItem("atmk_return_to_billing");
    } catch {
      /* ignore */
    }
    if (location.pathname !== "/settings/billing") {
      navigate("/settings/billing", { replace: true });
    }
  }, [navigate, location.pathname]);

  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <DashboardContent />
    </SidebarProvider>
  );
};

export default DashboardLayout;
