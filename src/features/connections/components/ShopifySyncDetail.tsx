import { useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { ShopifyLogo } from "@/assets";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  useResyncShopify,
  useShopifyBackfillStatus,
} from "@/features/billing/hooks";
import type {
  TShopifyEntityProgressMap,
  TShopifySyncStatus,
} from "@/features/billing/types";
import { isApiError } from "@/lib/api-helper";
import { cn } from "@/lib/utils";
import { useTheme } from "@/providers/Theme";

type StatusMeta = {
  label: string;
  badgeClassName: string;
  showSpinner?: boolean;
};

const STATUS_META: Record<TShopifySyncStatus, StatusMeta> = {
  not_connected: {
    label: "Not connected",
    badgeClassName:
      "border-slate-300 text-slate-700 bg-slate-50 dark:bg-slate-900/40 dark:text-slate-300 dark:border-slate-700",
  },
  not_started: {
    label: "Not started",
    badgeClassName:
      "border-slate-300 text-slate-700 bg-slate-50 dark:bg-slate-900/40 dark:text-slate-300 dark:border-slate-700",
  },
  backfilling: {
    label: "Backfilling",
    badgeClassName:
      "border-blue-300 text-blue-700 bg-blue-50 dark:bg-blue-950/40 dark:text-blue-200 dark:border-blue-900",
    showSpinner: true,
  },
  resyncing: {
    label: "Resyncing",
    badgeClassName:
      "border-blue-300 text-blue-700 bg-blue-50 dark:bg-blue-950/40 dark:text-blue-200 dark:border-blue-900",
    showSpinner: true,
  },
  ready: {
    label: "Ready",
    badgeClassName:
      "border-green-500 text-green-700 bg-green-50 dark:bg-green-950/40 dark:text-green-200 dark:border-green-900",
  },
  error: {
    label: "Error",
    badgeClassName:
      "border-red-400 text-red-700 bg-red-50 dark:bg-red-950/40 dark:text-red-200 dark:border-red-900",
  },
  inactive: {
    label: "Inactive",
    badgeClassName:
      "border-yellow-400 text-yellow-800 bg-yellow-50 dark:bg-yellow-950/40 dark:text-yellow-200 dark:border-yellow-900",
  },
};

const formatNumber = (value: number): string =>
  new Intl.NumberFormat("en-US").format(value);

/**
 * Compute an overall progress percent across all backfilling entities.
 * Returns null if there is nothing meaningful to plot yet (no entity
 * has an estimatedTotal). Capped at 100.
 */
const computeOverallProgress = (
  progress: TShopifyEntityProgressMap | null | undefined,
): { processed: number; estimated: number; percent: number } | null => {
  if (!progress) return null;
  let processed = 0;
  let estimated = 0;
  for (const entity of Object.values(progress)) {
    if (!entity) continue;
    processed += entity.rowsProcessed ?? 0;
    if (entity.estimatedTotal && entity.estimatedTotal > 0) {
      estimated += entity.estimatedTotal;
    }
  }
  if (estimated === 0) return null;
  const percent = Math.min(100, Math.round((processed / estimated) * 100));
  return { processed, estimated, percent };
};

const truncate = (value: string, max: number): string =>
  value.length > max ? `${value.slice(0, max).trimEnd()}…` : value;

const ShopifySyncDetail = ({ enabled = true }: { enabled?: boolean }) => {
  const { theme } = useTheme();
  const { syncStatus, isLoadingSyncStatus, isErrorSyncStatus } =
    useShopifyBackfillStatus(enabled);
  const resync = useResyncShopify();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const overallStatus: TShopifySyncStatus = syncStatus?.status ?? "not_started";
  const statusMeta = STATUS_META[overallStatus];
  const isActive =
    overallStatus === "backfilling" || overallStatus === "resyncing";

  const progressInfo = useMemo(
    () => (isActive ? computeOverallProgress(syncStatus?.progress) : null),
    [isActive, syncStatus],
  );

  if (!enabled) return null;
  if (isLoadingSyncStatus && !syncStatus) return null;
  if (isErrorSyncStatus && !syncStatus) return null;
  if (!syncStatus || syncStatus.status === "not_connected") return null;

  const handleResyncConfirm = () => {
    resync.mutate(undefined, {
      onSuccess: () => {
        setConfirmOpen(false);
        toast.success("Resync started.");
      },
      onError: (error) => {
        setConfirmOpen(false);
        const message = isApiError(error)
          ? error.message
          : "Failed to start Shopify resync.";
        toast.error(message);
      },
    });
  };

  return (
    <>
      <div className="mt-6 space-y-2">
        <div className="flex items-center gap-2">
          <ShopifyLogo
            className="w-4 h-4 shrink-0"
            fill={theme === "dark" ? "white" : ""}
          />
          <h3 className="text-sm font-medium leading-none">
            Shopify store data sync
          </h3>
        </div>
        <p className="text-xs text-muted-foreground">
          Local mirror of {syncStatus.shopDomain ?? "your connected Shopify store"}.
          Resync re-pulls all orders, customers, products, and inventory from
          scratch.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-lg border border-lines-boarders bg-background px-4 py-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
          <Badge
            variant="outline"
            className={cn("shrink-0 gap-1.5", statusMeta.badgeClassName)}
          >
            {statusMeta.showSpinner ? (
              <Loader2 className="size-3 animate-spin" />
            ) : overallStatus === "ready" ? (
              <CheckCircle2 className="size-3" />
            ) : overallStatus === "error" ? (
              <AlertCircle className="size-3" />
            ) : null}
            {statusMeta.label}
          </Badge>

          {isActive && (
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <div className="h-1.5 min-w-[80px] flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-blue-500 transition-all duration-500"
                  style={{ width: `${progressInfo?.percent ?? 0}%` }}
                />
              </div>
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                {progressInfo
                  ? `${formatNumber(progressInfo.processed)} / ~${formatNumber(progressInfo.estimated)} (${progressInfo.percent}%)`
                  : "Starting…"}
              </span>
            </div>
          )}

          {overallStatus === "error" && syncStatus.lastError && (
            <span className="min-w-0 truncate text-xs text-red-700 dark:text-red-300">
              {truncate(syncStatus.lastError, 120)}
            </span>
          )}
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setConfirmOpen(true)}
          disabled={isActive || resync.isPending}
          className="shrink-0"
        >
          {resync.isPending ? (
            <>
              <LoadingSpinner size={12} />
              <span className="ml-2">Starting…</span>
            </>
          ) : (
            "Resync Shopify data"
          )}
        </Button>
        </div>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Resync Shopify data?</DialogTitle>
            <DialogDescription>
              This re-pulls all Shopify data from scratch. It can take a few
              minutes depending on your store size. Continue?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              type="button"
              onClick={() => setConfirmOpen(false)}
              disabled={resync.isPending}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleResyncConfirm}
              disabled={resync.isPending}
              className="min-w-[120px]"
            >
              {resync.isPending ? <LoadingSpinner size={12} /> : "Resync"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ShopifySyncDetail;
