import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { Check, ChevronsUpDown, LayoutTemplate } from "lucide-react"
import { useChatStore } from "../../store/chat"
import { useSearchParams } from "react-router-dom"
import { ECommerceLogo, GoogleAdsLogo, MetaLogo, ShopifyLogo } from "@/assets"
import { useTheme } from "@/providers/Theme"


const PlatformSelect = () => {
    const [searchParams] = useSearchParams();
    const chatId = searchParams.get("chatId")
    const platform = useChatStore((s) => s.platform);
    const setPlatform = useChatStore((s) => s.setPlatform);
    const { theme } = useTheme()

    const icon =
        platform === "ecomm_health" ?
            <ECommerceLogo fill={theme === "dark" ? "white" : ""} /> :
            platform === "shopify" ?
                <ShopifyLogo fill={theme === "dark" ? "white" : ""} /> :
                platform === "meta" ?
                    <MetaLogo fill={theme === "dark" ? "white" : ""} /> :
                    platform === "google" ?
                        <GoogleAdsLogo fill={theme === "dark" ? "white" : ""} /> :
                        ""
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    className={cn("w-[200px] justify-between ", chatId && "w-fit")}
                >
                    {!chatId ? platform !== "all"
                        ?
                        <div className="flex items-center gap-1">
                            {icon}
                            {platform}
                        </div>

                        : "Select Platform..." : ""}
                    {!chatId ?
                        <ChevronsUpDown className="opacity-50" />
                        :
                        <LayoutTemplate />
                    }
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">

                <DropdownMenuItem
                    onClick={() => setPlatform("ecomm_health")}
                >
                    <ECommerceLogo fill={theme === "dark" ? "white" : ""} />
                    E-commerce Health
                    {platform === "ecomm_health" && <Check className="ml-auto h-4 w-4" />}
                </DropdownMenuItem>

                <DropdownMenuItem
                    onClick={() => setPlatform("shopify")}
                >
                    <ShopifyLogo fill={theme === "dark" ? "white" : ""} />
                    Shopify
                    {platform === "shopify" && <Check className="ml-auto h-4 w-4" />}
                </DropdownMenuItem>

                <DropdownMenuItem
                    onClick={() => setPlatform("meta")}
                >
                    <MetaLogo fill={theme === "dark" ? "white" : ""} />
                    Meta
                    {platform === "meta" && <Check className="ml-auto h-4 w-4" />}
                </DropdownMenuItem>

                <DropdownMenuItem
                    onClick={() => setPlatform("google")}>
                    <GoogleAdsLogo fill={theme === "dark" ? "white" : ""} />
                    Google
                    {platform === "google" && <Check className="ml-auto h-4 w-4" />}
                </DropdownMenuItem>

            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default PlatformSelect