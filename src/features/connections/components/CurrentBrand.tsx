import { getInitials } from "@/components/nav-user";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useGetBrands } from "@/features/brands/hooks";
import { useBrandStore } from "@/features/brands/store";
import { AvatarImage } from "@radix-ui/react-avatar";

const CurrentBrand = () => {
    const { brands } = useGetBrands();
    const brandIdForConnection = useBrandStore((state) => state?.selectBrandForConnection);
    const brand = brands?.filter((item) => item?.brandId === brandIdForConnection)[0];

    return (
        <div className="flex items-center gap-2 rounded-lg w-fit border bg-muted/40 px-4 py-2 text-sm font-medium text-muted-foreground">
            <Avatar className="h-12 w-12 rounded-full">
                <AvatarImage src={brand?.brand?.logo || ""} alt={brand?.brand?.name || ""} />
                <AvatarFallback className="rounded-full">{getInitials(brand?.brand?.name || "")}</AvatarFallback>
            </Avatar>
            <span className="text-foreground">{brand && brand?.brand?.name}</span>
        </div>
    );
};

export default CurrentBrand;
