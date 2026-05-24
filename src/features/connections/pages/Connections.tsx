import {
  Card,
  CardAction,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.tsx";
import { MetaLogo, ShopifyLogo, GoogleAdsLogo } from "@/assets";
import { Button } from "@/components/ui/button.tsx";
import { useEffect, useState } from "react";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import ShopifySyncDetail from "@/features/connections/components/ShopifySyncDetail";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.tsx";
import type {
  TAccount,
  TPlatform,
  TTableData,
} from "@/features/connections/types";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  useConnectPlatform,
  useConnectShopify,
  useDebounce,
  usePlatformAccounts,
} from "@/features/connections/hooks";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group.tsx";
import { Field, FieldLabel } from "@/components/ui/field.tsx";
import {
  confirmAccount,
  disconnectAccount,
  getAllAccounts,
} from "@/features/connections/services";
import { isApiError } from "@/lib/api-helper.ts";
import { toast } from "sonner";
import { cn } from "@/lib/utils.ts";
import { Input } from "@/components/ui/input.tsx";
import { useTheme } from "@/providers/Theme.tsx";
import { useAuthStore } from "@/features/auth/store";
import CurrentBrand from "../components/CurrentBrand";
import { useBrandStore } from "@/features/brands/store";
import { useGetBrands } from "@/features/brands/hooks";
import BrandProfile from "@/features/connections/components/BrandProfile.tsx";
import { useFlags } from "launchdarkly-react-client-sdk";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { authKeys, billingKeys } from "@/lib/query-keys";
import { useCancelSubscription } from "@/features/billing/hooks";
import { getInformationBilling } from "@/features/billing/services";
import type { TResponseBilling } from "@/features/billing/types";

