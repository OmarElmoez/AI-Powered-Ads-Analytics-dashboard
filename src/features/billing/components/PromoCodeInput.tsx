import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { previewPromoApi } from "../services";
import { isApiError } from "@/lib/api-helper";
import type { AppliedPromo, BillingPlanMode } from "../types";

const INVALID_PROMO_MESSAGE = "Invalid, expired, or already used code";

// The BE returns discountType as "monthly" | "yearly"; the plan cards use the
// "Monthly" | "Yearly" mode. Map at the boundary so the discount only shows on
// the matching tab.
const toPlanMode = (discountType?: "monthly" | "yearly"): BillingPlanMode =>
  discountType === "yearly" ? "Yearly" : "Monthly";

const describeApplied = (promo: AppliedPromo): string => {
  const planLabel = promo.mode === "Yearly" ? "yearly" : "monthly";
  if (!promo.durationIntervals || promo.durationIntervals <= 0) {
    return `${promo.percent}% off the ${planLabel} plan`;
  }
  const unit = promo.mode === "Yearly" ? "year" : "month";
  const plural = promo.durationIntervals === 1 ? "" : "s";
  return `${promo.percent}% off the ${planLabel} plan for ${promo.durationIntervals} ${unit}${plural}`;
};

type PromoCodeInputProps = {
  appliedPromo: AppliedPromo | null;
  onApply: (promo: AppliedPromo) => void;
  onRemove: () => void;
};

/**
 * Promo-code entry for the Plans page. Calls the READ-ONLY preview endpoint
 * on "Apply" and hands a validated { code, percent } back to the parent via
 * `onApply`. The parent owns the ephemeral applied-promo state (no
 * localStorage / query cache), so a page refresh clears the discount.
 */
const PromoCodeInput = ({
  appliedPromo,
  onApply,
  onRemove,
}: PromoCodeInputProps) => {
  const [code, setCode] = useState("");
  const [isApplying, setIsApplying] = useState(false);

  const handleApply = async () => {
    const trimmed = code.trim();
    if (!trimmed || isApplying) return;

    setIsApplying(true);
    try {
      const result = await previewPromoApi(trimmed);

      if (result.valid && typeof result.percent === "number") {
        const applied: AppliedPromo = {
          code: trimmed,
          percent: result.percent,
          mode: toPlanMode(result.discountType),
          durationIntervals: result.durationIntervals ?? null,
        };
        onApply(applied);
        toast.success(`Promo applied: ${describeApplied(applied)}`);
        setCode("");
      } else {
        toast.error(INVALID_PROMO_MESSAGE);
      }
    } catch (error) {
      const message = isApiError(error)
        ? error.message || INVALID_PROMO_MESSAGE
        : INVALID_PROMO_MESSAGE;
      toast.error(message);
    } finally {
      setIsApplying(false);
    }
  };

  if (appliedPromo) {
    return (
      <div className="mx-auto mt-6 flex max-w-md flex-col items-center gap-2 text-center">
        <p className="text-sm font-medium text-main-heading">
          Promo applied:{" "}
          <span className="font-semibold">{appliedPromo.code}</span> —{" "}
          {describeApplied(appliedPromo)}
        </p>
        <Button variant="link" size="sm" onClick={onRemove}>
          Remove promo code
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-6 flex w-full max-w-md flex-col items-center gap-2">
      <div className="flex w-full items-center gap-2">
        <Input
          value={code}
          onChange={(event) => setCode(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              void handleApply();
            }
          }}
          placeholder="Have a promo code?"
          aria-label="Promo code"
          autoCapitalize="characters"
          disabled={isApplying}
        />
        <Button
          type="button"
          onClick={() => void handleApply()}
          disabled={isApplying || code.trim().length === 0}
        >
          {isApplying ? "Applying..." : "Apply"}
        </Button>
      </div>
    </div>
  );
};

export default PromoCodeInput;
