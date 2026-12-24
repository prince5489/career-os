export const ProgressBar = ({
  value = 0,
  max = 100,
  label,
  showValue = true,
  valueSuffix = "%",
  size = "md",
  color = "blue",
  className = ""
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const sizeClasses = {
    sm: "h-1.5",
    md: "h-2",
    lg: "h-3"
  };

  const colorClasses = {
    blue: "bg-blue-600",
    emerald: "bg-emerald-600",
    green: "bg-emerald-600",
    amber: "bg-amber-500",
    orange: "bg-orange-500",
    red: "bg-red-500",
    purple: "bg-purple-600"
  };

  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          {label && (
            <span className="font-medium text-gray-700">{label}</span>
          )}
          {showValue && (
            <span className="font-semibold text-gray-900">
              {value}
              {valueSuffix}
            </span>
          )}
        </div>
      )}

      <div
        className={`w-full overflow-hidden rounded-full bg-gray-100 ${
          sizeClasses[size] || sizeClasses.md
        }`}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            colorClasses[color] || colorClasses.blue
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
