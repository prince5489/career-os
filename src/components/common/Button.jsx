import { Loader2 } from "lucide-react";

const variants = {
  primary:
    "bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium shadow-xs border border-transparent transition-colors",
  secondary:
    "bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-700 border border-gray-300 shadow-xs font-medium transition-colors",
  outline:
    "border border-blue-600 hover:bg-blue-50 text-blue-600 active:bg-blue-100 font-medium transition-colors",
  danger:
    "bg-red-600 hover:bg-red-700 text-white shadow-xs font-medium transition-colors",
  success:
    "bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs font-medium transition-colors",
  ghost:
    "text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors",
  lightBlue:
    "bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-medium transition-colors",
  amberGhost:
    "bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-medium transition-colors"
};

const sizes = {
  sm: "px-3 py-1.5 text-xs rounded-lg gap-1.5",
  md: "px-4 py-2 text-sm rounded-lg gap-2",
  lg: "px-5 py-2.5 text-sm sm:text-base rounded-lg gap-2.5 font-medium"
};

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  loading = false,
  disabled = false,
  icon: Icon,
  iconPosition = "left",
  type = "button",
  onClick,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`inline-flex items-center justify-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 select-none tracking-normal ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : (
        Icon && iconPosition === "left" && <Icon className="w-4 h-4 shrink-0" />
      )}
      <span>{children}</span>
      {!loading && Icon && iconPosition === "right" && (
        <Icon className="w-4 h-4 shrink-0" />
      )}
    </button>
  );
};

export default Button;
