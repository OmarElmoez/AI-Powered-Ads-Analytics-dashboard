import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProtectedRoutedDashboard from "./ProtectedRoutedDashboard";
import ProtectedRoutedByRole from "./ProtectedRoutedByRole";

const ChatPage = lazy(() => import("@/features/chat/pages/Chat.tsx"));
const Share = lazy(() => import("@/features/chat/pages/Share"));
const NotFoundPage = lazy(() => import("@/components/shared/NotFoundPage"));
const ErrorPage = lazy(() => import("@/components/shared/ErrorPage"));
const AuthLayout = lazy(() => import("@/layouts/Auth.tsx"));
const SignUp = lazy(() => import("@/features/auth/pages/SignUp.tsx"));
const OrganizationType = lazy(() => import("@/features/auth/pages/OrganizationType.tsx"));
const SetupBrand = lazy(() => import("@/features/auth/pages/SetupBrand.tsx"));
const SetupAgency = lazy(() => import("@/features/auth/pages/SetupAgency.tsx"));
const Plans = lazy(() => import("@/features/billing/pages/Plans"));
const EmptyLayout = lazy(() => import("@/layouts/Empty.tsx"));
const DashboardLayout = lazy(() => import("@/layouts/Dashboard"));
const Billing = lazy(() => import("@/features/billing/pages/Billing"));
const Collaboration = lazy(() => import("@/features/collaboration/pages/Collaboration"));
const Connections = lazy(() => import("@/features/connections/pages/Connections.tsx"));
const SignIn = lazy(() => import("@/features/auth/pages/SignIn.tsx"));
const SuccessPayment = lazy(() => import("@/features/billing/pages/SuccessPayment"));
const Invitations = lazy(() => import("@/features/collaboration/pages/Invitations"));
const Redirect = lazy(() => import("@/features/auth/pages/Redirect.tsx"));
const PrivacyPolicy = lazy(() => import("@/features/auth/pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("@/features/auth/pages/TermsOfServices"));
const ResetPassword = lazy(() => import("@/features/auth/pages/ResetPassword.tsx"));

const routes = createBrowserRouter([

  {
    path: "/",
    element: (<ProtectedRoutedDashboard>
      <DashboardLayout />
    </ProtectedRoutedDashboard>),
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <ChatPage />
      },
      {
        path: "settings",
        children: [
          {
            path: "billing",
            element:
              <ProtectedRoutedByRole>
                <Billing />
              </ProtectedRoutedByRole>

          },
          {
            path: "collaborations",
            element:
              <Collaboration />
          },
          {
            path: 'connections',
            element:
              <Connections />

          }
        ]

      }
    ]
  },

  {
    path: "/auth",
    element: (<AuthLayout />),
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <SignUp />
      },
      {
        path: "sign-in",
        element: <SignIn />
      },
      {
        path: 'organization-type',
        element: <OrganizationType />
      },
      {
        path: 'setup-brand',
        element: <SetupBrand />
      },
      {
        path: 'setup-agency',
        element: <SetupAgency />
      },
      {
        path: "reset-password",
        element: <ResetPassword />
      }
    ]
  },

  {
    path: "/",
    element: <EmptyLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "plans",
        element: <Plans />
      },
      {
        path: "success-payment",
        element: <SuccessPayment />
      },
      {
        path: "invitations/accept/:token",
        element: <Invitations />
      },
      {
        path: "redirect",
        element: <Redirect />
      },
      {
        path: 'privacy-policy',
        element: <PrivacyPolicy />
      },
      {
        path: 'terms-of-services',
        element: <TermsOfService />
      },
      {
        path: 'share/:chatIdShare',
        element: <Share />
      }
    ]
  }
  ,
  {
    path: "*",
    element: <NotFoundPage />,
  },
])

const Routes = () => {
  return (
    <RouterProvider router={routes} />
  )
}

export default Routes;