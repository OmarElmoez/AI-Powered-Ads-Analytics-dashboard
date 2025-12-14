import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Outlet } from "react-router-dom";
import Header from "@/components/Header.tsx";
import type { PropsWithChildren } from "react";

const DashboardLayout = ({children}: PropsWithChildren) => {
  return (
    <SidebarProvider>
      <AppSidebar/>
      <SidebarInset className="pt-2">
        {children || <Header/>}
        <div className="flex flex-1 flex-col gap-4 p-4 max-w-6xl mx-auto">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default DashboardLayout
