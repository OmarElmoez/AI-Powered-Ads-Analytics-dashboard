import { create } from "zustand";

export type Brand = { id: string; name: string, logo: string | null } | null;

type BrandState = {
    selectBrand: Brand;
    setSelectBrand: (brand: Brand) => void;
};

export const useBrandStore = create<BrandState>((set) => ({
    selectBrand: null,
    setSelectBrand: (brand) => set({ selectBrand: brand }),
}));
