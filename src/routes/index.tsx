import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ChatPage from "@/features/chat/pages/Chat.tsx";
import AuthLayout from "@/layouts/Auth.tsx";
import SignUp from "@/features/auth/pages/SignUp.tsx";
import OrganizationType from "@/features/auth/pages/OrganizationType.tsx";
import SetupBrand from "@/features/auth/pages/SetupBrand.tsx";
import Plans from "@/features/billing/pages/Plans";
import EmptyLayout from "@/layouts/Empty.tsx";
import DashboardLayout from "@/layouts/Dashboard";
import Billing from "@/features/billing/pages/Billing";
import Collaboration from "@/features/collaboration/pages/Collaboration";
import Connections from "@/features/connections/pages/Connections.tsx";
import SignIn from "@/features/auth/pages/SignIn.tsx";
import SuccessPayment from "@/features/billing/pages/SuccessPayment";
import ProtectedRoutedDashboard from "./ProtectedRoutedDashboard";
import Invitations from "@/features/collaboration/pages/Invitations";
import ProtectedRoutedByRole from "./ProtectedRoutedByRole";
import Redirect from "@/features/auth/pages/Redirect.tsx";
import PrivacyPolicy from "@/features/auth/pages/PrivacyPolicy";
import TermsOfService from "@/features/auth/pages/TermsOfServices";
import ResetPassword from "@/features/auth/pages/ResetPassword.tsx";


const routes = createBrowserRouter([

  {
    path: "/",
    element: (<ProtectedRoutedDashboard>
      <DashboardLayout />
    </ProtectedRoutedDashboard>),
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
    element: (<ProtectedRoutedDashboard><AuthLayout /></ProtectedRoutedDashboard>),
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
      }
    ]
  },

  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "reset-password",
        element: <ResetPassword />
      }
    ]
  },


  {
    path: "/",
    element: <EmptyLayout />,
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
      }
    ]
  }

])

const Routes = () => {
  return (
    <RouterProvider router={routes} />
  )
}

export default Routes;