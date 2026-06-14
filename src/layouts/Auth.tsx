import { Outlet } from "react-router-dom";
import { lazy, Suspense } from "react";
import { cn } from "@/lib/utils";
import SliderSkeleton from "@/features/auth/components/SliderSkeleton.tsx";
const Slider = lazy(() => import("@/features/auth/components/Slider.tsx"));

const AuthLayout = () => {
  return (
    <main className="flex justify-between ">
      <section
        className={cn(
          "px-4 w-full lg:w-[670px] lg:max-w-[49%] mx-auto py-10",
        )}
      >
        <Outlet/>
      </section>
      <aside className="hidden lg:block w-[49%] sticky top-0 h-screen ">
        <Suspense fallback={<SliderSkeleton />}>
          <Slider />
        </Suspense>
      </aside>
    </main>
  )
}
export default AuthLayout