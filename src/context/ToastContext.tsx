import React, { createContext, useContext } from "react";
import toast, { Toaster, type ToastOptions } from "react-hot-toast";
import { CheckCircle, XCircle, AlertCircle, Info, X } from "lucide-react";

interface ToastContextType {
  success: (message: string, options?: ToastOptions) => void;
  error: (message: string, options?: ToastOptions) => void;
  warning: (message: string, options?: ToastOptions) => void;
  info: (message: string, options?: ToastOptions) => void;
  loading: (message: string, options?: ToastOptions) => string;
  dismiss: (toastId?: string) => void;
  promise: <T>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: any) => string);
    },
    options?: ToastOptions,
  ) => Promise<T>;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

interface ToastProviderProps {
  children: React.ReactNode;
}

const ToastItem = ({ message, icon: Icon, color, onDismiss }: { message: string; icon: any; color: string; onDismiss: () => void }) => (
  <div className={`flex items-center gap-3 bg-card border border-border rounded-lg p-4 shadow-lg max-w-md`}>
    <Icon className={`h-5 w-5 ${color} flex-shrink-0`} />
    <span className="text-sm font-medium text-foreground flex-1">{message}</span>
    <button onClick={onDismiss} className="text-muted-foreground hover:text-foreground transition-colors">
      <X className="h-4 w-4" />
    </button>
  </div>
);

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const show = (message: string, icon: any, color: string, duration: number, options?: ToastOptions) => {
    return toast.custom(
      (t) => <ToastItem message={message} icon={icon} color={color} onDismiss={() => toast.dismiss(t.id)} />,
      { duration, position: "top-right", ...options },
    );
  };

  const value: ToastContextType = {
    success: (msg, opts) => show(msg, CheckCircle, "text-green-600 dark:text-green-400", 4000, opts),
    error: (msg, opts) => show(msg, XCircle, "text-red-600 dark:text-red-400", 6000, opts),
    warning: (msg, opts) => show(msg, AlertCircle, "text-yellow-600 dark:text-yellow-400", 5000, opts),
    info: (msg, opts) => show(msg, Info, "text-blue-600 dark:text-blue-400", 4000, opts),
    loading: (msg, opts) => {
      return toast.custom(
        () => (
          <div className="flex items-center gap-3 bg-card border border-border rounded-lg p-4 shadow-lg max-w-md">
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent" />
            <span className="text-sm font-medium text-foreground">{msg}</span>
          </div>
        ),
        { duration: Infinity, position: "top-right", ...opts },
      );
    },
    dismiss: toast.dismiss,
    promise: (promise, messages, options) => toast.promise(promise, messages, { position: "top-right", ...options }),
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toaster
        position="top-right"
        gutter={8}
        containerClassName="z-50"
        toastOptions={{ duration: 4000, className: "bg-transparent shadow-none border-none p-0" }}
      />
    </ToastContext.Provider>
  );
};
