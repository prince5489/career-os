import { TrendingUp, TrendingDown } from "lucide-react";

export const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendLabel,
  trendPositive = true,
  iconBg = "bg-blue-50 text-blue-600 border border-blue-100",
  onClick,
  className = ""
}) => {
  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-xs transition-all duration-150 hover:border-gray-300 ${
        onClick ? "cursor-pointer hover:shadow-sm" : ""
      } ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-gray-500">
          {title}
        </span>

        {Icon && (
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition-transform ${iconBg}`}
          >
            <Icon className="h-4.5 w-4.5" />
          </div>
        )}
      </div>

      <div className="mt-2.5 flex items-baseline gap-2">
        <span className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          {value}
        </span>
        {subtitle && (
          <span className="text-xs text-gray-500 font-normal">
            {subtitle}
          </span>
        )}
      </div>

      {trend && (
        <div className="mt-2.5 flex items-center gap-1.5 text-xs">
          <span
            className={`flex items-center font-medium ${
              trendPositive
                ? "text-emerald-600"
                : "text-red-600"
            }`}
          >
            {trendPositive ? (
              <TrendingUp className="mr-1 h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="mr-1 h-3.5 w-3.5" />
            )}
            {trend}
          </span>
          {trendLabel && (
            <span className="text-gray-500">
              {trendLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default StatCard;
