import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuthStore } from "@/features/auth/store";
import { billingKeys } from "@/lib/query-keys";
import { useQuery } from "@tanstack/react-query";
import { CreditCard } from "lucide-react";
import { useState } from "react";
import { getInformationBilling } from "../services";
import type { TResponseBilling } from "../types";

// Session-scoped dismissal so "Not now" doesn't nag on every navigation but
// the dialog returns on the next login / full reload until the charge is
// approved (or declined) in Shopify. Scoped per brand + target seat count so
// a NEW pending charge (or another user in the same tab) re-triggers the
// dialog. The billing page keeps its persistent banner regardless.
const DISMISS_KEY_PREFIX = "atmk_seat_approval_dismissed";

const readDismissFlag = (key: string) => {
  try {
    return sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
};

/**
 * Month-end-style popup (same pattern as MonthlyBudgetDialog) shown to the
 * brand owner when a one-time seat charge is awaiting approval in Shopify —
 * typically the seat renewal charge created when the billing period rolls.
 * While the charge is unapproved the extra seats are restricted by the BE, so
 * this is the in-app nudge that gets them unblocked.
 *
 * `suppressed` lets the mount point hide this dialog while another blocking
 * dialog (e.g. the month-end budget update) is open, so they don't stack.
 */
const PendingSeatApprovalDialog = ({
  suppressed = false,
}: {
  suppressed?: boolean;
}) => {
  const { isLoggin, user } = useAuthStore();
  // Only the brand owner can approve billing (BE endpoint is owner-gated).
  const isBrandOwner =
    !!isLoggin &&
    user?.organization_type === "Brand" &&
    user?.role === "Owner" &&
    !!user?.brandId;

  const { data: billing } = useQuery<TResponseBilling>({
    queryKey: billingKeys.informationBilling(),
    queryFn: () => getInformationBilling(),
    enabled: isBrandOwner,
    // The billing read triggers a full Shopify sync on the BE — don't refire
    // it on every Chat navigation. A post-approval return from Shopify is a
    // full page load (fresh cache), so the dialog still clears promptly.
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    meta: {
      errorMessage: false,
    },
    retry: false,
  });

  const [isRedirecting, setIsRedirecting] = useState(false);
  const [dismissedKey, setDismissedKey] = useState<string | null>(null);

  const pendingSeatApproval =
    billing?.shopify?.oneTimeSeatModel === true
      ? (billing?.shopify?.pendingSeatApproval ?? null)
      : null;
  const restrictedSeats = billing?.seatManagement?.restrictedSeats ?? 0;

  const dismissKey = `${DISMISS_KEY_PREFIX}:${user?.brandId ?? ""}:${
    pendingSeatApproval?.seats ?? "?"
  }`;
  const dismissed = dismissedKey === dismissKey || readDismissFlag(dismissKey);

  if (!isBrandOwner || !pendingSeatApproval?.url || dismissed || suppressed) {
    return null;
  }

  const handleApprove = () => {
    // Same return-to-billing flag the billing page uses so the merchant lands
    // back on /settings/billing after approving in Shopify.
    try {
      sessionStorage.setItem("atmk_return_to_billing", "1");
    } catch {
      /* sessionStorage unavailable — non-fatal */
    }
    setIsRedirecting(true);
    window.location.href = pendingSeatApproval.url!;
  };

  const handleNotNow = () => {
    try {
      sessionStorage.setItem(dismissKey, "1");
    } catch {
      /* sessionStorage unavailable — non-fatal */
    }
    setDismissedKey(dismissKey);
  };

  return (
    <Dialog open>
      <DialogContent
        className="max-w-[520px]! p-6 sm:p-10 rounded-3xl border-none shadow-2xl"
        showCloseButton={false}
      >
        <div className="flex flex-col items-center text-center space-y-4 sm:space-y-5">
          <div className="bg-slate-100 p-3 rounded-full">
            <CreditCard className="w-6 h-6 text-slate-600" strokeWidth={2} />
          </div>
          <DialogHeader className="space-y-3">
            <DialogTitle className="text-[22px] sm:text-[26px] font-bold text-[#1a1a1a] tracking-tight">
              Your extra seats need approval
            </DialogTitle>
            <DialogDescription className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-[420px] mx-auto">
              A seat charge is waiting for your approval in Shopify
              {typeof pendingSeatApproval.seats === "number"
                ? ` (to keep ${pendingSeatApproval.seats} seats)`
                : ""}
              .{" "}
              {restrictedSeats > 0
                ? `${restrictedSeats} team member${restrictedSeats === 1 ? " is" : "s are"} restricted until the charge is approved.`
                : "Extra seats stay inactive until the charge is approved."}{" "}
              Your plan price and renewal date stay the same.
            </DialogDescription>
          </DialogHeader>

          <div className="flex w-full flex-col gap-3 pt-2">
            <Button
              type="button"
              className="w-full bg-[#4e5a65] hover:bg-[#3f4952] text-white h-12 text-base font-bold rounded-lg shadow-md transition-all"
              onClick={handleApprove}
              disabled={isRedirecting}
            >
              {isRedirecting ? "Redirecting..." : "Approve in Shopify"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full h-10 text-sm text-slate-500"
              onClick={handleNotNow}
              disabled={isRedirecting}
            >
              Not now
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PendingSeatApprovalDialog;
