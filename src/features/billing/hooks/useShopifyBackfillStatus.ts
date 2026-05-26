import { useAuthStore } from "@/features/auth/store";
import { useBrandStore } from "@/features/brands/store";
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
  // Agency users keep the active brand context in useBrandStore. The Connections
  // page uses `selectBrandForConnection`, the chat header uses `selectBrand`.
  // We try both so the hook works from either surface (Settings ▶ Data Sources
  // and Chat ▶ Sync banner).
  const selectBrandForConnection = useBrandStore(
    (s) => s.selectBrandForConnection,
  );
  const selectBrandChat = useBrandStore((s) => s.selectBrand?.id ?? null);

  // Allow both Brand owners and Agency users (with an active brand context) to
  // see the Shopify sync bar. Previously gated to `user.organization_type ===
  // "Brand"` — but Agency users managing a brand's connections from
  // /settings/data-sources also need to see backfill state and trigger
  // /resync. Resolve the active brand the same way Connections.tsx does
  // (line 130): Brand users use `user.brandId`, Agency users use the
  // brand-store fallback. The axios interceptor (`src/lib/axios.ts`) injects
  // the same brand into the `x-brand-id` request header, so the BE endpoint
  // sees the correct brand regardless of org-type.
  const activeBrandId =
    user?.organization_type === "Brand"
      ? user?.brandId ?? null
      : selectBrandForConnection ?? selectBrandChat;

  const isUserEligible = !!isLoggin && !!activeBrandId;

  const query = useQuery<TShopifySyncStatusResponse>({
    queryKey: billingKeys.shopifySyncStatus(activeBrandId),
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
