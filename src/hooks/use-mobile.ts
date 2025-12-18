import * as React from "react"

const MOBILE_BREAKPOINT = 768
const SIDEBAR_BREAKPOINT = 1350

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(false)
  const [isMobileSidebar, setIsMobileSidebar] = React.useState<boolean>(false)

  React.useEffect(() => {
    const checkSizes = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
      setIsMobileSidebar(window.innerWidth < SIDEBAR_BREAKPOINT);
    }

    checkSizes();

    const onResize = () => checkSizes();
    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, [])

  return { isMobile, isMobileSidebar }
}
