import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { CheckMark } from "../assets"
import { cn } from "@/lib/utils.ts";
import type { BillingPlan } from "../types";
import { Separator } from "@/components/ui/separator.tsx";

const PlanCard = ({
                    title,
                    description,
                    monthly,
                    annually,
                    isRecommended,
                    features,
                    cta_text,
                    currency_symbol,
                    mode
                  }: BillingPlan & { mode: 'monthly' | 'annually' }) => {

  const isAnnually = mode === 'annually';

  return (
    <Card className={cn("w-[300px] relative px-2",
      isRecommended ? "bg-background-icons-selections" : "bg-background-input-sidebar",
      isRecommended ? "border-2 border-background-icons-selections" : "border-lines-boarders",
      isRecommended && "[box-shadow:0px_0px_5px_0px_#E9EFFF38]",)}>

      <CardHeader className="px-0">
        {/*<div className={cn("hidden bg-primary items-center justify-center gap-3 py-4 rounded-full",*/}
        {/*  isRecommended && "flex absolute w-48 h-[50px] -top-[25px] left-[50%] translate-x-[-50%]")}>*/}
        {/*  <Star/>*/}
        {/*  <span className="font-medium text-base text-background-tables">Best Value</span>*/}
        {/*</div>*/}
        <CardTitle className="text-black-1 text-xl border-2 text-center py-4">{title}</CardTitle>
        <CardDescription className="text-base text-sub-heading h-12">{description}</CardDescription>
      </CardHeader>



      <CardContent className="px-0 flex flex-col flex-1 gap-[30px]">
        <section className="flex-1">
          <div className="flex items-end gap-2 justify-center">
            <span className="text-black-1 text-4xl font-semibold">{`${currency_symbol}${isAnnually ? annually.current_price : monthly.price}`}</span>
            <div className="text-sub-heading font-medium">
                <span className="text-sm text-black"> {`${isAnnually ? annually.text : monthly.text}`}</span>
            </div>
          </div>
        </section>

        <button
          className="w-full h-[50px] rounded-[14px] bg-primary text-white cursor-pointer">{cta_text}
        </button>

        <Separator />

        <ul className={cn("space-y-2.5 [&>li]:flex [&>li]:items-center [&>li]:gap-2.5 [&>li]:text-base",
          isRecommended ? "text-main-heading font-normal" : "text-sub-heading font-medium")}>
          {features.map((feature, index) => (
            <li key={`feature-${index}`}>
              <CheckMark/>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="px-0">
        {/*<button*/}
        {/*  className="w-full h-[50px] rounded-[14px] bg-primary text-white cursor-pointer">{cta_text}*/}
        {/*</button>*/}
      </CardFooter>
    </Card>
  )
}

export default PlanCard