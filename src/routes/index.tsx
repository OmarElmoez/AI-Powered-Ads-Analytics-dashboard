import { createBrowserRouter, RouterProvider } from "react-router-dom";
import DashboardLayout from "@/layouts/Dashboard.tsx";
import NewChat from "@/features/chat/pages/NewChat.tsx";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <NewChat />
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