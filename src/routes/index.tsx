import { createBrowserRouter, RouterProvider } from "react-router-dom";
import DashboardLayout from "@/layouts/Dashboard.tsx";
import ChatPage from "@/features/chat/pages/Chat.tsx";
import Header from "@/components/Header.tsx";
import BrandsDropdown from "@/features/chat/components/BrandsDropdown.tsx";

const routes = createBrowserRouter([
  {
    path: "/",
    element: (<DashboardLayout>
      <Header>
        <BrandsDropdown/>
      </Header>
    </DashboardLayout>),
    children: [
      {
        index: true,
        element: <ChatPage/>
      }
    ]
  }
])

const Routes = () => {
  return (
    <RouterProvider router={routes}/>
  )
}

export default Routes;