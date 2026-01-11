import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import TableBrands from "../components/TableBrands";

const Brands = () => {
    return (
        <>
            <header className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold mb-4">Brands</h1>
                <Button asChild size="lg">
                    <Link to="/settings/brands/create">Create Brand</Link>
                </Button>
            </header>

            <section className="mt-3">
                <TableBrands />
            </section>
        </>
    )
}

export default Brands