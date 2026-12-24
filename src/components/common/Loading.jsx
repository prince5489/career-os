import { Loader2 } from "lucide-react";

export const Loading = ({
  message = "Loading...",
  size = "md",
  className = ""
}) => {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-10 w-10",
    lg: "h-14 w-14"
  };

  return (
    <div
      className={`flex min-h-[300px] flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <Loader2
        className={`animate-spin text-blue-600 dark:text-blue-400 ${
          sizeClasses[size] || sizeClasses.md
        }`}
      />
      {message && (
        <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-400">
          {message}
        </p>
      )}
    </div>
  );
};

export const Skeleton = ({ className = "" }) => {
  return (
    <div
      className={`animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800 ${className}`}
    />
  );
};

export default Loading;
