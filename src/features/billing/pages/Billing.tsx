import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import BillingInfo from "../components/BillingInfo"
import Invoices from "../components/Invoices"
import { useQuery } from "@tanstack/react-query"
import { getInformationBilling } from "../services"
import { billingKeys } from "@/lib/query-keys"
import type { TResponseBilling } from "../types"
import LoadingSpinner from "@/components/shared/LoadingSpinner"
import PlansList from "../components/PlansList"

const Billing = () => {
  const { data, isLoading } = useQuery<TResponseBilling>({
    queryKey: billingKeys.informationBilling(),
    queryFn: () => getInformationBilling(),
  });

  if (isLoading) return (
    <LoadingSpinner />
  )


  return (
    <>
      <header>
        <h1 className="text-xl lg:text-2xl font-semibold mb-4">Billing</h1>
      </header>
      <Tabs defaultValue="your plan" className="pb-12">
        <TabsList className="flex gap-1 md:gap-5">
          <TabsTrigger value="your plan" className="text-md md:text-lg lg:text-xl px-4 cursor-pointer">Your plan</TabsTrigger>
          <TabsTrigger value="Billing Info" className="text-md md:text-lg lg:text-xl px-4 cursor-pointer">Billing Info</TabsTrigger>
          <TabsTrigger value="Invoices" className="text-md md:text-lg lg:text-xl px-4 cursor-pointer">Invoices</TabsTrigger>
        </TabsList>
        <TabsContent value="your plan" >
          <div className="flex flex-col gap-2 mt-8 -mb-2">
            <h4 className="text-xl font-medium">Your plan</h4>
            <p className="text-muted-foreground">Your workspace is currently on the {data?.subscription?.planType} Plan</p>
          </div>
          <Tabs defaultValue={data?.subscription?.billingInterval === 'Yearly' ? "annually" : "monthly"} className="mt-10 items-center">
            <TabsList >
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="annually">Annually</TabsTrigger>
            </TabsList>
            <TabsContent value="annually">
              <PlansList mode="annually" />
            </TabsContent>
            <TabsContent value="monthly">
              <PlansList mode="monthly" />
            </TabsContent>
          </Tabs>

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