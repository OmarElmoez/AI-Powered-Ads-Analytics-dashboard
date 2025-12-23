import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SuccessPayment = () => {
    const navigate = useNavigate();

    const navigateToDashboard = () => {
        navigate("/")
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="max-w-md w-full bg-card border rounded-2xl shadow-sm p-8 text-center">

                <div className="flex justify-center mb-4">
                    <CheckCircle className="w-16 h-16 text-green-500" />
                </div>

                <h1 className="text-2xl font-semibold mb-2">
                    Payment Successful 🎉
                </h1>

                <p className="text-muted-foreground mb-6">
                    Your payment has been completed successfully.
                    You now have access to your subscription.
                </p>

                <Button
                    onClick={navigateToDashboard}
                    className="w-full rounded-xl bg-primary text-primary-foreground py-3 font-medium hover:opacity-90 transition"
                >
                    Go To Dashboard
                </Button>
            </div>
        </div>
    );
};

export default SuccessPayment;
