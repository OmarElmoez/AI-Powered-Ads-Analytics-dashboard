import { Spinner } from "@/components/ui/spinner.tsx";

const LoadingSpinner = () => {
  return (
    <section className="flex justify-center items-center h-full">
      <Spinner className="size-12 text-primary" />
    </section>
  )
}

export default LoadingSpinner