import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const NotHaveBrands = () => {
  const navigate = useNavigate();

  const handleCreateBrand = () => {
    navigate("/settings/brands");
  };

  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-4 py-8">

      <h2 className="text-xl font-semibold">Almost there! Create and invite your first brand client.</h2>
      <p className="text-muted-foreground mt-2">
        Start by creating your first brand to get things moving.
      </p>

      <Button
        onClick={handleCreateBrand}
        className="mt-4 rounded-sm px-6"
      >
        Create Brand
      </Button>
    </div>
  );
};

export default NotHaveBrands;
