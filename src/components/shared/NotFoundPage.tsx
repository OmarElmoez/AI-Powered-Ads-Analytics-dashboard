import { Link } from "react-router-dom";

const NotFoundPage = () => {
    return (
        <div className="h-screen flex flex-col items-center justify-center text-center">
            <h1 className="text-6xl font-bold">404</h1>
            <p className="text-muted-foreground mt-2">
                Page Not Found
            </p>

            <Link
                to="/"
                className="mt-4 px-4 py-2 rounded bg-black text-white"
            >
                Go Home
            </Link>
        </div>
    );
};

export default NotFoundPage;
