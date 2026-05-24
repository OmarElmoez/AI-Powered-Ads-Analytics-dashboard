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

const ALL_SYNC_ENTITIES = [
  "orders",
  "customers",
  "products",
  "inventory",
] as const satisfies readonly (keyof TShopifyEntityProgressMap)[];

const ENTITY_LABEL_SHORT: Record<(typeof ALL_SYNC_ENTITIES)[number], string> = {
  orders: "orders",
  customers: "customers",
  products: "products",
  inventory: "inventory",
};

type OverallProgress = {
  /** 0–100 integer. Monotonic-forward across the lifetime of a single sync. */
  percent: number;
  /** Count of entities currently in `done` state. */
  entitiesDone: number;
  /** Always 4 (orders / customers / products / inventory). */
  totalEntities: number;
  /** The first entity currently in `running` state, if any. */
  activeEntity: (typeof ALL_SYNC_ENTITIES)[number] | null;
  /** rowsProcessed of `activeEntity`, when one is running. */
  activeRowsProcessed: number;
  /** estimatedTotal of `activeEntity`, when reported by Shopify. Null while
   *  the bulk-op is still pre-stream / before its first batch. */
  activeEstimatedTotal: number | null;
};

/**
 * Compute an overall progress percent across all backfilling entities.
 *
 * Strategy: average each entity's own % completion across the fixed set of
 * 4 entities. Each entity contributes 0–100% of its own quarter:
 *
 *   - state=done                            → 100%
 *   - state=running, estimatedTotal known   → clamp(rowsProcessed/total) × 99
 *     (clamped at 99 so a still-running entity never reads as fully done)
 *   - state=running, no estimate yet        → 0%
 *   - state=pending / error / missing       → 0%
 *
 * This is MONOTONIC-FORWARD over the lifetime of one sync — each entity's
 * contribution only grows. Replaces the prior sum-of-rows / sum-of-estimates
 * math which jumped backwards every time a new entity's bulk-op completed
 * and added its estimatedTotal to the denominator (see Mohamed's screenshot
 * 2026-05-24 showing the bar going 100% → 87%).
 */
const computeOverallProgress = (
  progress: TShopifyEntityProgressMap | null | undefined,
): OverallProgress | null => {
  if (!progress) return null;
  let percentSum = 0;
  let entitiesDone = 0;
  let activeEntity: (typeof ALL_SYNC_ENTITIES)[number] | null = null;
  let activeRowsProcessed = 0;
  let activeEstimatedTotal: number | null = null;

  for (const entity of ALL_SYNC_ENTITIES) {
    const p = progress[entity];
    if (!p) continue;
    if (p.state === "done") {
      percentSum += 100;
      entitiesDone += 1;
      continue;
    }
    if (p.state === "running") {
      if (!activeEntity) {
        activeEntity = entity;
        activeRowsProcessed = p.rowsProcessed ?? 0;
        activeEstimatedTotal =
          p.estimatedTotal && p.estimatedTotal > 0
            ? p.estimatedTotal
            : null;
      }
      if (p.estimatedTotal && p.estimatedTotal > 0) {
        const rows = p.rowsProcessed ?? 0;
        const raw = (rows / p.estimatedTotal) * 100;
        // Clamp at 99 — a still-running entity should never read as 100%
        // (only `state=done` earns the final point).
        percentSum += Math.max(0, Math.min(99, raw));
      }
      continue;
    }
    // pending / error / unknown → 0% contribution
  }

  const percent = Math.min(100, Math.round(percentSum / ALL_SYNC_ENTITIES.length));
  return {
    percent,
    entitiesDone,
    totalEntities: ALL_SYNC_ENTITIES.length,
    activeEntity,
    activeRowsProcessed,
    activeEstimatedTotal,
  };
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
                {progressInfo ? (
                  <>
                    <span>{progressInfo.percent}%</span>
                    {progressInfo.activeEntity ? (
                      <>
                        <span className="px-1.5 opacity-40">·</span>
                        <span>
                          {ENTITY_LABEL_SHORT[progressInfo.activeEntity]}
                          {progressInfo.activeEstimatedTotal
                            ? ` ${formatNumber(
                                progressInfo.activeRowsProcessed,
                              )} / ~${formatNumber(
                                progressInfo.activeEstimatedTotal,
                              )}`
                            : ""}
                        </span>
                        <span className="px-1.5 opacity-40">·</span>
                        <span>
                          {progressInfo.entitiesDone}/
                          {progressInfo.totalEntities} done
                        </span>
                      </>
                    ) : null}
                  </>
                ) : (
                  "Starting…"
                )}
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
