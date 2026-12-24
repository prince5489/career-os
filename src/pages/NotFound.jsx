import { Link } from "react-router-dom";
import { Bot, Home } from "lucide-react";
import Button from "../components/common/Button";

export const NotFound = () => {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center p-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-200 mb-4">
        <Bot className="h-7 w-7" />
      </div>

      <h1 className="text-4xl font-extrabold tracking-tight text-[#1E3A8A] sm:text-5xl">
        404
      </h1>

      <p className="mt-2 text-base font-semibold text-gray-900">
        Page Not Found
      </p>

      <p className="mt-1 max-w-sm text-xs text-gray-500">
        The page you are looking for has been moved or does not exist.
      </p>

      <div className="mt-6 flex gap-3">
        <Link to="/">
          <Button variant="secondary" size="md">
            Landing Page
          </Button>
        </Link>
        <Link to="/dashboard">
          <Button variant="primary" size="md" icon={Home}>
            Back to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
