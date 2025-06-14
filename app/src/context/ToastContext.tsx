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

// Custom toast components
const SuccessToast = ({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss: () => void;
}) => (
  <div
    className="flex items-center gap-3 bg-white dark:bg-slate-800 border border-green-200 dark:border-green-800 rounded-lg p-4 shadow-lg max-w-md"
    data-oid="3c_rrhw"
  >
    <CheckCircle
      className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0"
      data-oid="tx7ob-q"
    />
    <span
      className="text-sm font-medium text-slate-900 dark:text-white flex-1"
      data-oid="5:_-_0_"
    >
      {message}
    </span>
    <button
      onClick={onDismiss}
      className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
      data-oid="52eiqyh"
    >
      <X className="h-4 w-4" data-oid="pga8hsn" />
    </button>
  </div>
);

const ErrorToast = ({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss: () => void;
}) => (
  <div
    className="flex items-center gap-3 bg-white dark:bg-slate-800 border border-red-200 dark:border-red-800 rounded-lg p-4 shadow-lg max-w-md"
    data-oid="gy5u0wz"
  >
    <XCircle
      className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0"
      data-oid="9g517d7"
    />
    <span
      className="text-sm font-medium text-slate-900 dark:text-white flex-1"
      data-oid="swyeun9"
    >
      {message}
    </span>
    <button
      onClick={onDismiss}
      className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
      data-oid="zrg0295"
    >
      <X className="h-4 w-4" data-oid="40hnz86" />
    </button>
  </div>
);

const WarningToast = ({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss: () => void;
}) => (
  <div
    className="flex items-center gap-3 bg-white dark:bg-slate-800 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 shadow-lg max-w-md"
    data-oid="fvkmvjx"
  >
    <AlertCircle
      className="h-5 w-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0"
      data-oid="_3q5mh:"
    />
    <span
      className="text-sm font-medium text-slate-900 dark:text-white flex-1"
      data-oid="x5:7a8m"
    >
      {message}
    </span>
    <button
      onClick={onDismiss}
      className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
      data-oid="qumd5y3"
    >
      <X className="h-4 w-4" data-oid="kpk30ck" />
    </button>
  </div>
);

const InfoToast = ({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss: () => void;
}) => (
  <div
    className="flex items-center gap-3 bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800 rounded-lg p-4 shadow-lg max-w-md"
    data-oid="s42d_9l"
  >
    <Info
      className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0"
      data-oid="a4nu2k2"
    />
    <span
      className="text-sm font-medium text-slate-900 dark:text-white flex-1"
      data-oid="nwrn1bm"
    >
      {message}
    </span>
    <button
      onClick={onDismiss}
      className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
      data-oid="iig3wqd"
    >
      <X className="h-4 w-4" data-oid="yac8yhp" />
    </button>
  </div>
);

const LoadingToast = ({ message }: { message: string }) => (
  <div
    className="flex items-center gap-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 shadow-lg max-w-md"
    data-oid="-2ylftr"
  >
    <div
      className="animate-spin rounded-full h-5 w-5 border-2 border-blue-600 border-t-transparent dark:border-blue-400"
      data-oid="scp9i60"
    ></div>
    <span
      className="text-sm font-medium text-slate-900 dark:text-white"
      data-oid="5ezied6"
    >
      {message}
    </span>
  </div>
);

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const showSuccess = (message: string, options?: ToastOptions) => {
    return toast.custom(
      (t) => (
        <SuccessToast
          message={message}
          onDismiss={() => toast.dismiss(t.id)}
          data-oid="1h4mixd"
        />
      ),
      {
        duration: 4000,
        position: "top-right",
        ...options,
      },
    );
  };

  const showError = (message: string, options?: ToastOptions) => {
    return toast.custom(
      (t) => (
        <ErrorToast
          message={message}
          onDismiss={() => toast.dismiss(t.id)}
          data-oid="exi3k3p"
        />
      ),
      {
        duration: 6000,
        position: "top-right",
        ...options,
      },
    );
  };

  const showWarning = (message: string, options?: ToastOptions) => {
    return toast.custom(
      (t) => (
        <WarningToast
          message={message}
          onDismiss={() => toast.dismiss(t.id)}
          data-oid="k5-10yg"
        />
      ),
      {
        duration: 5000,
        position: "top-right",
        ...options,
      },
    );
  };

  const showInfo = (message: string, options?: ToastOptions) => {
    return toast.custom(
      (t) => (
        <InfoToast
          message={message}
          onDismiss={() => toast.dismiss(t.id)}
          data-oid="m42yo_v"
        />
      ),
      {
        duration: 4000,
        position: "top-right",
        ...options,
      },
    );
  };

  const showLoading = (message: string, options?: ToastOptions) => {
    return toast.custom(
      () => <LoadingToast message={message} data-oid="ad04zsb" />,
      {
        duration: Infinity,
        position: "top-right",
        ...options,
      },
    );
  };

  const showPromise = <T,>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: any) => string);
    },
    options?: ToastOptions,
  ) => {
    return toast.promise(
      promise,
      {
        loading: messages.loading,
        success: (data) => {
          const message =
            typeof messages.success === "function"
              ? messages.success(data)
              : messages.success;
          return message;
        },
        error: (error) => {
          const message =
            typeof messages.error === "function"
              ? messages.error(error)
              : messages.error;
          return message;
        },
      },
      {
        position: "top-right",
        ...options,
      },
    );
  };

  const value: ToastContextType = {
    success: showSuccess,
    error: showError,
    warning: showWarning,
    info: showInfo,
    loading: showLoading,
    dismiss: toast.dismiss,
    promise: showPromise,
  };

  return (
    <ToastContext.Provider value={value} data-oid="9s5grbs">
      {children}
      <Toaster
        position="top-right"
        gutter={8}
        containerClassName="z-50"
        toastOptions={{
          duration: 4000,
          className: "bg-transparent shadow-none border-none p-0",
        }}
        data-oid="599o9ex"
      />
    </ToastContext.Provider>
  );
};
