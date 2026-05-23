import { useAuthStore } from "@/features/auth/store";
import { billingKeys } from "@/lib/query-keys";
import { useQuery } from "@tanstack/react-query";
import { getShopifySyncStatus } from "../services";
import type { TShopifySyncStatusResponse } from "../types";

/**
 * Possible final/non-polling states. When the response status is any of
 * these, we stop polling — there's nothing to wait for.
 */
const TERMINAL_STATUSES = new Set([
  "ready",
  "error",
  "not_connected",
  "not_started",
  "inactive",
]);

const POLL_INTERVAL_MS = 5000;

/**
 * Polls GET /shopify-connection/sync-status to drive the Shopify sync banner
 * and the Settings progress UI.
 *
 * Lifecycle (see ATMK-Shopify-Backfill-Plan.md §8.6):
 *  - First call: fetches once immediately.
 *  - Active sync (`backfilling | resyncing`): re-fetches every 5s.
 *  - Terminal status (`ready | error | not_connected | not_started | inactive`):
 *    React Query's dynamic `refetchInterval` returns `false`, polling halts.
 *  - Window focus: `refetchOnWindowFocus` triggers one fresh fetch when the
 *    user comes back to a stale tab.
 *
 * Errors are silent — the hook returns the last good data, and the UI
 * treats `undefined` as "not in a syncing state" (banner stays hidden).
 */
export const useShopifyBackfillStatus = (enabled = true) => {
  const { isLoggin, user } = useAuthStore();

  const isUserEligible =
    !!isLoggin && user?.organization_type === "Brand" && !!user?.brandId;

  const query = useQuery<TShopifySyncStatusResponse>({
    queryKey: billingKeys.shopifySyncStatus(user?.brandId),
    queryFn: () => getShopifySyncStatus(),
    enabled: enabled && isUserEligible,
    meta: {
      errorMessage: false,
    },
    refetchInterval: (q) => {
      const data = q.state.data as TShopifySyncStatusResponse | undefined;
      if (!data) return POLL_INTERVAL_MS;
      if (TERMINAL_STATUSES.has(data.status)) return false;
      return POLL_INTERVAL_MS;
    },
    refetchOnWindowFocus: true,
    staleTime: 0,
    retry: false,
  });

  const isSyncing =
    query.data?.status === "backfilling" || query.data?.status === "resyncing";

  return {
    syncStatus: query.data,
    isSyncing,
    isLoadingSyncStatus: query.isLoading,
    isErrorSyncStatus: query.isError,
    refetchSyncStatus: query.refetch,
  };
};
