import { Outlet } from "react-router-dom";
import { lazy, Suspense } from "react";
import { cn } from "@/lib/utils";
import SliderSkeleton from "@/features/auth/components/SliderSkeleton.tsx";
const Slider = lazy(() => import("@/features/auth/components/Slider.tsx"));

const AuthLayout = () => {
  return (
    <main className="min-h-screen flex justify-between">
      <section
        className={cn(
          "pt-10 px-4 w-full lg:max-w-[670px] mx-auto flex flex-col",
        )}
      >
          <Outlet/>
      </section>
      <aside className="hidden lg:block w-[730px]">
        <Suspense fallback={<SliderSkeleton />}>
          <Slider/>
        </Suspense>
      </aside>
    </main>
  )
}
export default AuthLayout