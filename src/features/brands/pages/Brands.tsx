import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import TableBrands from "../components/TableBrands";
import { useAuthStore } from "@/features/auth/store";

const Brands = () => {
    const {user} = useAuthStore();
    return (
        <>
            <header className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold">Brands</h1>
                <Button asChild size="lg" hidden={user?.role !== "Owner"}>
                    <Link to="/settings/brands/create">Create Brand</Link>
                </Button>
            </header>
            <h4 className="text-sm text-muted-foreground">Manage all your brands in one place </h4>

            <section className="mt-3">
                <TableBrands />
            </section>
        </>
    )
}

export default Brands