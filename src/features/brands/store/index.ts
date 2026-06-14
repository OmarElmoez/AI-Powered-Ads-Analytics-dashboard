import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type Brand = { id: string; name: string; logo: string | null } | null;

type BrandState = {
    selectBrand: Brand;
    setSelectBrand: (brand: Brand) => void;

    selectBrandForConnection: string | null;
    setSelectBrandForConnection: (brandId: string) => void;

    resetBrandState: () => void;
    resetBrandConnection: () => void;
};

export const useBrandStore = create<BrandState>()(
    persist(
        (set) => ({
            selectBrand: null,
            setSelectBrand: (brand) => set({ selectBrand: brand }),

            selectBrandForConnection: null,
            setSelectBrandForConnection: (brandId) =>
                set({ selectBrandForConnection: brandId }),

            resetBrandState: () =>
                set({ selectBrand: null, selectBrandForConnection: null }),

            resetBrandConnection: () =>
                set({ selectBrandForConnection: null }),
        }),
        {
            name: "brand-session-store",
            storage: createJSONStorage(() => sessionStorage),
            partialize: (state) => ({
                selectBrand: state.selectBrand,
                selectBrandForConnection: state.selectBrandForConnection,
            }),
        }
    )
);
