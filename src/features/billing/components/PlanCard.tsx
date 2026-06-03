import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { CheckMark } from "../../auth/assets"
import { cn } from "@/lib/utils.ts";
import { Separator } from "@/components/ui/separator.tsx";
import type { BillingPlan, BillingPlanMode, TSubscriptionUser } from "../types";
import { useMatch } from "react-router-dom";
import ActionPlans from "./ActionPlans";
import ActionBilling from "./ActionBilling";
import { Badge } from "@/components/ui/badge";
import { getDiscountedPrice } from "../constants";


const PlanCard = ({
  plan,
  mode,
  currentSubscription,
  discountPercent,
  appliedPromoCode,
}: {
  plan: BillingPlan;
  mode: BillingPlanMode;
  currentSubscription?: TSubscriptionUser;
  discountPercent?: number;
  appliedPromoCode?: string;
}) => {
  const isMatch = useMatch("/plans");
  const isAnnually = mode === 'Yearly';

  const currentPlan = !isMatch && currentSubscription && currentSubscription.planType === plan.title && currentSubscription?.billingInterval === mode;

  const basePrice = isAnnually ? plan.annually.current_price : plan.monthly.price;
  const hasDiscount = !!discountPercent && discountPercent > 0;
  const discountedPrice = getDiscountedPrice(basePrice, discountPercent);


  return (
    <Card className={cn("min-w-[300px] flex-1 relative px-2 bg-background-input-sidebar border-lines-boarders")}>
      {currentPlan && (
        <Badge
          className="absolute top-3 right-3 border-green-500 text-green-600 bg-green-50"
          variant="outline"
        >
          Current Plan
        </Badge>
      )}
      <CardHeader className="px-0">
        <CardTitle className="text-black-1 text-xl border-2 text-center py-4">{plan.title}</CardTitle>
        <CardDescription className="text-base text-sub-heading h-12">{plan.description}</CardDescription>
      </CardHeader>



      <CardContent className="px-0 flex flex-col flex-1 gap-[30px]">
        <section className="">
          <div className="flex items-end gap-2 justify-center">
            {hasDiscount && (
              <span className="text-muted-foreground text-2xl font-medium line-through">{`${plan.currency_symbol}${basePrice}`}</span>
            )}
            <span className="text-black-1 text-4xl font-semibold">{`${plan.currency_symbol}${hasDiscount ? discountedPrice : basePrice}`}</span>
            <div className="text-sub-heading font-medium">
              <span className="text-sm text-muted-foreground"> {`${isAnnually ? plan.annually.text : plan.monthly.text}`}</span>
            </div>
          </div>
          {hasDiscount && (
            <p className="text-green-600 text-center mt-1 text-sm font-medium">
              Promo applied: {discountPercent}% off
            </p>
          )}
          <p className="text-muted-foreground text-center mt-2 text-lg">
            + {plan.currency_symbol}{isAnnually ? plan?.annually?.addtianalUser : plan?.monthly?.addtianalUser} per additional user
          </p>
        </section>

        {isMatch ? (
          <ActionPlans mode={mode} plan={plan} promoCode={appliedPromoCode} />
        ) : (
          <ActionBilling
            mode={mode}
            isCurrentPlan={!!currentPlan}
            currentSubscription={currentSubscription}
          />
        )}


        <Separator />

        <ul className={cn("space-y-2.5 [&>li]:flex [&>li]:items-center [&>li]:gap-2.5 [&>li]:text-base",
          plan.isRecommended ? "text-main-heading font-normal" : "text-sub-heading font-medium")}>
          {plan.features.map((feature, index) => (
            <li key={`feature-${index}`}>
              <CheckMark />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

export default PlanCard
