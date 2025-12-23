import { Spinner } from "@/components/ui/spinner.tsx";

const LoadingSpinner = ({size = 12}: {size?: number}) => {
  return (
    <section className="flex justify-center items-center h-full">
      <Spinner className={`size-${size} text-primary`} />
    </section>
  )
}

export default LoadingSpinner