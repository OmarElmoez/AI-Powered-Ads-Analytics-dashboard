import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { type Dispatch, type SetStateAction, useEffect, useMemo } from "react"
import SkeletonCard from "@/components/shared/SkeletonCard"
import { CATEGORY, SUB_CATEGORIES_PROMPT } from "../../constants"
import { usePrompts } from "../../hooks/usePrompts"
import { useGetPlatformsConnection } from "@/features/connections/hooks"
import { useTheme } from "next-themes"
import { GoogleAdsLogo, MetaLogo, ShopifyLogo } from "@/assets"
import { useInView } from 'react-intersection-observer';
import { Spinner } from "@/components/ui/spinner"

const SuggestionsPopver = ({
    openMoreSuggestions,
    setOpenMoreSuggestions,
    sendMessage
}: {
    openMoreSuggestions: boolean,
    setOpenMoreSuggestions: Dispatch<SetStateAction<boolean>>,
    sendMessage: (question: string, promptId?: string) => void
}) => {

    const { dataPlatformConnections } = useGetPlatformsConnection()
    const { theme } = useTheme();
    const {
        selectedCategories,
        setSelectedCategories,
        selectedSubCategories,
        setSelectedSubCategories,
        prompts,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
    } = usePrompts(openMoreSuggestions);
    const { ref, inView } = useInView({
        delay: 300
    });

    useEffect(() => {
        if (inView && hasNextPage) {
            fetchNextPage();
        }
    }, [inView, hasNextPage, fetchNextPage]);

    const connectedPlatforms = (dataPlatformConnections || []) as string[];

    const availableCategories = useMemo(() => {
        const filteredCategories = CATEGORY.filter((item) => {
            if (item.name === "all") {
                return connectedPlatforms.length > 1;
            }

            if (connectedPlatforms.includes("shopify") && item.name === "shopify-performance") {
                return true
            }

            if (connectedPlatforms.includes("shopify") && item.name === "shopify-merch-planning") {
                return true
            }

            if (connectedPlatforms?.length === 3 && item?.name === "cross-channel") {
                return true
            }

            return connectedPlatforms.includes(item.name);
        });

        return filteredCategories
    }, [connectedPlatforms]);


    const allCategoriesEnableFilter = availableCategories.filter((cat) => cat.name !== "all").map((cat) => cat.name)

    const filterSections = [
        {
            title: "Categories",
            description: "Choose a source or scope for the prompt library.",
            items: availableCategories.map((item) => ({
                key: item.name,
                title: item.displayName,
                active: item.name === "all"
                    ? selectedCategories.length === allCategoriesEnableFilter.length
                    : selectedCategories.includes(item.name),
                onClick: item.name === "all"
                    ? () => { setSelectedCategories(allCategoriesEnableFilter) }
                    : () => {
                        setSelectedCategories(prev =>
                            prev.includes(item.name)
                                ? prev.length > 1 ? prev.filter(c => c !== item.name) : prev
                                : [...prev, item.name]
                        )
                    }
            }))
        },
        {
            title: "Prompt Types",
            description: "Narrow results by the type of task you want help with.",
            items: SUB_CATEGORIES_PROMPT.map((item) => ({
                key: item,
                title: item,
                active: selectedSubCategories?.includes(item) || (item === "All" && selectedSubCategories?.length === 0),
                onClick: item === "All" ? () => { setSelectedSubCategories([]) } : () => { setSelectedSubCategories([item]) }
            }))
        }
    ]


    const getIcons = (platform: string) => {
        const iconColor = theme === "dark" ? "white" : "";

        const Shopify = <ShopifyLogo fill={iconColor} className="w-3 h-3" />;
        const Meta = <MetaLogo fill={iconColor} className="w-4 h-4" />;
        const Google = <GoogleAdsLogo fill={iconColor} className="w-3 h-3" />;

        switch (platform) {
            case "shopify-performance":
            case "shopify-merch-planning":
                return [Shopify];
            case "meta":
                return [Meta];
            case "google":
                return [Google];
            case "cross-channel":
                return [Google, Meta, Shopify];
            default:
                return [];
        }
    }

    return (
        <section className={cn("absolute bottom-10 shadow w-full bg-popover z-999999999",
            "px-6 translate-y-10  rounded-t-xl transition-all border-t duration-300",
            openMoreSuggestions && "max-h-[70vh] overflow-y-auto p-6 opacity-100",
            !openMoreSuggestions && "h-0 py-0 overflow-hidden opacity-0"
        )}>

            <h4 className="font-medium text-lg text-start mb-7">Get Started with Prompt Library</h4>

            <div className=" mb-8 flex flex-col gap-3">
                {filterSections.map((section) => (
                    <div
                        key={section.title}
                        className="rounded-2xl border bg-muted/30 p-4"
                    >
                        <div className="mb-4">
                            <h5 className="text-sm font-semibold text-foreground">{section.title}</h5>
                            <p className="mt-1 text-xs text-muted-foreground">{section.description}</p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {section.items.map((item) => (
                                <Button
                                    key={item.key}
                                    onClick={item.onClick}
                                    variant="outline"
                                    className={cn(
                                        "h-auto min-h-10  rounded-2xl border px-4 py-3 text-left transition-all flex-1",
                                        item.active
                                            ? "border-primary bg-foreground text-background hover:bg-foreground/90 hover:text-background dark:border-white dark:bg-white dark:text-black"
                                            : "bg-background text-foreground hover:border-foreground/30 hover:bg-background"
                                    )}
                                >
                                    <span className="text-sm font-semibold leading-none">{item.title}</span>
                                </Button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {isLoading ? <SkeletonCard count={4} />
                : prompts?.length === 0 ?
                    <div className="flex justify-center items-center text-muted-foreground h-24 text-xl font-semibold">No Prompts Found</div> :
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {prompts?.map((item) => (
                            <Card key={item.id}
                                onClick={() => {
                                    setOpenMoreSuggestions(false);
                                    sendMessage(item?.title, item?.id)
                                }}
                                className="cursor-pointer relative"
                            >
                                {selectedSubCategories?.length === 0 ?
                                    <CardHeader>

                                        <CardTitle className={` bg-gray-100 text-black w-fit px-3 py-3  rounded-lg text-sm`}>
                                            {item?.subCategory?.name}
                                        </CardTitle>
                                    </CardHeader>
                                    : ""}
                                {selectedCategories && selectedCategories.length > 1 && (
                                    <div className="absolute top-0.5 right-2 flex  flex-row-reverse items-center">
                                        {getIcons(item?.category?.name).map((Icon, index, array) => (
                                            <span
                                                key={index}
                                                className={cn("relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-gray-100 p-1 dark:border-gray-800",
                                                    index !== 0 ? "-mr-2" : "",
                                                )}
                                                style={{ zIndex: array.length - index }}

                                            >{Icon}</span>
                                        ))}
                                    </div>
                                )}

                                <CardContent>
                                    {item?.title}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
            }

            <div ref={ref} className="py-4 flex justify-center">
                {isFetchingNextPage ? (
                    <Spinner />
                ) : hasNextPage ? (
                    <span className="text-xs text-muted-foreground">Scroll for more</span>
                ) : (
                    <span className="text-xs text-muted-foreground">End of prompts</span>
                )}
            </div>
        </section >
    )
}
export default SuggestionsPopver
