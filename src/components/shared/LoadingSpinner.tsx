import { Spinner } from "@/components/ui/spinner.tsx";

const LoadingSpinner = ({size = 15, color}: {size?: number, color?: string}) => {
  return (
    <section className="flex justify-center items-center h-full">
      <Spinner className={`text-background`} style={{ height: `${size}px`, width: `${size}px` }} color={color} />
    </section>
  )
}

export default LoadingSpinner