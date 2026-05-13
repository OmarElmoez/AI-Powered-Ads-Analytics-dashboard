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
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom"
import { useGetBrands } from "@/features/brands/hooks"
import { useBrandStore } from "@/features/brands/store"

const BrandsDropdown = () => {
  const [open, setOpen] = useState(false)
  const { selectBrand, setSelectBrand } = useBrandStore();

  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");
  const { brands } = useGetBrands();
  const navigate = useNavigate();

  useEffect(() => {
    if (!brands || brands?.filter((item) => item?.status === "Active").length === 0 || (selectBrand && brands?.find((brand) => brand.brandId === selectBrand.id))) return;
    const firstBrand = brands?.filter((item) => item?.status === "Active")[0];
    setSelectBrand(firstBrand?.brand)
  }, [brands])

  if (!brands || brands?.filter((item) => item?.status === "Active").length === 0) return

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
                selectBrand
                  ? selectBrand?.name
                  : "Select Brand..."}
            </div> : ""
          }
          {!chatId ?
            <>
              <ChevronsUpDown className="opacity-50 hidden lg:block" />
              <Dice2 className="block lg:hidden" />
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
            <CommandEmpty>No brands found.</CommandEmpty>
            <CommandGroup>
              {brands?.filter((item) => item?.status === "Active")?.map((brand) => (
                <CommandItem
                  key={brand.brandId}
                  value={brand.brand.name}
                  onSelect={() => {
                    setSelectBrand(brand?.brand);
                    setOpen(false);
                    if (chatId) {
                      navigate("/")
                    }
                  }}
                >
                  {brand.brand.name}
                  <Check
                    className={cn(
                      "ml-auto",
                      selectBrand?.id === brand.brandId ? "opacity-100" : "opacity-0"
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