const Connections = () => {
  const { theme } = useTheme();
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const cancelSubscriptionMutation = useCancelSubscription();
  const { brands, isLoadingBrands } = useGetBrands();
  const { enableBrandProfile } = useFlags();
  const brandIdConnection = useBrandStore(
    (state) => state.selectBrandForConnection,
  );
  const resetBrandConnection = useBrandStore(
    (state) => state.resetBrandConnection,
  );

  const ICONS = {
    shopify: (
      <ShopifyLogo fill={theme === "dark" ? "white" : ""} className="w-6 h-6" />
    ),
    google: (
      <GoogleAdsLogo
        fill={theme === "dark" ? "white" : ""}
        className="w-6 h-6"
      />
    ),
    meta: (
      <MetaLogo fill={theme === "dark" ? "white" : ""} className="w-6 h-6" />
    ),
  };
  const navigate = useNavigate();

  const [openDialog, setOpenDialog] = useState(false);
  const [openDisconnectDialog, setOpenDisconnectDialog] = useState(false);
  const [selectedAccountId, setSelectedAccountId] = useState("");
  const [selectedAccountName, setSelectedAccountName] = useState("");
  const [selectedAccountPlatform, setSelectedAccountPlatform] = useState<
    string | null
  >(null);
  const [tableData, setTableData] = useState<TTableData[]>([]);
  const [loadingTable, setLoadingTable] = useState(false);
  const [isDisconnect, setIsDisconnect] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery);
  const [searchParams, setSearchParams] = useSearchParams();
  const rawPlatform = searchParams.get("platform");
  const connection_error = searchParams.get("error");
  const shopDomain = searchParams.get("shop");
  const [selectedIntegratorEmail, setSelectedIntegratorEmail] = useState("");

  const platformFromQuery = rawPlatform?.split("?")[0];
  const platform: TPlatform | undefined =
    platformFromQuery === "google" || platformFromQuery === "meta"
      ? platformFromQuery
      : undefined;
  const isShopifyRedirect = platformFromQuery === "shopify";

  const google = useConnectPlatform("google");
  const meta = useConnectPlatform("meta");
  const shopify = useConnectShopify();

  const {
    data: accounts,
    isLoading: isFetchingAccounts,
    isError: isFetchingAccountsError,
  } = usePlatformAccounts(platform, connection_error);
  const effectiveConnectionBrandId =
    user?.organization_type === "Brand" ? user?.brandId : brandIdConnection;
  const shouldLoadShopifyBilling =
    !!effectiveConnectionBrandId &&
    tableData.some((item) => item.platform === "shopify");
  const shopifyBillingQueryKey = [
    ...billingKeys.informationBilling(),
    effectiveConnectionBrandId,
  ];
  const { data: shopifyBilling, isLoading: isLoadingShopifyBilling } =
    useQuery<TResponseBilling>({
      queryKey: shopifyBillingQueryKey,
      queryFn: () => getInformationBilling(),
      enabled: shouldLoadShopifyBilling,
      meta: {
        errorMessage: false,
      },
      retry: false,
    });
  const shopifySubscription = shopifyBilling?.subscription;
  const isShopifyCancellationScheduled =
    !!shopifySubscription &&
    (shopifySubscription.cancelAtPeriodEnd ||
      shopifySubscription.status === "Canceled");

  useEffect(() => {
    if (!isShopifyRedirect || !connection_error) {
      return;
    }

    if (connection_error === "shop_already_connected") {
      toast.error(
        shopDomain
          ? `${shopDomain} is already connected to another brand.`
          : "This Shopify store is already connected to another brand.",
      );
    } else if (connection_error === "missing_install_context") {
      toast.error(
        "Your Shopify install session expired. Please try connecting the store again.",
      );
    } else {
      toast.error("Failed to connect Shopify.");
    }

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("platform");
    nextParams.delete("connected");
    nextParams.delete("error");
    nextParams.delete("shop");
    setSearchParams(nextParams, { replace: true });
  }, [
    connection_error,
    isShopifyRedirect,
    searchParams,
    setSearchParams,
    shopDomain,
  ]);

  useEffect(() => {
    if (isFetchingAccountsError) {
      searchParams.delete("platform");
      navigate("/settings/data-sources");
    }

    if (accounts && accounts.length > 0) {
      setOpenDialog(true);
    }
  }, [
    accounts,
    google.error,
    isFetchingAccountsError,
    meta.error,
    navigate,
    searchParams,
  ]);

  const getTableData = async () => {
    setLoadingTable(true);
    const res = await getAllAccounts("connection");
    if (isApiError(res)) {
      toast.error(res.message);
      setLoadingTable(false);
      return;
    }
    setTableData(res);
    setLoadingTable(false);
  };

  useEffect(() => {
    if (user?.organization_type === "Agency" && !brandIdConnection) {
      return;
    }
    getTableData();
  }, []);

  const handleConfirmDialog = async () => {
    if (!platform) {
      return;
    }

    const res = await confirmAccount({
      adAccountId: selectedAccountId,
      platform,
      name: selectedAccountName,
      integratorEmail: selectedIntegratorEmail,
    });

    if (isApiError(res)) {
      toast.error(res.message);
      return;
    }
    setOpenDialog(false);
    await getTableData();
    searchParams.delete("platform");
    navigate("/settings/data-sources", { replace: true });
  };

  const connectionState = tableData.reduce<
    Record<"google" | "meta" | "shopify", boolean>
  >(
    (acc, item) => {
      if (
        item.platform === "google" ||
        item.platform === "meta" ||
        item.platform === "shopify"
      ) {
        acc[item.platform] = true;
      }
      return acc;
    },
    {
      google: false,
      meta: false,
      shopify: false,
    },
  );

  const handleDisconnect = async (adAccountId: string) => {
    setIsDisconnect(true);
    const res = await disconnectAccount({ adAccountId });
    if (isApiError(res)) {
      setIsDisconnect(false);
      throw new Error(res.message);
    }
    setOpenDisconnectDialog(false);
    setIsDisconnect(false);
    await getTableData();

    if (
      selectedAccountPlatform === "shopify" &&
      user?.organization_type === "Brand"
    ) {
      queryClient.removeQueries({
        queryKey: authKeys.currentSubscription(),
      });
      queryClient.removeQueries({
        queryKey: billingKeys.informationBilling(),
      });
      queryClient.removeQueries({
        queryKey: billingKeys.shopifyConnection(user?.brandId),
      });

      navigate("/plans/shopify?returnTo=%2Fplans&interval=Monthly", {
        replace: true,
      });
    }
  };

  const handleCancelShopifySubscription = () => {
    if (
      !shopifySubscription ||
      isShopifyCancellationScheduled ||
      cancelSubscriptionMutation.isPending
    ) {
      return;
    }

    cancelSubscriptionMutation.mutate(undefined, {
      onSuccess: (data) => {
        setOpenDisconnectDialog(false);
        queryClient.setQueryData<TResponseBilling | undefined>(
          shopifyBillingQueryKey,
          (currentBilling) =>
            currentBilling
              ? {
                  ...currentBilling,
                  subscription: {
                    ...currentBilling.subscription,
                    status: data.status,
                    cancelAtPeriodEnd: data.cancelAtPeriodEnd,
                    currentPeriodEnd:
                      data.currentPeriodEnd ??
                      currentBilling.subscription.currentPeriodEnd,
                  },
                }
              : currentBilling,
        );
        toast.success(data.message);
      },
      onError: (error) => {
        if (isApiError(error)) {
          toast.error(`Error: ${error.message}`);
          return;
        }

        toast.error("Something went wrong");
      },
    });
  };

  const filteredAccounts: TAccount[] = Array.isArray(accounts)
    ? accounts.filter(
        (account: TAccount) =>
          account.accountName
            ?.toLowerCase()
            .includes(debouncedQuery.toLowerCase()) ||
          account.accountId
            ?.toLowerCase()
            .includes(debouncedQuery.toLowerCase()),
      )
    : [];

  const handleAccountChange = (id: string) => {
    setSelectedAccountId(id);

    const account = filteredAccounts.find((a) => a.accountId === id);

    if (account) {
      setSelectedIntegratorEmail(account.integratorEmail || "-");
      setSelectedAccountName(account.accountName);
    }
  };

  useEffect(() => {
    if (isLoadingBrands) return;
    const activeBrands = brands?.filter((item) => item?.status === "Active");
    if (brandIdConnection) {
      const exists = activeBrands?.some(
        (item) => item?.brandId === brandIdConnection,
      );

      if (!exists) {
        resetBrandConnection();
      }
    }
    if (user?.organization_type === "Agency" && !brandIdConnection) {
      navigate("/settings/brands");
      return;
    }
  }, [brandIdConnection, isLoadingBrands]);

  return (
    <>
      {user?.organization_type === "Agency" && <CurrentBrand />}
      <header className="flex flex-wrap gap-4 [&>div]:flex-1">
        {/* ==================== SHOPIFY ==================== */}
        <Card className="min-w-[250px]">
          <CardHeader className="justify-center gap-4">
            <ShopifyLogo
              className="mx-auto w-6 h-6"
              fill={theme === "dark" ? "white" : ""}
            />
            <CardTitle>Shopify</CardTitle>
          </CardHeader>
          <CardFooter>
            <CardAction
              className={cn(
                "w-full",
                connectionState.shopify && "cursor-not-allowed",
              )}
              onClick={() => {
                if (connectionState.shopify || shopify.isPending) return;
                shopify.mutate();
              }}
            >
              <Button
                className={cn(
                  "w-full",
                  connectionState.shopify && "opacity-70 bg-muted-foreground",
                )}
                disabled={connectionState.shopify || shopify.isPending}
              >
                {shopify.isPending ? (
                  <LoadingSpinner size={15} />
                ) : connectionState.shopify ? (
                  "Connected"
                ) : (
                  "Connect"
                )}
              </Button>
            </CardAction>
          </CardFooter>
        </Card>

        {/* ==================== GOOGLE ==================== */}
        <Card className="min-w-[250px]">
          <CardHeader className="justify-center gap-4">
            <GoogleAdsLogo
              className="mx-auto w-6 h-6"
              fill={theme === "dark" ? "white" : ""}
            />
            <CardTitle>Google Ads</CardTitle>
          </CardHeader>
          <CardFooter>
            <CardAction
              className={cn(
                "w-full",
                connectionState.google && "cursor-not-allowed",
              )}
              onClick={() => {
                if (connectionState.google || google.isPending) return;
                google.mutate();
              }}
            >
              <Button
                className={cn(
                  "w-full",
                  connectionState.google && "opacity-70 bg-muted-foreground",
                )}
                disabled={connectionState.google || google.isPending}
              >
                {google.isPending ? (
                  <LoadingSpinner size={15} />
                ) : connectionState.google ? (
                  "Connected"
                ) : (
                  "Connect"
                )}
              </Button>
            </CardAction>
          </CardFooter>
        </Card>

        {/* ==================== META ==================== */}
        <Card className="min-w-[250px]">
          <CardHeader className="justify-center gap-4">
            <MetaLogo
              className={cn("mx-auto w-6 h-6")}
              fill={theme === "dark" ? "white" : ""}
            />
            <CardTitle>Meta Ads</CardTitle>
          </CardHeader>
          <CardFooter>
            <CardAction
              className={cn(
                "w-full",
                connectionState.meta && "cursor-not-allowed",
              )}
              onClick={() => {
                if (connectionState.meta || meta.isPending) return;
                meta.mutate();
              }}
            >
              <Button
                className={cn(
                  "w-full",
                  connectionState.meta &&
                    "cursor-not-allowed opacity-70 bg-muted-foreground",
                )}
                disabled={connectionState.meta || meta.isPending}
              >
                {meta.isPending ? (
                  <LoadingSpinner size={15} />
                ) : connectionState.meta ? (
                  "Connected"
                ) : (
                  "Connect"
                )}
              </Button>
            </CardAction>
          </CardFooter>
        </Card>
      </header>

      {/* ==================== SHOPIFY SYNC DETAIL (plan §8.4) ==================== */}
      {connectionState.shopify && <ShopifySyncDetail />}

      {/* ==================== DIALOG ==================== */}
      <Dialog
        open={openDialog}
        onOpenChange={(open) => {
          if (!open) {
            searchParams.delete("platform");
            navigate("/settings/data-sources", { replace: true });
          }
          setOpenDialog(open);
        }}
      >
        <DialogContent className="max-w-xl max-h-[600px] overflow-y-auto pt-0">
          <DialogHeader className="sticky top-0 bg-background pt-6 pb-1">
            <DialogTitle>Select an account</DialogTitle>
            <Input
              type="search"
              placeholder="Search by account name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="mt-2"
            />
          </DialogHeader>
          {isFetchingAccounts && <LoadingSpinner size={10} />}
          {!isFetchingAccounts && (
            <RadioGroup
              value={selectedAccountId}
              onValueChange={handleAccountChange}
              className="flex flex-col gap-3"
            >
              {filteredAccounts.length > 0 &&
                filteredAccounts.map((account: TAccount) => {
                  const id = `account-${account.id}`;

                  return (
                    <Field orientation="horizontal" key={account.id}>
                      <RadioGroupItem value={account.accountId} id={id} />

                      <FieldLabel htmlFor={id} className="font-normal">
                        {account.accountName || account.accountId}
                      </FieldLabel>
                    </Field>
                  );
                })}
            </RadioGroup>
          )}
          <DialogFooter className="sticky bottom-0 w-fit ml-auto">
            <Button
              variant="outline"
              onClick={handleConfirmDialog}
              disabled={!selectedAccountId}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ==================== Disconnect Dialog ==================== */}
      <Dialog
        open={openDisconnectDialog}
        onOpenChange={setOpenDisconnectDialog}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedAccountPlatform === "shopify"
                ? "Cancel subscription?"
                : "Disconnect account?"}
            </DialogTitle>
            <DialogDescription>
              {selectedAccountPlatform === "shopify" ? (
                <>
                  This will schedule your Shopify subscription to end at the end
                  of the current billing period. Your workspace will keep access
                  until{" "}
                  <span className="font-bold text-black dark:text-white">
                    {shopifySubscription?.currentPeriodEnd?.slice(0, 10) ||
                      "the current billing period ends"}
                  </span>
                  .
                </>
              ) : (
                <>
                  This action cannot be undone. This will permanently delete (
                  <span className="font-bold text-black dark:text-white">
                    {selectedAccountName || selectedAccountId}
                  </span>
                  ) and remove its data from our servers.
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenDisconnectDialog(false)}
            >
              {selectedAccountPlatform === "shopify"
                ? "Keep subscription"
                : "Cancel"}
            </Button>
            <Button
              variant="destructive"
              className="min-w-[84px]"
              onClick={() =>
                selectedAccountPlatform === "shopify"
                  ? handleCancelShopifySubscription()
                  : handleDisconnect(selectedAccountId)
              }
              disabled={
                selectedAccountPlatform === "shopify"
                  ? cancelSubscriptionMutation.isPending || !shopifySubscription
                  : isDisconnect
              }
            >
              {selectedAccountPlatform === "shopify" ? (
                cancelSubscriptionMutation.isPending ? (
                  <LoadingSpinner size={10} />
                ) : (
                  "Confirm"
                )
              ) : isDisconnect ? (
                <LoadingSpinner size={10} />
              ) : (
                "Confirm"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ==================== TABLE ==================== */}
      <Table className="mt-10 overflow-x-auto">
        <TableHeader>
          <TableRow>
            <TableHead>Platform</TableHead>
            <TableHead>Integration name</TableHead>
            <TableHead>Integration Email</TableHead>
            <TableHead>Email</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loadingTable && (
            <TableRow>
              <TableCell colSpan={5} className="text-center">
                <LoadingSpinner />
              </TableCell>
            </TableRow>
          )}
          {tableData?.length === 0 && !loadingTable && (
            <TableRow>
              <TableCell colSpan={5} className="text-center">
                No connected accounts
              </TableCell>
            </TableRow>
          )}
          {!loadingTable &&
            tableData?.map((account) => (
              <TableRow key={account?.adAccountId}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    {ICONS[account.platform as keyof typeof ICONS]}
                    <span>{account.platform}</span>
                  </div>
                </TableCell>
                <TableCell>
                  {account?.name?.trim()
                    ? `${account.name} (${account?.adAccountId?.replace(/^act_/, "")})`
                    : account?.adAccountId?.replace(/^act_/, "")}
                </TableCell>
                <TableCell>{account?.integratorEmail || "-"}</TableCell>
                <TableCell>{account.email}</TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="destructive"
                    color="secondary"
                    size="sm"
                    disabled={
                      account.platform === "shopify"
                        ? isLoadingShopifyBilling ||
                          isShopifyCancellationScheduled ||
                          !shopifySubscription
                        : false
                    }
                    onClick={() => {
                      setSelectedAccountId(account.adAccountId);
                      setSelectedAccountName(account.name);
                      setSelectedAccountPlatform(account.platform);
                      setOpenDisconnectDialog(true);
                    }}
                  >
                    {account.platform === "shopify"
                      ? isLoadingShopifyBilling
                        ? "Loading..."
                        : isShopifyCancellationScheduled
                          ? "Cancellation scheduled"
                          : shopifySubscription
                            ? "Cancel Subscription"
                            : "Cancel Subscription"
                      : "Disconnect"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>

      {/* ==================== BRAND PROFILE ==================== */}
      {enableBrandProfile && <BrandProfile />}
    </>
  );
};

export default Connections;
