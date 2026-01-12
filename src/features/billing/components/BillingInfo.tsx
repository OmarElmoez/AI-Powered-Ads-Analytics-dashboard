import type { TPaymentMethod, TSubscriptionUser } from "../types"
import { BILLING_PLANS } from "../constants"

const BillingInfo = ({ paymentMethod, subscriptionUser }: { paymentMethod: TPaymentMethod | undefined, subscriptionUser: TSubscriptionUser | undefined }) => {
    const pricePlan = BILLING_PLANS.find((item) => item?.title === subscriptionUser?.planType)?.monthly.price
    return (
        <section>

            <article className="flex flex-col gap-2 mt-8">
                <h4 className="text-xl font-medium">Billing Info</h4>
                <p className="text-muted-foreground">Renewal information</p>
            </article>

            <article className="grid grid-cols-2 lg:grid-cols-4 mt-8 border px-6 py-10 gap-6 rounded-md">
                <div className="flex flex-col gap-3 items-center">
                    <p className="text-muted-foreground">your plan</p>
                    <h4 className="font-medium text-lg md:text-xl">{subscriptionUser?.planType}</h4>
                </div>

                <div className="flex flex-col gap-3 items-center">
                    <p className="text-muted-foreground">Billing cycle</p>
                    <h4 className="font-medium text-lg md:text-xl">{subscriptionUser?.billingInterval}</h4>
                </div>


                <div className="flex flex-col gap-3 items-center">
                    <p className="text-muted-foreground">End Date</p>
                    <h4 className="font-medium text-lg md:text-xl">{subscriptionUser?.currentPeriodEnd?.slice(0,10)}</h4>
                </div>

                <div className="flex flex-col gap-3 items-center">
                    <p className="text-muted-foreground">total</p>
                    <h4 className="font-medium text-lg md:text-xl">${pricePlan}</h4>
                </div>
            </article>


            <h6 className="text-lg mt-8">Payment method</h6>

            <article className="px-6 py-8 border rounded-md mt-6">
                <div className="flex items-center gap-5">
                    <h4 className="font-bold font-mono text-2xl">
                        <span className="text-3xl">
                            {paymentMethod?.brand?.charAt(0)?.toLocaleUpperCase()}
                        </span>

                        {paymentMethod?.brand?.slice(1)}
                    </h4>
                    <h6 className="font-medium text-xl text-muted-foreground">{paymentMethod?.brand} ...{paymentMethod?.last4}</h6>
                </div>
            </article>
        </section>
    )
}

export default BillingInfo