export const ScoreCard = ({
  score = 0,
  maxScore = 100,
  title = "Overall Score",
  subtitle,
  size = 120,
  strokeWidth = 9,
  className = ""
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min(100, Math.max(0, (score / maxScore) * 100));
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getColor = (val) => {
    if (val >= 80) return { stroke: "#2563eb", text: "text-blue-600" };
    if (val >= 60) return { stroke: "#3b82f6", text: "text-blue-500" };
    if (val >= 40) return { stroke: "#f59e0b", text: "text-amber-600" };
    return { stroke: "#ef4444", text: "text-red-600" };
  };

  const { stroke, text } = getColor(percentage);

  return (
    <div
      className={`flex flex-col items-center justify-center p-3 text-center ${className}`}
    >
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-700 ease-out"
          />
        </svg>

        <div className="absolute flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold sm:text-3xl tracking-tight ${text}`}>
            {score}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500">
            / {maxScore}
          </span>
        </div>
      </div>

      {title && (
        <h4 className="mt-2.5 text-sm font-semibold text-gray-900 tracking-normal">
          {title}
        </h4>
      )}

      {subtitle && (
        <p className="mt-0.5 text-xs text-gray-500">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default ScoreCard;
