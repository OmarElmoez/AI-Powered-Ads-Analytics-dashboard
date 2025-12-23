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
            element: <Billing />
          },
          {
            path: "collaborations",
            element: <Collaboration />
          },
          {
            path: 'connections',
            element: <Connections />
          }
        ]

      }
    ]
  },


  {
    path: "/auth",
    element: (<AuthLayout />),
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
    ]
  }

])

const Routes = () => {
  return (
    <RouterProvider router={routes} />
  )
}

export default Routes;