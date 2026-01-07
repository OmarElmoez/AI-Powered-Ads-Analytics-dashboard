import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { Check, ChevronsUpDown, LayoutTemplate } from "lucide-react"
import { useChatStore } from "../../store/chat"
import { useSearchParams } from "react-router-dom"
import { ECommerceLogo, GoogleAdsLogo, MetaLogo, ShopifyLogo } from "@/assets"
import { useTheme } from "@/providers/Theme"
import { useGetPlatformsConnection } from "@/features/connections/hooks"
import { useEffect } from "react"


const PlatformSelect = () => {
    const [searchParams] = useSearchParams();
    const chatId = searchParams.get("chatId")
    const platform = useChatStore((s) => s.platform);
    const setPlatform = useChatStore((s) => s.setPlatform);
    const { theme } = useTheme();
    const { dataPlatformConnections } = useGetPlatformsConnection()


    const platformOptions = ((dataPlatformConnections || []) as string[]).map((p) => {
        let icon = null;
        let label = "";

        switch (p) {
            case "shopify":
                icon = <ShopifyLogo fill={theme === "dark" ? "white" : ""} />;
                label = "Shopify";
                break;
            case "meta":
                icon = <MetaLogo fill={theme === "dark" ? "white" : ""} />;
                label = "Meta";
                break;
            case "google":
                icon = <GoogleAdsLogo fill={theme === "dark" ? "white" : ""} />;
                label = "Google Ads";
                break;
            default:
                label = "No Known";
        }

        return {
            value: p,
            label,
            icon,
        };
    });

    const selectedOption = platformOptions.find((p) => p.value === platform);
    
    useEffect(() => {
        if (!dataPlatformConnections || dataPlatformConnections.length === 0) {
            if (platform) setPlatform("");
            return;
        }

        const isEcommHealth = platform === "ecomm_health";

        const isValidSelection = isEcommHealth
            ? dataPlatformConnections.length === 3
            : platform && dataPlatformConnections.includes(platform);

        if (platform && isValidSelection) {
            return;
        }

        if (dataPlatformConnections.length === 3) {
            setPlatform("ecomm_health");
        } else {
            const platform = dataPlatformConnections[0] as string;
            setPlatform(platform);
        }

    }, [dataPlatformConnections, platform, setPlatform]);

    if (!dataPlatformConnections || dataPlatformConnections?.length === 0) return
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    className={cn("justify-between ", chatId ? "w-fit" : "lg:w-[200px]")}
                >

                    {!chatId ? (
                        <div className="lg:flex items-center gap-1 hidden">
                            {
                                selectedOption ?
                                    <>
                                        {selectedOption.icon}
                                        {selectedOption.label}
                                    </> :

                                    platform === "ecomm_health" ?
                                        <>
                                            <ECommerceLogo fill={theme === "dark" ? "white" : ""} />
                                            E-commerce Health
                                        </>
                                        : ""
                            }
                        </div>
                    ) : null}

                    {!chatId ?
                        <>
                            <LayoutTemplate className="block lg:hidden" />
                            <ChevronsUpDown className="opacity-50 hidden lg:block" />
                        </>
                        :
                        <LayoutTemplate />
                    }

                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
                {platformOptions.length === 3 &&
                    <DropdownMenuItem onClick={() => setPlatform("ecomm_health")}>
                        <ECommerceLogo fill={theme === "dark" ? "white" : ""} />
                        E-commerce Health
                        {platform === "ecomm_health" && <Check className="ml-auto h-4 w-4" />}
                    </DropdownMenuItem>
                }
                {platformOptions.map((p) => (
                    <DropdownMenuItem key={p.value} onClick={() => setPlatform(p.value)}>
                        {p.icon}
                        {p.label}
                        {platform === p.value && <Check className="ml-auto h-4 w-4" />}
                    </DropdownMenuItem>
                ))}

            </DropdownMenuContent>
        </DropdownMenu >
    )
}

export default PlatformSelect