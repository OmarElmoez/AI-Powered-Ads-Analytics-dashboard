import { Check, ChevronsUpDown, Dice2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useState } from "react";
import { useSearchParams } from "react-router-dom"

const frameworks = [
  {
    value: "SPRWMN",
    label: "SPRWMN",
  },
]

const BrandsDropdown = () => {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn("justify-between", chatId ? "w-fit" : "lg:w-[200px]")}
        >
          {!chatId ?
            <div className=" hidden lg:block">
              {
                value
                  ? frameworks.find((framework) => framework.value === value)?.label
                  : "Select Brand..."}
            </div> : ""
          }
          {!chatId ?
            <>
              <ChevronsUpDown className="opacity-50 hidden lg:block" />
              <Dice2 className="block lg:hidden"/>
            </>
            :
            <Dice2 />
          }
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search brands..." className="h-9" />
          <CommandList>
            <CommandEmpty>No framework found.</CommandEmpty>
            <CommandGroup>
              {frameworks.map((framework) => (
                <CommandItem
                  key={framework.value}
                  value={framework.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    setOpen(false)
                  }}
                >
                  {framework.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === framework.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export default BrandsDropdown
