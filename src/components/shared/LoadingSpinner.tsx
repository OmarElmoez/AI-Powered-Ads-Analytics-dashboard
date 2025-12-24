import { Spinner } from "@/components/ui/spinner.tsx";

const LoadingSpinner = ({size = 15}: {size?: number}) => {
  return (
    <section className="flex justify-center items-center h-full">
      <Spinner className={`text-primary`} style={{ height: `${size}px`, width: `${size}px` }} />
    </section>
  )
}

export default LoadingSpinner