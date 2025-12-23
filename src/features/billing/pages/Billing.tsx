import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import PlansList from "../components/PlansList"
import BillingInfo from "../components/BillingInfo"
import Invoices from "../components/Invoices"

const Billing = () => {
  return (
    <>
      <header>
        <h1 className="text-2xl font-semibold mb-4">Billing</h1>
      </header>
      <Tabs defaultValue="your plan">
        <TabsList className="flex gap-1 md:gap-5">
          <TabsTrigger value="your plan" className="text-lg md:text-xl px-4">your plan</TabsTrigger>
          <TabsTrigger value="Billing Info" className="text-lg md:text-xl px-4">Billing Info</TabsTrigger>
          <TabsTrigger value="Invoices" className="text-lg md:text-xl px-4">Invoices</TabsTrigger>
        </TabsList>
        <TabsContent value="your plan">
          <div className="flex flex-col gap-2 mt-8 -mb-2">
            <h4 className="text-xl font-medium">Your plan</h4>
            <p className="text-muted-foreground">Your workspace is currently on the Essentials Plan</p>
          </div>
          <PlansList mode="monthly" upgrade={true} />
        </TabsContent>

        <TabsContent value="Billing Info">
          <BillingInfo/>
        </TabsContent>

        <TabsContent value="Invoices">
          <Invoices/>
        </TabsContent>

      </Tabs>
    </>
  )
}

export default Billing