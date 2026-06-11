import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { ShopifySyncBanner } from "@/components/shared/ShopifySyncBanner";
import { Button } from "@/components/ui/button.tsx";
import { useAuthStore } from "@/features/auth/store";
import MonthlyBudgetDialog from "@/features/brands/components/MonthlyBudgetDialog";
import PendingSeatApprovalDialog from "@/features/billing/components/PendingSeatApprovalDialog";
import { useGetBrands } from "@/features/brands/hooks";
import { getBrandProfile } from "@/features/brands/services";
import { useBrandStore } from "@/features/brands/store";
import ChatInput from "@/features/chat/components/ChatInput.tsx";
import { brandsKeys } from "@/lib/query-keys";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import MetricsChart from "../components/Metrics/MetricsChart";
import NotHaveBrands from "../components/NotHaveBrands";
import ResponseChat from "../components/response-chat/ResponseChat";
import WelcomMessages from "../components/WelcomMessages";
import { useChat } from "../hooks/useChat";
import { useChatStore } from "../store/chat";
import { useFlags } from "launchdarkly-react-client-sdk";
import { useGetPlatformsConnection } from "@/features/connections/hooks";

const ChatPage = () => {
  const [question, setQuestion] = useState("");
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");
  const { sendMessage, retryMessage, status, controllerRef } = useChat();
  const [openMoreSuggestions, setOpenMoreSuggestions] = useState(false);
  const setCurrentConversation = useChatStore((s) => s.setCurrentConversation);
  const metricDataOpen = useChatStore((s) => s.metricDataOpen);
  const { brands, isLoadingBrands } = useGetBrands();
  const user = useAuthStore((s) => s.user);
  const selectBrand = useBrandStore((s) => s.selectBrand);
  const profileBrandId =
    user?.organization_type === "Brand" ? user?.brandId : selectBrand?.id;
  const { enableBrandProfile } = useFlags();
  const { dataPlatformConnections, isLoadingPlatformConnections } = useGetPlatformsConnection()
  useEffect(() => {
    if (!chatId) {
      setCurrentConversation({
        label: "",
        isSummarization: false,
        messages: [],
      });
    }
  }, [chatId]);

  const { data: brandProfile } = useQuery({
    queryKey: brandsKeys.brandProfile(profileBrandId),
    queryFn: () => getBrandProfile(profileBrandId),
    enabled: enableBrandProfile && !!profileBrandId
  })

  if (isLoadingBrands || isLoadingPlatformConnections) return <LoadingSpinner />;
  if (
    user?.organization_type === "Agency" &&
    (!brands ||
      brands?.filter((item) => item?.status === "Active").length === 0)
  )
    return <NotHaveBrands />;
  return (
    <div className={cn("flex flex-col justify-between h-full ")}>
      <div className="flex flex-col gap-2">
        {metricDataOpen && <MetricsChart />}
        {chatId && <ResponseChat retryMessage={retryMessage} />}
      </div>

      <div className="max-w-full">
        {!chatId && <WelcomMessages />}
        <div className="relative">
          {enableBrandProfile && (brandProfile && (!brandProfile.metaBudget && !brandProfile.googleBudget)) &&
            <article className={cn(
              "absolute top-0 inset-0 flex flex-col items-center justify-center gap-1 bg-background/60 backdrop-blur-sm",
              chatId ? "z-0" : "z-20")}>
              <p className="text-sm font-medium text-foreground">
                Empty Brand Profile
              </p>

              <p className="text-xs text-muted-foreground">
                Please set your brand profile to use chat.
              </p>

              <Link to="/settings/data-sources" className="mt-4">
                <Button>
                  Set Profile
                </Button>
              </Link>
            </article>
          }

          {dataPlatformConnections?.length === 0 &&
            <article className={cn(
              "absolute top-0 inset-0 flex flex-col items-center justify-center gap-1 bg-background/60 backdrop-blur-sm",
              chatId ? "z-0" : "z-20")}>
              <p className="text-sm font-medium text-foreground">
                You’re not connected
              </p>

              <p className="text-xs text-muted-foreground">
                Please connect your account to use chat.
              </p>

              <Link to="/settings/data-sources" className="mt-4">
                <Button>
                  Connect Account
                </Button>
              </Link>
            </article>
          }
          {/* {!chatId && <Suggestions sendMessage={sendMessage} />} */}
          <ShopifySyncBanner />
          <ChatInput
            question={question}
            setQuestion={setQuestion}
            sendMessage={sendMessage}
            status={status}
            controllerRef={controllerRef}
            openMoreSuggestions={openMoreSuggestions}
            setOpenMoreSuggestions={setOpenMoreSuggestions}
          />
        </div>
      </div>
      {brandProfile && (
        <MonthlyBudgetDialog
          brandId={profileBrandId}
          brandProfile={brandProfile}
        />
      )}
      {/* Suppressed while the month-end budget dialog is up so the two
          blocking dialogs never stack; it shows on the next render pass. */}
      <PendingSeatApprovalDialog
        suppressed={brandProfile?.requiresMonthlyUpdate === true}
      />
    </div>
  );
};

export default ChatPage;
