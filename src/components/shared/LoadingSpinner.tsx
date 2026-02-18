import { Spinner } from "@/components/ui/spinner.tsx";
import { cn } from "@/lib/utils";
import { useLocation } from "react-router-dom";

const LoadingSpinner = ({ size = 15, color }: { size?: number, color?: string }) => {
  const { pathname } = useLocation();
  const specialPages = ["/plans", '/share' , '/redirect','/success-payment'];
  const isSpecialPage = specialPages.some((page) =>
    pathname.startsWith(page)
  );

  return (
    <section className={cn(
      "flex justify-center items-center",
      isSpecialPage ? "h-screen" : "h-full")}
    >
      <Spinner style={{ height: `${size}px`, width: `${size}px` }} color={color} />
    </section>
  )
}

export default LoadingSpinner