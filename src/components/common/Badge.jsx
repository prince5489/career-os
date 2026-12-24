const variants = {
  blue: "bg-blue-50 text-blue-700 border-blue-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  orange: "bg-orange-50 text-orange-800 border-orange-200",
  green: "bg-emerald-50 text-emerald-700 border-emerald-200",
  purple: "bg-purple-50 text-purple-700 border-purple-200",
  red: "bg-red-50 text-red-700 border-red-200",
  slate: "bg-gray-100 text-gray-700 border-gray-200"
};

export const Badge = ({
  children,
  variant = "blue",
  size = "sm",
  dot = false,
  className = ""
}) => {
  const sizeClasses = {
    xs: "px-2 py-0.5 text-[10px]",
    sm: "px-2.5 py-0.5 text-xs",
    md: "px-3 py-1 text-xs font-medium"
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${
        variants[variant] || variants.blue
      } ${sizeClasses[size] || sizeClasses.sm} ${className}`}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            variant === "green"
              ? "bg-emerald-500"
              : variant === "red"
              ? "bg-red-500"
              : variant === "orange"
              ? "bg-orange-500"
              : variant === "amber"
              ? "bg-amber-500"
              : "bg-blue-600"
          }`}
        />
      )}
      {children}
    </span>
  );
};

export default Badge;
