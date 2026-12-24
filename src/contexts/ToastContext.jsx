import { createContext, useContext, useState, useCallback, useMemo } from "react";
import Toast from "../components/common/Toast";

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = "info", duration = 3500) => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const newToast = { id, message, type, duration };

      setToasts((prev) => [...prev, newToast]);

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
      return id;
    },
    [removeToast]
  );

  const toastSuccess = useCallback((msg, duration) => addToast(msg, "success", duration), [addToast]);
  const toastError = useCallback((msg, duration) => addToast(msg, "error", duration), [addToast]);
  const toastInfo = useCallback((msg, duration) => addToast(msg, "info", duration), [addToast]);
  const toastWarning = useCallback((msg, duration) => addToast(msg, "warning", duration), [addToast]);

  const value = useMemo(
    () => ({
      addToast,
      removeToast,
      toastSuccess,
      toastError,
      toastInfo,
      toastWarning
    }),
    [addToast, removeToast, toastSuccess, toastError, toastInfo, toastWarning]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toast toasts={toasts} onClose={removeToast} />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};
