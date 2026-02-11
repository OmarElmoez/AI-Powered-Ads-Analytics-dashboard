import { Suspense } from "react";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { Outlet } from "react-router-dom";

const EmptyLayout = () => {
  return (
    <div className="p-6 min-h-screen">
      <Suspense fallback={<LoadingSpinner/>}>
        <Outlet/>
      </Suspense>
    </div>
  )
}

export default EmptyLayout