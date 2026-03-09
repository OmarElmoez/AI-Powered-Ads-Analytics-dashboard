import * as React from "react"

const MOBILE_BREAKPOINT = 1024

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(false)

  React.useEffect(() => {
    const checkSizes = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    }

    checkSizes();

    const onResize = () => checkSizes();
    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, [])

  return { isMobile }
}
