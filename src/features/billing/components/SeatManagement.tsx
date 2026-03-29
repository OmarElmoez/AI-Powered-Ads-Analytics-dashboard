import { Button } from "@/components/ui/button";
import { isApiError } from "@/lib/api-helper";
import { toast } from "sonner";
import { useAddSeat, useRemoveSeat } from "../hooks";
import type { TResponseBilling } from "../types";

const SeatManagement = ({ billing }: { billing: TResponseBilling }) => {
  const addSeatMutation = useAddSeat();
  const removeSeatMutation = useRemoveSeat();
  const { seatManagement, subscription } = billing;
  const canRemoveSeat =
    seatManagement.totalSeats > seatManagement.includedSeats;

  const handleAddSeat = () => {
    addSeatMutation.mutate(1, {
      onError: (error) => {
        if (isApiError(error) && typeof error.billingUrl === "string") {
          toast.error(error.message);
          window.location.href = error.billingUrl;
          return;
        }

        if (isApiError(error)) {
          toast.error(`Error: ${error.message}`);
          return;
        }

        toast.error("Something went wrong");
      },
    });
  };

  const handleRemoveSeat = () => {
    removeSeatMutation.mutate(1, {
      onError: (error) => {
        if (isApiError(error)) {
          toast.error(`Error: ${error.message}`);
          return;
        }

        toast.error("Something went wrong");
      },
    });
  };

  return (
    <section className="mt-8 space-y-4">
      <div>
        <h6 className="text-lg font-medium">Seats</h6>
        <p className="text-sm text-muted-foreground">
          Add or remove paid seats for your workspace. Removing seats updates
          the next cycle only and restricts overflow users if the workspace is
          over capacity.
        </p>
      </div>

      <article className="grid grid-cols-2 lg:grid-cols-5 gap-4 border rounded-md px-6 py-6">
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Included</p>
          <h4 className="text-lg font-medium">
            {seatManagement.includedSeats}
          </h4>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Extra seats</p>
          <h4 className="text-lg font-medium">{seatManagement.extraSeats}</h4>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Used / Total</p>
          <h4 className="text-lg font-medium">
            {seatManagement.usedSeats} / {seatManagement.totalSeats}
          </h4>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Available</p>
          <h4 className="text-lg font-medium">
            {seatManagement.availableSeats}
          </h4>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Restricted</p>
          <h4 className="text-lg font-medium">
            {seatManagement.restrictedSeats}
          </h4>
        </div>
      </article>

      {seatManagement.autoBillingEnabled && (
        <article className="grid grid-cols-1 md:grid-cols-3 gap-4 border rounded-md px-6 py-6">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">Usage cap</p>
            <h4 className="text-lg font-medium">
              {billing.shopify.recurringCurrency || "USD"}{" "}
              {seatManagement.usageCap || "0"}
            </h4>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">Usage spent</p>
            <h4 className="text-lg font-medium">
              {billing.shopify.recurringCurrency || "USD"}{" "}
              {seatManagement.usageSpent || "0"}
            </h4>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">Cap remaining</p>
            <h4 className="text-lg font-medium">
              {seatManagement.usageCapRemaining ?? 0}
            </h4>
          </div>
        </article>
      )}

      {subscription.shopifyUsageLastChargeError && (
        <div className="rounded-md border border-yellow-300 bg-yellow-50 px-4 py-3 text-sm text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700">
          {subscription.shopifyUsageLastChargeError}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <Button
          type="button"
          onClick={handleAddSeat}
          disabled={addSeatMutation.isPending}
        >
          {addSeatMutation.isPending ? "Adding..." : "Add seat"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleRemoveSeat}
          disabled={removeSeatMutation.isPending || !canRemoveSeat}
        >
          {removeSeatMutation.isPending ? "Removing..." : "Remove seat"}
        </Button>
      </div>
    </section>
  );
};

export default SeatManagement;
