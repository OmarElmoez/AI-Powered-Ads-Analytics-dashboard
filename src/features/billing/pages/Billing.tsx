import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import BillingInfo from "../components/BillingInfo"
import Invoices from "../components/Invoices"
import LoadingSpinner from "@/components/shared/LoadingSpinner"
import PlansList from "../components/PlansList"
import { useGetInformationBilling } from "../hooks"
import { useEffect } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { billingKeys } from "@/lib/query-keys"

const Billing = () => {
  const queryClient = useQueryClient();
  const { isLoadingInformationBilling, dataInformationBilling } = useGetInformationBilling()
  const isCancel = dataInformationBilling && dataInformationBilling?.subscription?.cancelAtPeriodEnd ? true : false


  useEffect(() => {
    queryClient.invalidateQueries({
      queryKey: billingKeys.informationBilling(),
    })
  }, [])
  if (isLoadingInformationBilling) return (
    <LoadingSpinner />
  )


  return (
    <>
      <header>
        <h1 className="text-xl lg:text-2xl font-semibold mb-4">Billing</h1>
      </header>
      {isCancel && (
        <div className="w-full p-4 text-sm rounded-md border text-yellow-800 bg-yellow-100 border-yellow-300 dark:text-yellow-300 dark:bg-yellow-900/30 dark:border-yellow-700">
          Your subscription is cancelled and will expire at{" "}
          <span className="font-semibold text-yellow-900 dark:text-yellow-200">
            {dataInformationBilling?.subscription?.currentPeriodEnd?.slice(0, 10)}
          </span>.
        </div>
      )}
      <Tabs defaultValue="your plan" className="pb-12">
        <TabsList className="flex gap-1 md:gap-5">
          <TabsTrigger value="your plan" className="text-md md:text-lg lg:text-xl px-4 cursor-pointer">Your plan</TabsTrigger>
          <TabsTrigger value="Billing Info" className="text-md md:text-lg lg:text-xl px-4 cursor-pointer">Billing Info</TabsTrigger>
          <TabsTrigger value="Invoices" className="text-md md:text-lg lg:text-xl px-4 cursor-pointer">Invoices</TabsTrigger>
        </TabsList>
        <TabsContent value="your plan" >

          <div className="flex flex-col gap-2 mt-8 -mb-2">
            <h4 className="text-xl font-medium">Your plan</h4>
            <p className="text-muted-foreground">Your workspace is currently on the {dataInformationBilling?.subscription?.planType} Plan</p>
          </div>

          <Tabs defaultValue={dataInformationBilling?.subscription?.billingInterval === 'Yearly' ? "annually" : "monthly"} className="mt-10 items-center">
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
          <BillingInfo paymentMethod={dataInformationBilling?.paymentMethod} subscriptionUser={dataInformationBilling?.subscription} />
        </TabsContent>

        <TabsContent value="Invoices">
          <Invoices invoices={dataInformationBilling?.invoices} />
        </TabsContent>

      </Tabs>
    </>
  )
}

export default Billing