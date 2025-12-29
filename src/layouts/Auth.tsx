import { Outlet } from "react-router-dom";
import { Suspense } from "react";
import { cn } from "@/lib/utils";
import Slider from "@/features/auth/components/Slider.tsx";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
// import MobileSlider from "@/features/auth/components/MobileSlider.tsx";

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
        <Suspense fallback={<LoadingSpinner />}>
          <Outlet />
        </Suspense>
      </section>
      <aside className="hidden lg:block w-1/2">
        <Slider />
      </aside >
      {/*{slideIndex != 4 &&*/}
      {/*    <aside className="block lg:hidden w-full">*/}
      {/*        <MobileSlider slideIndex={slideIndex} setSlideIndex={setSlideIndex} />*/}
      {/*    </aside >*/}
      {/*}*/}
    </main >
  )
}
export default AuthLayout