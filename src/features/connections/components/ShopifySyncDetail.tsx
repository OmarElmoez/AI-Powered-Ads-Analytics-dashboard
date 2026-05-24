import { useMemo, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { ShopifyLogo } from "@/assets";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  useResyncShopify,
  useShopifyBackfillStatus,
} from "@/features/billing/hooks";
import type {
  TShopifyEntity,
  TShopifyEntityProgress,
  TShopifySyncStatus,
} from "@/features/billing/types";
import { isApiError } from "@/lib/api-helper";
import { cn } from "@/lib/utils";
import { useTheme } from "@/providers/Theme";

const ERROR_TRUNCATE_LENGTH = 200;

const ENTITY_ORDER: TShopifyEntity[] = [
  "orders",
  "customers",
  "products",
  "inventory",
];

const ENTITY_LABEL: Record<TShopifyEntity, string> = {
  orders: "Orders",
  customers: "Customers",
  products: "Products",
  inventory: "Inventory",
};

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

const ENTITY_STATE_BADGE: Record<
  TShopifyEntityProgress["state"],
  { label: string; className: string }
> = {
  pending: {
    label: "Pending",
    className:
      "border-slate-300 text-slate-700 bg-slate-50 dark:bg-slate-900/40 dark:text-slate-300 dark:border-slate-700",
  },
  running: {
    label: "Running",
    className:
      "border-blue-300 text-blue-700 bg-blue-50 dark:bg-blue-950/40 dark:text-blue-200 dark:border-blue-900",
  },
  done: {
    label: "Done",
    className:
      "border-green-500 text-green-700 bg-green-50 dark:bg-green-950/40 dark:text-green-200 dark:border-green-900",
  },
  error: {
    label: "Error",
    className:
      "border-red-400 text-red-700 bg-red-50 dark:bg-red-950/40 dark:text-red-200 dark:border-red-900",
  },
};

const formatNumber = (value: number): string =>
  new Intl.NumberFormat("en-US").format(value);

const formatRowsProcessed = (
  progress: TShopifyEntityProgress | undefined,
): string => {
  if (!progress) {
    return "—";
  }
  const processed = formatNumber(progress.rowsProcessed ?? 0);
  if (progress.estimatedTotal && progress.estimatedTotal > 0) {
    return `${processed} / ~${formatNumber(progress.estimatedTotal)}`;
  }
  return processed;
};

const truncate = (value: string, max: number): string =>
  value.length > max ? `${value.slice(0, max).trimEnd()}…` : value;

type ShopifySyncDetailProps = {
  /**
   * Optional override; when omitted the component uses the polling hook that
   * picks the brand id from the auth store / brand store automatically.
   */
  enabled?: boolean;
};

const ShopifySyncDetail = ({ enabled = true }: ShopifySyncDetailProps) => {
  const { theme } = useTheme();
  const { syncStatus, isLoadingSyncStatus, isErrorSyncStatus } =
    useShopifyBackfillStatus(enabled);
  const resync = useResyncShopify();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const entityListRef = useRef<HTMLDivElement | null>(null);

  const overallStatus: TShopifySyncStatus = syncStatus?.status ?? "not_started";
  const statusMeta = STATUS_META[overallStatus];

  const entities = useMemo(
    () =>
      ENTITY_ORDER.map((key) => ({
        key,
        label: ENTITY_LABEL[key],
        progress: syncStatus?.progress?.[key],
      })),
    [syncStatus],
  );

  if (!enabled) {
    return null;
  }

  if (isLoadingSyncStatus && !syncStatus) {
    return (
      <Card className="mt-6">
        <CardContent className="py-8">
          <LoadingSpinner size={20} />
        </CardContent>
      </Card>
    );
  }

  if (isErrorSyncStatus && !syncStatus) {
    // Silent failure — the connect card already conveys the connection state.
    return null;
  }

  if (!syncStatus || syncStatus.status === "not_connected") {
    return null;
  }

  const isActive =
    overallStatus === "backfilling" || overallStatus === "resyncing";

  const handleScrollToEntities = () => {
    entityListRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleResyncConfirm = () => {
    resync.mutate(undefined, {
      onSuccess: () => {
        setConfirmOpen(false);
        toast.success(
          "Resync started. The sync banner will show progress.",
        );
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
      <Card className="mt-6 border-lines-boarders">
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border bg-background shrink-0">
                <ShopifyLogo
                  className="w-5 h-5"
                  fill={theme === "dark" ? "white" : ""}
                />
              </div>
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2">
                  Shopify data sync
                </CardTitle>
                <CardDescription>
                  {syncStatus.shopDomain
                    ? `Backfill state for ${syncStatus.shopDomain}.`
                    : "Backfill state for the connected Shopify store."}
                </CardDescription>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className={cn("w-fit gap-1.5", statusMeta.badgeClassName)}
              >
                {statusMeta.showSpinner ? (
                  <Loader2 className="size-3 animate-spin" />
                ) : overallStatus === "ready" ? (
                  <CheckCircle2 className="size-3" />
                ) : overallStatus === "error" ? (
                  <AlertCircle className="size-3" />
                ) : (
                  <Clock className="size-3" />
                )}
                {statusMeta.label}
              </Badge>
              {overallStatus === "error" && (
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  className="px-1 text-red-700 dark:text-red-300"
                  onClick={handleScrollToEntities}
                >
                  View details
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent ref={entityListRef} className="space-y-3">
          {syncStatus.lastError && (
            <div className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-900 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
              <p className="font-medium">Last sync error</p>
              <p className="mt-0.5 break-words">
                {truncate(syncStatus.lastError, 400)}
              </p>
            </div>
          )}

          <div className="overflow-hidden rounded-lg border">
            {entities.map((entity, index) => {
              const progress = entity.progress;
              const entityState = progress?.state ?? "pending";
              const stateMeta = ENTITY_STATE_BADGE[entityState];
              const showError =
                progress?.state === "error" && !!progress?.lastError;
              const truncatedError = showError
                ? truncate(progress.lastError ?? "", ERROR_TRUNCATE_LENGTH)
                : null;

              return (
                <div
                  key={entity.key}
                  className={cn(
                    "flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
                    index > 0 && "border-t",
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-medium truncate">{entity.label}</span>
                    <Badge
                      variant="outline"
                      className={cn("shrink-0", stateMeta.className)}
                    >
                      {stateMeta.label}
                    </Badge>
                  </div>

                  <div className="flex flex-col items-start gap-1 sm:items-end">
                    <span className="text-sm tabular-nums text-muted-foreground">
                      {formatRowsProcessed(progress)}
                    </span>
                    {showError && truncatedError ? (
                      <TooltipProvider delayDuration={150}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="max-w-[28rem] truncate text-xs text-red-700 dark:text-red-300 cursor-help">
                              {truncatedError}
                            </span>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-md whitespace-pre-wrap break-words">
                            {progress?.lastError}
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() => setConfirmOpen(true)}
            disabled={isActive || resync.isPending}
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
        </CardFooter>
      </Card>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Resync Shopify data?</DialogTitle>
            <DialogDescription>
              This will re-pull all Shopify data from scratch. It can take a few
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
