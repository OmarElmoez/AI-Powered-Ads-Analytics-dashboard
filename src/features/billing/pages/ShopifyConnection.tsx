import LoadingSpinner from "@/components/shared/LoadingSpinner";
import FaildLoadData from "@/components/shared/FaildLoadData";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import TopBarUser from "@/features/auth/components/TopBarUser";
import { useAuthStore } from "@/features/auth/store";
import { useConnectShopify, useDisconnectShopify } from "@/features/connections/hooks";
import { useTheme } from "@/providers/Theme";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ShopifyLogo } from "@/assets";
import { cn } from "@/lib/utils";
import { useShopifyConnection, useSubscription } from "../hooks";
import { hasActiveSubscription as hasEntitledSubscription } from "../utils/subscription";

const STATUS_META = {
  connected: {
    label: "Connected",
    badgeClassName: "border-green-500 text-green-600 bg-green-50",
    title: "Shopify is ready for billing.",
    description: "Your brand has a connected Shopify store. Return to billing to activate your subscription."
  },
  not_connected: {
    label: "Not connected",
    badgeClassName: "border-slate-300 text-slate-700 bg-slate-50",
    title: "Connect Shopify before billing can be activated.",
    description: "Shopify billing requires an installed and connected Shopify store for the current brand."
  },
  incomplete: {
    label: "Incomplete",
    badgeClassName: "border-yellow-500 text-yellow-700 bg-yellow-50",
    title: "Finish your Shopify setup to continue.",
    description: "We found a partial Shopify connection, but billing will stay unavailable until the install is completed."
  }
} as const;

const REASON_TEXT = {
  connection_missing: "No Shopify connection was found for this brand yet.",
  shop_domain_missing: "The existing Shopify connection is missing the store domain.",
  access_token_missing: "The Shopify install is missing its access token. Reconnect the store to finish setup."
} as const;

