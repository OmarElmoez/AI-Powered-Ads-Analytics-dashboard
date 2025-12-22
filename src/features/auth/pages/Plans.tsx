import PlansList from "@/features/auth/components/PlansList.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx";

const Plans = () => {
  return (
    <>
      <header className="text-center mt-4">
        <h1 className="text-main-heading font-semibold text-xl md:text-2xl lg:text-[32px]">plans that support
          your growth</h1>
        <p className="text-muted-foreground font-medium text-base md:text-lg mt-3 md:mt-4">our pricing plans provide the
          necessary features
          for every stage of growth in your brand</p>
      </header>

      <Tabs defaultValue="monthly" className="mt-10 items-center">
        <TabsList>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
          <TabsTrigger value="annually">Annually</TabsTrigger>
        </TabsList>
        <TabsContent value="annually">
          <PlansList mode="annually"/>
        </TabsContent>
        <TabsContent value="monthly">
          <PlansList mode="monthly"/>
        </TabsContent>

      </Tabs>
    </>
  );
};

export default Plans;