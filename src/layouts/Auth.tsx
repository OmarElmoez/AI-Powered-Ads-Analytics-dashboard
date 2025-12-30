import { Outlet } from "react-router-dom";
import { lazy, Suspense } from "react";
import { cn } from "@/lib/utils";
import SliderSkeleton from "@/features/auth/components/SliderSkeleton.tsx";
// import MobileSlider from "@/features/auth/components/MobileSlider.tsx";

const Slider = lazy(() => import("@/features/auth/components/Slider.tsx"));
const AuthLayout = () => {
  // const [slideIndex, setSlideIndex] = useState(0);
  return (
    <main className="min-h-screen flex justify-between">
      <section
        className={cn(
          "pt-10 px-4 w-full lg:max-w-[670px] mx-auto flex flex-col",
          // slideIndex === 4 ? "block" : "hidden lg:flex"
        )}
      >
          <Outlet/>
      </section>
      <aside className="hidden lg:block w-1/2">
        <Suspense fallback={<SliderSkeleton />}>
          <Slider/>
        </Suspense>
      </aside>
      {/*{slideIndex != 4 &&*/}
      {/*    <aside className="block lg:hidden w-full">*/}
      {/*        <MobileSlider slideIndex={slideIndex} setSlideIndex={setSlideIndex} />*/}
      {/*    </aside >*/}
      {/*}*/}
    </main>
  )
}
export default AuthLayout