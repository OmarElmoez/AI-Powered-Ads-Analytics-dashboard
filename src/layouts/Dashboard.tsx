import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Outlet, useMatch } from "react-router-dom";
import Header from "@/features/chat/components/header/Header";
import { cn } from "@/lib/utils";

const DashboardLayout = () => {
  const isMatch = useMatch("/");
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="pt-2">
        <Header />
        <div className={cn("flex flex-1 flex-col gap-4 p-4 w-full  mx-auto" , isMatch ? "max-w-5xl" : "max-w-7xl" )}>
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default DashboardLayout
