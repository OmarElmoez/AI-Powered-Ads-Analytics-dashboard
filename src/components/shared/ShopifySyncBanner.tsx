import { Alert, AlertDescription } from "@/components/ui/alert";
import { useShopifyBackfillStatus } from "@/features/billing/hooks/useShopifyBackfillStatus";
import { Loader2Icon } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Soft inline banner shown above the chat input while the brand's Shopify
 * store is in the middle of a backfill or resync.
 *
 * Behavior (see ATMK-Shopify-Backfill-Plan.md §8.3 / §8.6):
 *  - Hidden when `status` is anything other than `backfilling | resyncing`.
 *  - The banner does NOT block the chat input — Shopify tools transparently
 *    fall back to the live API while syncing, so the agent always answers.
 *  - Disappears silently on completion (no celebration toast).
 *  - "View progress" links to the Settings page where per-entity progress
 *    chips live.
 *
 * Polling is owned by the hook, not this component. Mount/unmount is cheap.
 */
export function ShopifySyncBanner() {
  const { isSyncing } = useShopifyBackfillStatus();

  if (!isSyncing) return null;

  return (
    <Alert
      role="status"
      aria-live="polite"
      className="mb-2 border-blue-200 bg-blue-50/60 text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-100"
    >
      <Loader2Icon className="size-4 animate-spin" />
      <AlertDescription className="flex flex-wrap items-center gap-2 text-blue-900 dark:text-blue-100">
        <span>
          Your Shopify store is still syncing in the background. Answers may
          take a few extra seconds until it's done.
        </span>
        <Link
          to="/settings/data-sources"
          className="ml-auto text-xs underline underline-offset-2 opacity-80 transition hover:opacity-100"
        >
          View progress &rarr;
        </Link>
      </AlertDescription>
    </Alert>
  );
}
