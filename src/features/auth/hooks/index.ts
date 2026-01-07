import { useMutation } from "@tanstack/react-query";
import { createAgency, createBrand, signUpUser } from "../services";
import { useAuthStore } from "../store";
import type { TUser } from "../types";
import { useNavigate, useSearchParams } from "react-router-dom";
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
            successMessage: "Create Brand Successfully!",
        },
    });
};



export const useCreateAgency = () => {
    const { user, setUser } = useAuthStore();
    const navigate = useNavigate();
    console.log(user, 'ur')
    return useMutation({
        mutationFn: createAgency,
        onSuccess: (data) => {
            console.log(data, 'hhhh')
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
            sessionStorage.removeItem("email-invite-agency")
            navigate("/")
        },
        meta: {
            successMessage: "Create Agency Successfully!",
        },
    });
};



export const useSignUp = () => {
    const setTokens = useAuthStore((s) => s.setTokens);
    const [searchParams] = useSearchParams();
    const checkParams = searchParams.get("coming-from");
    const isComingFromInvite = checkParams && checkParams === "invite-agency" && sessionStorage.getItem("email-invite-agency")

    return useMutation({
        mutationFn: (data: TSignUpValues) => signUpUser(data),
        onSuccess: (res) => {
            setTokens({
                accessToken: res.accessToken,
                refreshToken: res.refreshToken,
            });
            if (isComingFromInvite) {
                window.location.assign('/auth/setup-workspace/agency');
                sessionStorage.removeItem("email-invite-agency")
            } else {
                window.location.assign('/auth/organization-type');
            }
        },
        meta: {
            successMessage: "Sign up Successfully!",
        },
    });
};