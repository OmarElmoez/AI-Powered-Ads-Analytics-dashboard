import { Suspense } from "react";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { Outlet } from "react-router-dom";

const EmptyLayout = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}><Outlet /></Suspense>
  )
}

export default EmptyLayout