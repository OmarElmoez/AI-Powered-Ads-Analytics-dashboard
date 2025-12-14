import { createBrowserRouter, RouterProvider } from "react-router-dom";
import DashboardLayout from "@/layouts/Dashboard.tsx";
import ChatPage from "@/features/chat/pages/Chat.tsx";

const routes = createBrowserRouter([
  {
    path: "/",
    element: (<DashboardLayout />),
    children: [
      {
        index: true,
        element: <ChatPage />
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