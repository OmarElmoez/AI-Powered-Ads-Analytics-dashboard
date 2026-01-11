
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "../store";
import { useNavigate } from "react-router-dom";


const TopBarUser = () => {
    const { user, clearTokens } = useAuthStore();
    const navigate = useNavigate();
    const handleLogout = () => {
        clearTokens();
        navigate('/auth/sign-in', { replace: true });

    }
    return (
        <div className="w-full flex items-center justify-between">
            <div className="flex flex-col leading-tight">
                <div>
                    <span className="text-sm font-semibold ">{user?.firstName}</span>
                    <span className="text-sm font-semibold "> {user?.lastName}</span>
                </div>
                <span className="text-xs text-muted-foreground">{user?.email}</span>
            </div>

            <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
            >
                <LogOut  />
                Logout
            </Button>
        </div>
    );
};

export default TopBarUser;
