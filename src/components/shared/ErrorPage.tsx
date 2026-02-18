import { useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError() as any;

  console.error("Route error:", error);

  return (
    <div className="h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-3xl font-bold">😵 Oops!</h1>

      <p className="text-muted-foreground mt-2">
        Something went wrong. Please try refreshing the page.
      </p>

      {error?.message && (
        <pre className="mt-4 max-w-xl text-left text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded overflow-auto">
          {error.message}
        </pre>
      )}

      <button
        onClick={() => window.location.reload()}
        className="mt-4 px-4 py-2 rounded bg-black text-white"
      >
        Reload Page
      </button>
    </div>
  );
};

export default ErrorPage;
