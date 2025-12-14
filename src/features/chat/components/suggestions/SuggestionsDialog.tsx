import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { type Dispatch, type SetStateAction } from "react"
import SuggestionsPagination from "./SuggestionsPagination"
import SkeletonCard from "@/components/shared/SkeletonCard"
import { CARD_COLORS, CATEGORY } from "../../constants"
import { usePrompts } from "../../hooks/usePrompts"

const SuggestionsDialog = ({ open, setOpen }: { open: boolean, setOpen: Dispatch<SetStateAction<boolean>> }) => {

    const {
        setPage,
        selectedCategory,
        setSelectedCategory,
        prompts,
        isLoading,
        currentPage,
        totalPages
    } = usePrompts(open);


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-w-full sm:max-w-5xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>🎯 Get started with Prompt library</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col-gap-3 mt-7">
                    <div className="flex flex-wrap gap-3 mb-6">
                        {CATEGORY.map((item) => (
                            <Button
                                key={item.name}
                                onClick={() => setSelectedCategory(item.name)}
                                variant={"outline"}
                                className={cn(item.name === selectedCategory ?
                                    "dark:hover:bg-white hover:bg-black hover:text-white bg-black dark:bg-white dark:text-black text-white "
                                    : "bg-transparent text-muted-foreground", "rounded-3xl px-6 ")}>
                                {item.displayName}
                            </Button>
                        ))}

                    </div>
                </div>
                {isLoading ? <SkeletonCard count={3} />
                    : prompts?.length === 0 ?
                        <div className="flex justify-center items-center text-muted-foreground h-24 text-xl font-semibold">No Prompts found</div> :
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {prompts?.map((item, index) => (
                                <Card key={item.id}>
                                    <CardHeader>
                                        <CardTitle className={`${CARD_COLORS[index]} w-fit px-3 py-3 -mb-3 rounded-lg text-sm`}>
                                            {item?.subCategory?.name}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {item?.title}
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                }
                {prompts?.length > 0 &&
                    <SuggestionsPagination currentPage={currentPage} totalPages={totalPages} setPage={setPage} />
                }
            </DialogContent>
        </Dialog>
    )
}
export default SuggestionsDialog