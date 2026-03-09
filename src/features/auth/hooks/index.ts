import { useMutation } from "@tanstack/react-query";
import { createAgency, createBrand, signUpUser } from "../services";
import { useAuthStore } from "../store";
import type { TUser } from "../types";
import {  useNavigate } from "react-router-dom";
import type { TSignUpValues } from "../schemas";

export const useCreateBrand = () => {
    const { user, setUser } = useAuthStore();
    const navigate = useNavigate();
    return useMutation({
        mutationFn: createBrand,
        onSuccess: (data) => {
            setUser({
                ...user,
                brandId: data?.id,
                brand: {
                    id: data?.id,
                    name: data?.name,
                    logo: data?.logo,
                },
                role: "Owner",
                organization_type: "Brand",
            } as TUser);
            navigate("/plans")
        },
        meta: {
            successMessage: "Brand created successfully!",
        },
    });
};



export const useCreateAgency = () => {
    const { user, setUser } = useAuthStore();
    const navigate = useNavigate();
    return useMutation({
        mutationFn: createAgency,
        onSuccess: (data) => {
            setUser({
                ...user,
                agencyId: data?.id,
                agency: {
                    id: data?.id,
                    name: data?.name,
                    logo: data?.logo,
                },
                role: "Owner",
                organization_type: "Agency",
            } as TUser);
            navigate("/")
        },
        meta: {
            successMessage: "Agency created successfully!",
        },
    });
};



export const useSignUp = () => {
    const setTokens = useAuthStore((s) => s.setTokens);
    return useMutation({
        mutationFn: (data: TSignUpValues) => signUpUser(data),
        onSuccess: (res) => {
            setTokens({
                accessToken: res.accessToken,
                refreshToken: res.refreshToken,
            });

            window.location.assign('/auth/organization-type');
        },
        meta: {
            successMessage: "Account created successfully!",
        },
    });
};