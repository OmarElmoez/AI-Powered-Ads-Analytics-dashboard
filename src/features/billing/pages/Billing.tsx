import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import BillingInfo from "../components/BillingInfo"
import Invoices from "../components/Invoices"
import { useQuery } from "@tanstack/react-query"
import { getInformationBilling } from "../services"
import { Spinner } from "@/components/ui/spinner"
import { billingKeys } from "@/lib/query-keys"
import type { TResponseBilling } from "../types"
import { BILLING_PLANS } from "../constants"
import PlanCard from "../components/PlanCard"

const Billing = () => {
  const { data, isLoading } = useQuery<TResponseBilling>({
    queryKey: billingKeys.informationBilling(),
    queryFn: () => getInformationBilling(),
  });

  if (isLoading) return (
    <div className=" h-[600px] flex justify-center items-center">
      <Spinner />
    </div>
  )


  return (
    <>
      <header>
        <h1 className="text-2xl font-semibold mb-4">Billing</h1>
      </header>
      <Tabs defaultValue="your plan" >
        <TabsList className="flex gap-1 md:gap-5">
          <TabsTrigger value="your plan" className="text-lg md:text-xl px-4">your plan</TabsTrigger>
          <TabsTrigger value="Billing Info" className="text-lg md:text-xl px-4 ">Billing Info</TabsTrigger>
          <TabsTrigger value="Invoices" className="text-lg md:text-xl px-4">Invoices</TabsTrigger>
        </TabsList>
        <TabsContent value="your plan" >
          <div className="flex flex-col gap-2 mt-8 -mb-2">
            <h4 className="text-xl font-medium">Your plan</h4>
            <p className="text-muted-foreground">Your workspace is currently on the Essentials Plan</p>
          </div>
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-[54px] ">
            {BILLING_PLANS.map((plan) => (
              <PlanCard plan={plan} mode={"monthly"} key={plan.title} upgrade={true} />
            ))}
          </section>

        </TabsContent>
        <TabsContent value="Billing Info">
          <BillingInfo paymentMethod={data?.paymentMethod} subscriptionUser={data?.subscription} />
        </TabsContent>

        <TabsContent value="Invoices">
          <Invoices invoices={data?.invoices} />
        </TabsContent>

      </Tabs>
    </>
  )
}

export default Billing