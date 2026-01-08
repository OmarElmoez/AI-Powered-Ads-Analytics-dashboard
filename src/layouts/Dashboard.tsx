import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Outlet, useMatch } from "react-router-dom";
import Header from "@/features/chat/components/header/Header";
import { cn } from "@/lib/utils";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { Suspense, useEffect } from "react";
import { useGetBrands } from "@/features/brands/hooks";
import { useBrandStore } from "@/features/brands/store";

const DashboardLayout = () => {
  const isMatch = useMatch("/");

  const { brands } = useGetBrands();
  const { selectBrand, setSelectBrand } = useBrandStore();

  useEffect(() => {
    if (!brands || brands?.filter((item) => item?.status === "Active").length === 0 || selectBrand) return;
    const firstBrand = brands?.filter((item) => item?.status === "Active")[0];
    setSelectBrand(firstBrand?.brand)
  }, [brands])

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
