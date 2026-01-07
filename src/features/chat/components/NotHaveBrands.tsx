import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const NotHaveBrands = () => {
  const navigate = useNavigate();

  const handleCreateBrand = () => {
    navigate("/settings/brands");
  };

  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-4 py-8">
      <div className="bg-gray-100 dark:bg-gray-800 w-24 h-24 flex items-center justify-center rounded-full mb-4">
        <span className="text-3xl">🛠️</span>
      </div>

      <h2 className="text-xl font-semibold">You don’t have any brands yet</h2>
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
