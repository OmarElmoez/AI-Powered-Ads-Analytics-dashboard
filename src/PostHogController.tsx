import { PostHogProvider } from 'posthog-js/react';
import { useFlags } from 'launchdarkly-react-client-sdk';
import type { ReactNode } from "react";

const PostHogController = ({ children }: { children: ReactNode }) => {
  const { enablePostHog } = useFlags();

  const options = {
    api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
    disable_session_recording: !enablePostHog,
  };

  return (
    <PostHogProvider
      apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_KEY}
      options={options}
    >
      {children}
    </PostHogProvider>
  );
}

export default PostHogController;