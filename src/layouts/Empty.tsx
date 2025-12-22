import { Suspense } from "react";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { Outlet } from "react-router-dom";

const EmptyLayout = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <div className="p-6">
        <Outlet />
      </div>
    </Suspense>
  )
}

export default EmptyLayout