const ShopifyConnection = () => {
  const { isLoggin, isPending, user } = useAuthStore();
  const {
    isLoadingSubscription,
    subscriptionUser,
    isErrorSubscription,
    isFetchedSubscription,
  } = useSubscription();
  const {
    shopifyConnection,
    isLoadingShopifyConnection,
    isErrorShopifyConnection,
    refetchShopifyConnection
  } = useShopifyConnection(true);
  const shopify = useConnectShopify();
  const disconnectShopify = useDisconnectShopify();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [openDisconnectDialog, setOpenDisconnectDialog] = useState(false);

  const returnTo = searchParams.get("returnTo");
  const safeReturnTo = returnTo?.startsWith("/") ? returnTo : "/plans";
  const interval = searchParams.get("interval");
  const connectionError = searchParams.get("error");
  const failedShopDomain = searchParams.get("shop");
  const returnHref =
    interval === "Monthly" || interval === "Yearly"
      ? `${safeReturnTo}?interval=${interval}`
      : safeReturnTo;
  const hasActiveSubscription = hasEntitledSubscription(subscriptionUser, isErrorSubscription);
  const isResolvingBrandSubscription =
    !!isLoggin &&
    user?.organization_type === "Brand" &&
    !isPending &&
    !isLoadingSubscription &&
    !isFetchedSubscription &&
    !isErrorSubscription;

  useEffect(() => {
    if (isPending || isLoadingSubscription || isResolvingBrandSubscription || isLoadingShopifyConnection) return;

    if (!isLoggin) {
      navigate("/auth/sign-in", { replace: true });
      return;
    }

    if (!user?.organization_type) {
      navigate("/auth/organization-type", { replace: true });
      return;
    }

    if (user.organization_type === "Agency") {
      navigate("/", { replace: true });
      return;
    }

    if (!user.brandId) {
      navigate("/auth/setup-workspace/brand", { replace: true });
      return;
    }

    if (hasActiveSubscription) {
      navigate("/", { replace: true });
    }
  }, [
    hasActiveSubscription,
    isLoadingShopifyConnection,
    isLoadingSubscription,
    isLoggin,
    isPending,
    navigate,
    user?.brandId,
    user?.organization_type
  ]);

  if (isPending || isLoadingSubscription || isResolvingBrandSubscription || isLoadingShopifyConnection) {
    return <LoadingSpinner />;
  }

  if (
    !isLoggin ||
    !user?.organization_type ||
    user.organization_type === "Agency" ||
    !user.brandId ||
    hasActiveSubscription
  ) {
    return <LoadingSpinner />;
  }

  if (isErrorShopifyConnection || !shopifyConnection) {
    return (
      <>
        <TopBarUser />
        <header className="text-center">
          <h1 className="text-main-heading font-semibold text-xl md:text-2xl lg:text-[32px]">Connect Shopify to continue</h1>
          <p className="text-muted-foreground font-medium text-base md:text-lg mt-3 md:mt-4">
            We couldn&apos;t load your Shopify connection state right now.
          </p>
        </header>
        <div className="mt-10">
          <FaildLoadData
            text="Failed to load the Shopify connection."
            refetch={() => {
              void refetchShopifyConnection();
            }}
          />
        </div>
      </>
    );
  }

  const statusMeta = STATUS_META[shopifyConnection.status];
  const reasonText = shopifyConnection.reason ? REASON_TEXT[shopifyConnection.reason] : null;
  const connectionErrorText =
    connectionError === "shop_already_connected"
      ? failedShopDomain
        ? `${failedShopDomain} is already connected to another brand. Disconnect it there first or choose a different store.`
        : "This Shopify store is already connected to another brand. Disconnect it there first or choose a different store."
      : connectionError === "missing_install_context"
        ? "Your Shopify install session expired before the connection could finish. Try connecting the store again."
        : connectionError
          ? "Shopify could not complete the connection for this brand."
          : null;
  const handleDisconnect = () => {
    disconnectShopify.mutate(undefined, {
      onSuccess: async () => {
        setOpenDisconnectDialog(false);
        await refetchShopifyConnection();
      },
    });
  };

  return (
    <>
      <TopBarUser />
      <header className="text-center">
        <h1 className="text-main-heading font-semibold text-xl md:text-2xl lg:text-[32px]">Connect Shopify to continue</h1>
        <p className="text-muted-foreground font-medium text-base md:text-lg mt-3 md:mt-4">
          Billing activation for brand accounts requires a connected Shopify store before checkout can start.
        </p>
      </header>

      <section className="mt-10 max-w-3xl mx-auto">
        <Card className="border-lines-boarders bg-background-input-sidebar">
          <CardHeader className="gap-6">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border bg-background">
              <ShopifyLogo className="w-7 h-7" fill={theme === "dark" ? "white" : ""} />
            </div>

            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="space-y-1">
                <CardTitle>Shopify</CardTitle>
                <CardDescription>{statusMeta.description}</CardDescription>
              </div>
              <Badge variant="outline" className={cn("w-fit", statusMeta.badgeClassName)}>
                {statusMeta.label}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {connectionErrorText && (
              <Alert className="border-red-300 bg-red-50 text-red-900 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
                <AlertTitle>Shopify connection failed</AlertTitle>
                <AlertDescription>
                  <p>{connectionErrorText}</p>
                </AlertDescription>
              </Alert>
            )}

            <Alert>
              <AlertTitle>{statusMeta.title}</AlertTitle>
              <AlertDescription>
                <p>Once Shopify is connected, you can return to billing and continue with the existing plan selection flow.</p>
              </AlertDescription>
            </Alert>

            {shopifyConnection.shopDomain && (
              <div className="rounded-lg border bg-background px-4 py-3">
                <p className="text-sm text-muted-foreground">Connected store</p>
                <p className="font-medium">{shopifyConnection.shopDomain}</p>
              </div>
            )}

            {reasonText && (
              <div className="rounded-lg border bg-background px-4 py-3">
                <p className="text-sm text-muted-foreground">Connection status</p>
                <p className="font-medium">{reasonText}</p>
              </div>
            )}

            <div className="rounded-lg border bg-background px-4 py-3">
              <p className="text-sm text-muted-foreground">Brand workspace</p>
              <p className="font-medium">{user?.brand?.name}</p>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col gap-3">
            {shopifyConnection.status === "connected" ? (
              <>
                <Button asChild className="w-full">
                  <Link to={returnHref}>Continue to billing</Link>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => setOpenDisconnectDialog(true)}
                  disabled={disconnectShopify.isPending}
                >
                  {disconnectShopify.isPending
                    ? "Disconnecting..."
                    : "Disconnect store"}
                </Button>
              </>
            ) : (
              <Button
                className="w-full"
                disabled={shopify.isPending}
                onClick={() => shopify.mutate()}
              >
                {shopify.isPending
                  ? "Redirecting..."
                  : shopifyConnection.status === "incomplete"
                    ? "Reconnect Shopify"
                    : "Connect Shopify"}
              </Button>
            )}
          </CardFooter>
        </Card>
      </section>

      <Dialog open={openDisconnectDialog} onOpenChange={setOpenDisconnectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Disconnect store?</DialogTitle>
            <DialogDescription>
              This will remove the current Shopify connection for{" "}
              <span className="font-bold text-black dark:text-white">
                {shopifyConnection.shopDomain || "this brand"}
              </span>
              . You can reconnect a different Shopify store before continuing to billing.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenDisconnectDialog(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              className="min-w-[84px]"
              onClick={handleDisconnect}
              disabled={disconnectShopify.isPending}
            >
              {disconnectShopify.isPending ? (
                <LoadingSpinner size={10} />
              ) : (
                "Confirm"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default ShopifyConnection
