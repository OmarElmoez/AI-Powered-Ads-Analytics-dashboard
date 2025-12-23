import Vise from "./Vise"

const BillingInfo = () => {
    return (
        <section>

            <article className="flex flex-col gap-2 mt-8">
                <h4 className="text-xl font-medium">Billing Info</h4>
                <p className="text-muted-foreground">Renewal information</p>
            </article>

            <article className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-8 border px-6 py-10 gap-6 rounded-md">
                <div className="flex flex-col gap-3 items-center">
                    <p className="text-muted-foreground">your plan</p>
                    <h4 className="font-medium text-xl">Essentials</h4>
                </div>

                <div className="flex flex-col gap-3 items-center">
                    <p className="text-muted-foreground">Billing cycle</p>
                    <h4 className="font-medium text-xl">Monthly</h4>
                </div>


                <div className="flex flex-col gap-3 items-center">
                    <p className="text-muted-foreground">next billing date</p>
                    <h4 className="font-medium text-xl">01/5/2025</h4>
                </div>

                <div className="flex flex-col gap-3 items-center">
                    <p className="text-muted-foreground">total</p>
                    <h4 className="font-medium text-xl">$199</h4>
                </div>
            </article>


            <h6 className="text-lg mt-8">Payment method</h6>

            <article className="px-6 py-8 border rounded-md mt-6">
                <div className="flex items-center gap-5">
                    <Vise />
                    <h6 className="font-medium text-xl text-muted-foreground">visa ...1234</h6>
                </div>
            </article>
        </section>
    )
}

export default BillingInfo