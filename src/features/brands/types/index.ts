export type TResponseBrands = {
    brandId: string,
    brand: {
        id: string,
        name: string,
        logo: string | null
    },
    isRestricted: false,
    createdAt: false,
           status: "Active" | "Inactive"

}