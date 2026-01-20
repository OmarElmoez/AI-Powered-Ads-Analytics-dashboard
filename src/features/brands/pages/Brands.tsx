import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import TableBrands from "../components/TableBrands";

const Brands = () => {
    return (
        <>
            <header className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold">Brands</h1>
                <Button asChild size="lg">
                    <Link to="/settings/brands/create">Create Brand</Link>
                </Button>
            </header>
            <h4 className="text-sm text-muted-foreground">Manage your brands from one place </h4>

            <section className="mt-3">
                <TableBrands />
            </section>
        </>
    )
}

export default Brands