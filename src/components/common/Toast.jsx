import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from "lucide-react";

const toastIcons = {
  success: <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0" />,
  error: <AlertCircle className="w-4.5 h-4.5 text-red-600 shrink-0" />,
  warning: <AlertTriangle className="w-4.5 h-4.5 text-amber-600 shrink-0" />,
  info: <Info className="w-4.5 h-4.5 text-blue-600 shrink-0" />
};

const toastBorders = {
  success: "border-emerald-200 bg-white text-gray-900 shadow-md",
  error: "border-red-200 bg-white text-gray-900 shadow-md",
  warning: "border-amber-200 bg-white text-gray-900 shadow-md",
  info: "border-blue-200 bg-white text-gray-900 shadow-md"
};

export const Toast = ({ toasts = [], onClose }) => {
  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-center justify-between gap-3 rounded-lg border p-3.5 shadow-md transition-all duration-200 ${
            toastBorders[t.type] || toastBorders.info
          }`}
        >
          <div className="flex items-center gap-2.5">
            {toastIcons[t.type] || toastIcons.info}
            <p className="text-xs font-medium text-gray-800 leading-normal">{t.message}</p>
          </div>

          <button
            type="button"
            onClick={() => onClose(t.id)}
            className="rounded-md p-1 text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Toast;
