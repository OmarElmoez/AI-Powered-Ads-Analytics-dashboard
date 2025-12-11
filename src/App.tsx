import DashboardLayout from "@/layouts/Dashboard.tsx";
import { ThemeProvider } from "@/providers/Theme.tsx";

const App = () => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <DashboardLayout/>
    </ThemeProvider>
  );
};

export default App;
