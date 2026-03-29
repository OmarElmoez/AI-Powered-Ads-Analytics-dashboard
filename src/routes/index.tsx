import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProtectedRoutedAuthRequired from "./ProtectedRoutedAuthRequired";
import ProtectedRoutedByRole from "./ProtectedRoutedByRole";
import ProtectedRoutedNotAuthRequired from "./ProtectedRoutedNotAuthRequired";
import InviteMemberToBrand from "@/features/brands/pages/InviteMemberToBrand";

const ChatPage = lazy(() => import("@/features/chat/pages/Chat.tsx"));
const Share = lazy(() => import("@/features/chat/pages/Share"));
const NotFoundPage = lazy(() => import("@/components/shared/NotFoundPage"));
const ErrorPage = lazy(() => import("@/components/shared/ErrorPage"));
const AuthLayout = lazy(() => import("@/layouts/Auth.tsx"));
const SignUp = lazy(() => import("@/features/auth/pages/SignUp.tsx"));
const OrganizationType = lazy(() => import("@/features/auth/pages/OrganizationType.tsx"));
const SetupWorkSpace = lazy(() => import("@/features/auth/pages/SetupWorkSpace"));
const Plans = lazy(() => import("@/features/billing/pages/Plans"));
const ShopifyConnection = lazy(() => import("@/features/billing/pages/ShopifyConnection"));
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
const Brands = lazy(() => import("@/features/brands/pages/Brands.tsx"));
const CreateBrand = lazy(() => import("@/features/brands/pages/CreateBrand.tsx"));
const AgencyTeam = lazy(() => import("@/features/agency-team/pages/AgencyTeam.tsx"));
const InvitationAgencyTeam = lazy(() => import("@/features/agency-team/pages/InvitationAgencyTeam.tsx"));

const routes = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoutedAuthRequired>
        <DashboardLayout />
      </ProtectedRoutedAuthRequired>
    ),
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
              <ProtectedRoutedByRole organizationType={["Brand"]} roles={["Owner"]}>
                <Billing />
              </ProtectedRoutedByRole >

          },
          {
            path: "collaborations",
            element:
              <ProtectedRoutedByRole organizationType={["Brand"]} roles={["Owner", "Member"]}>
                <Collaboration />
              </ProtectedRoutedByRole>

          },
          {
            path: 'data-sources',
            element:
              <Connections />
          },
          {
            path: 'brands',
            element:
              <ProtectedRoutedByRole organizationType={["Agency"]} roles={["Owner", "Member"]}>
                <Brands />
              </ProtectedRoutedByRole>

          },
          {
            path: 'brands/create',
            element:
              <ProtectedRoutedByRole organizationType={["Agency"]} roles={["Owner"]}>
                <CreateBrand />
              </ProtectedRoutedByRole>
          },
          {
            path: 'brands/invite/:brandId',
            element:
              <ProtectedRoutedByRole organizationType={["Agency"]} roles={["Owner"]}>
                <InviteMemberToBrand />
              </ProtectedRoutedByRole>
          },
          {
            path: 'agency-team',
            element:
              <ProtectedRoutedByRole organizationType={["Agency"]} roles={["Owner", "Member"]}>
                <AgencyTeam />
              </ProtectedRoutedByRole>

          }
        ]

      }
    ]
  },

  {
    path: "/auth",
    element: (
      <ProtectedRoutedAuthRequired setup={true}>
        <AuthLayout />
      </ProtectedRoutedAuthRequired>
    ),
    errorElement: <ErrorPage />,
    children: [
      {
        path: 'organization-type',
        element: <OrganizationType />
      },
      {
        path: 'setup-workspace/:workspace',
        element: <SetupWorkSpace />
      }
    ]
  },



  {
    path: "/auth",
    element: (
      <ProtectedRoutedNotAuthRequired>
        <AuthLayout />
      </ProtectedRoutedNotAuthRequired>
    ),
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
        path: "plans/shopify",
        element: <ShopifyConnection />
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
        path: "agency/team/accept/:token",
        element: <InvitationAgencyTeam />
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
        path: 'terms-of-service',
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
