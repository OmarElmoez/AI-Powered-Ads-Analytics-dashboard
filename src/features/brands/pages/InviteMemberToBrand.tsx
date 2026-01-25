import { Button } from "@/components/ui/button"
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom"
import { InviteMemberAgencyToBrandSchema, type TInviteMemberAgencyToBrand, } from "../schema";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useGetBrands, useInviteMemberAgencyToBrand } from "../hooks";
import { useGetAgencyTeam } from "@/features/agency-team/hooks";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";


const InviteMemberToBrand = () => {
    const inviteMemberAgencyToBrand = useInviteMemberAgencyToBrand();
    const { brands, isLoadingBrands } = useGetBrands();
    const { brandId } = useParams();
    const brand = brands?.find(brand => brand?.brandId === brandId);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const navigate = useNavigate();
    const { emailsAgencyTeam, isLoadingAgencyTeam } = useGetAgencyTeam();

    useEffect(() => {
        if (isLoadingBrands) return;
        if (!brand) {
            navigate("/settings/brands");
            return;
        }

        if (brand?.status !== "Active") {
            navigate("/settings/brands");
            return;
        }
    }, [brand, navigate, isLoadingBrands]);

    const form = useForm<TInviteMemberAgencyToBrand>({
        resolver: zodResolver(InviteMemberAgencyToBrandSchema),
        defaultValues: {
            email: "",
            role: "Member"
        }
    });



    const onSubmit = (data: TInviteMemberAgencyToBrand) => {
        inviteMemberAgencyToBrand.mutate(data, {
            onSuccess: () => {
                navigate("/settings/brands");
                form.reset();
            },
            onError: (error) => {
                if (error?.message === "No available seats in this brand. The brand owner has been notified.") {
                    setErrorMessage(error?.message);
                }
            }
        });
    };


    if (isLoadingAgencyTeam || isLoadingBrands) return (
        <LoadingSpinner />
    )

    if (emailsAgencyTeam?.length === 0) {
        return (
            <div className="flex justify-center items-center py-10 space-y-4 h-full">
                <div className="text-center flex flex-col gap-3 max-w-md">
                    <p className="text-muted-foreground">
                        No team members found. Please invite team members from the Agency Team page first.
                    </p>
                    <Link to="/settings/agency-team">
                        <Button>
                            Invite Team Member
                        </Button>
                    </Link>
                </div>

            </div>
        );
    }

    return (
        <>
            <header className="flex justify-between items-center">
                <h1 className="text-xl md:text-2xl font-semibold">Invite  Member</h1>
                <Button asChild size="lg">
                    <Link to="/settings/brands">Brands</Link>
                </Button>
            </header>

            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-6 h-full mx-auto px-4">
                <div className="lg:col-span-2 flex flex-col items-center gap-6">

                    <div className="text-center">
                        <h2 className="text-xl md:text-2xl font-semibold">
                            Add a team member to brand
                        </h2>
                        <p className="text-sm md:text-base mt-2 text-muted-foreground px-2">
                            Invite one of your agency team members to collaborate on this brand.
                            They will get access to this brand.
                        </p>
                    </div>

                    {errorMessage && (
                        <div className="p-4 text-sm text-yellow-800 dark:text-yellow-600 border border-yellow-200 rounded-lg text-center w-full">
                            <p className="mb-3">
                                {errorMessage}
                            </p>
                            <Link to="/settings/brands">
                                <Button variant="link" size="sm">
                                    Change Brand
                                </Button>
                            </Link>
                        </div>
                    )}

                    <Card className="w-full">
                        <CardHeader className="flex flex-col md:flex-row gap-2 items-center">
                            <div className="flex flex-col gap-2">
                                <CardTitle>Invite Member to Brand</CardTitle>
                                <CardDescription>
                                    Select a team member and assign them to this brand.
                                </CardDescription>
                            </div>

                        </CardHeader>

                        <CardContent className="space-y-4">
                            <form role="form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FieldGroup>
                                    <Controller
                                        name="email"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field data-invalid={fieldState.invalid}>
                                                <FieldLabel htmlFor="email" data-required>
                                                    Member Email
                                                </FieldLabel>

                                                <Select value={field.value} onValueChange={field.onChange}>
                                                    <SelectTrigger aria-invalid={fieldState.invalid}>
                                                        <SelectValue placeholder="Select Member Email" />
                                                    </SelectTrigger>

                                                    <SelectContent>
                                                        {emailsAgencyTeam?.map((member) => (
                                                            <SelectItem key={member} value={member}>
                                                                {member}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </Field>
                                        )}
                                    />
                                </FieldGroup>

                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={inviteMemberAgencyToBrand?.isPending}
                                >
                                    Invite Member
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>


                <aside className="flex flex-col gap-4">

                        <div className="border rounded-lg p-4 bg-muted/30">
                            <h3 className="font-medium mb-2">How this works</h3>
                            <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                                <li>You are inviting a specific email to this brand</li>
                                <li>The member will get access based on the role</li>
                                <li>Access is granted immediately after adding.</li>
                                <li>If the brand has no available seats, the brand owner will be notified to upgrade the plan</li>
                            </ul>
                        </div>

                        <div className="border rounded-lg p-4">
                            <h3 className="font-medium mb-2">Brand Info</h3>
                            <div className="flex items-center gap-3">
                                <Avatar>
                                    <AvatarImage src={brand?.brand?.logo || ""} />
                                    <AvatarFallback>
                                        {brand?.brand?.name[0]}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="text-sm font-medium">{brand?.brand?.name}</p>
                                    <p className="text-xs text-muted-foreground">Active Brand</p>
                                </div>
                            </div>
                        </div>

                </aside>

            </section>


        </>
    )
}

export default InviteMemberToBrand







