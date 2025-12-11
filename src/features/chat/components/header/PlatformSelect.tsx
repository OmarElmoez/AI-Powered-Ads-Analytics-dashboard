import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { Check, ChevronsUpDown } from "lucide-react"
import { useState } from "react"

const PlatformSelect = () => {
    const [value, setValue] = useState("");
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    className={cn("w-[200px] justify-between ")}
                >
                    {value
                        ? value
                        : "Select Platform..."}
                    <ChevronsUpDown className="opacity-50" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
                <DropdownMenuItem onClick={() => setValue("")}>All</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setValue("Meta")}>
                    Meta
                    {value === "meta" && <Check className="ml-auto h-4 w-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setValue("Google")}>
                    Google
                    {value === "google" && <Check className="ml-auto h-4 w-4" />}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default PlatformSelect