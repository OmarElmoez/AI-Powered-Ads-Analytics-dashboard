import PlansList from "@/features/billing/components/PlansList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx";
import { useAuthStore } from "@/features/auth/store";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Plans = () => {
  const { subscription, isLoggin, isPending } = useAuthStore();
  const navigate = useNavigate()
  useEffect(() => {
    if (!isPending) {
      if (!isLoggin) navigate("/auth/sign-in");
      if (subscription && subscription.status === "Active") navigate("/");
    }


  }, [subscription])

  return (
    <>
      <header className="text-center">
        <h1 className="text-main-heading font-semibold text-xl md:text-2xl lg:text-[32px]">plans that support
          your growth</h1>
        <p className="text-muted-foreground font-medium text-base md:text-lg mt-3 md:mt-4">our pricing plans provide the
          necessary features
          for every stage of growth in your brand</p>
      </header>

      <Tabs defaultValue="monthly" className="mt-10 items-center">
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
    </>
  );
};

export default Plans;