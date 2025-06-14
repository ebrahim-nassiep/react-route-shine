import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/context/ToastContext";
import { useToastMessages } from "@/utils/toastUtils";
import { CheckCircle, AlertTriangle, Info, Loader2, Bell } from "lucide-react";

export default function ToastDemo() {
  const toast = useToast();
  const toastMessages = useToastMessages();
  const [customMessage, setCustomMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleBasicToasts = () => {
    toast.success("This is a success message!");

    setTimeout(() => {
      toast.error("This is an error message!");
    }, 500);

    setTimeout(() => {
      toast.warning("This is a warning message!");
    }, 1000);

    setTimeout(() => {
      toast.info("This is an info message!");
    }, 1500);
  };

  const handleCustomMessage = () => {
    if (!customMessage.trim()) {
      toast.warning("Please enter a message first!");
      return;
    }
    toast.success(customMessage);
    setCustomMessage("");
  };

  const handleLoadingDemo = () => {
    setIsLoading(true);
    const loadingToast = toast.loading("Processing your request...");

    setTimeout(() => {
      toast.dismiss(loadingToast);
      toast.success("Request completed successfully!");
      setIsLoading(false);
    }, 3000);
  };

  const handlePromiseDemo = () => {
    const mockApiCall = new Promise((resolve, reject) => {
      setTimeout(() => {
        Math.random() > 0.5 ? resolve("Data loaded") : reject("Network error");
      }, 2000);
    });

    toast.promise(mockApiCall, {
      loading: "Fetching data from server...",
      success: "Data loaded successfully!",
      error: "Failed to load data. Please try again.",
    });
  };

  const handleAuthDemo = () => {
    toastMessages.auth.loginSuccess("John Doe");

    setTimeout(() => {
      toastMessages.auth.sessionExpired();
    }, 2000);
  };

  const handleUserDemo = () => {
    toastMessages.user.createSuccess("Jane Smith");

    setTimeout(() => {
      toastMessages.user.deleteSuccess("Old User");
    }, 1500);
  };

  const handleFormDemo = () => {
    toastMessages.form.validationError("email");

    setTimeout(() => {
      toastMessages.form.requiredFields();
    }, 1000);
  };

  const handleApiDemo = () => {
    toastMessages.api.networkError();

    setTimeout(() => {
      toastMessages.api.unauthorized();
    }, 1500);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6"
      data-oid="3jfskae"
    >
      <div className="max-w-4xl mx-auto" data-oid="2jszc8y">
        <div className="text-center mb-8" data-oid="sbl9x9u">
          <div
            className="flex items-center justify-center mb-4"
            data-oid="ic-:e22"
          >
            <Bell
              className="h-12 w-12 text-blue-600 dark:text-blue-400"
              data-oid="cvb9lmp"
            />
          </div>
          <h1
            className="text-3xl font-bold text-slate-900 dark:text-white mb-2"
            data-oid="7ji3tdx"
          >
            Toast Notifications Demo
          </h1>
          <p className="text-slate-600 dark:text-gray-400" data-oid=":vpkwze">
            Test and preview the toast notification system
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          data-oid="a6_t4ob"
        >
          {/* Basic Toast Types */}
          <Card
            className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
            data-oid="j845lub"
          >
            <CardHeader data-oid="l8nt8xs">
              <CardTitle
                className="flex items-center gap-2 text-slate-900 dark:text-white"
                data-oid="5kf71.p"
              >
                <CheckCircle
                  className="h-5 w-5 text-green-600"
                  data-oid="kq3plx7"
                />
                Basic Toast Types
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4" data-oid="quizi5k">
              <Button
                onClick={handleBasicToasts}
                className="w-full bg-blue-600 hover:bg-blue-700"
                data-oid="xwd.z_2"
              >
                Show All Basic Types
              </Button>

              <div className="grid grid-cols-2 gap-2" data-oid="54dx77v">
                <Button
                  variant="outline"
                  onClick={() => toast.success("Success!")}
                  className="text-green-600 border-green-200 hover:bg-green-50"
                  data-oid="n10:jel"
                >
                  Success
                </Button>
                <Button
                  variant="outline"
                  onClick={() => toast.error("Error!")}
                  className="text-red-600 border-red-200 hover:bg-red-50"
                  data-oid="__j6olw"
                >
                  Error
                </Button>
                <Button
                  variant="outline"
                  onClick={() => toast.warning("Warning!")}
                  className="text-yellow-600 border-yellow-200 hover:bg-yellow-50"
                  data-oid="89s3ew2"
                >
                  Warning
                </Button>
                <Button
                  variant="outline"
                  onClick={() => toast.info("Info!")}
                  className="text-blue-600 border-blue-200 hover:bg-blue-50"
                  data-oid="3o_gw:6"
                >
                  Info
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Custom Message */}
          <Card
            className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
            data-oid="t97z-3i"
          >
            <CardHeader data-oid="88pbeeu">
              <CardTitle
                className="flex items-center gap-2 text-slate-900 dark:text-white"
                data-oid="7986wgk"
              >
                <Info className="h-5 w-5 text-blue-600" data-oid="wds5-jx" />
                Custom Message
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4" data-oid="2n4wq3v">
              <div data-oid="drcj_4d">
                <Label htmlFor="custom-message" data-oid="56y:gh3">
                  Your Message
                </Label>
                <Input
                  id="custom-message"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Enter a custom message..."
                  onKeyDown={(e) => e.key === "Enter" && handleCustomMessage()}
                  data-oid="0ehhpmz"
                />
              </div>
              <Button
                onClick={handleCustomMessage}
                className="w-full"
                disabled={!customMessage.trim()}
                data-oid="z_kqy1g"
              >
                Show Custom Toast
              </Button>
            </CardContent>
          </Card>

          {/* Loading & Promise */}
          <Card
            className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
            data-oid="9yqzplx"
          >
            <CardHeader data-oid="npyzsay">
              <CardTitle
                className="flex items-center gap-2 text-slate-900 dark:text-white"
                data-oid="9-b16px"
              >
                <Loader2 className="h-5 w-5 text-blue-600" data-oid="x8sw:mz" />
                Loading & Promises
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4" data-oid="q7pqamy">
              <Button
                onClick={handleLoadingDemo}
                disabled={isLoading}
                className="w-full"
                data-oid="4ii:ctc"
              >
                {isLoading ? (
                  <>
                    <Loader2
                      className="h-4 w-4 mr-2 animate-spin"
                      data-oid="opog6u7"
                    />
                    Loading...
                  </>
                ) : (
                  "Show Loading Toast"
                )}
              </Button>

              <Button
                onClick={handlePromiseDemo}
                variant="outline"
                className="w-full"
                data-oid="dz316m2"
              >
                Promise Demo (Random Result)
              </Button>
            </CardContent>
          </Card>

          {/* Utility Messages */}
          <Card
            className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
            data-oid="j4q:2g5"
          >
            <CardHeader data-oid="i38mng:">
              <CardTitle
                className="flex items-center gap-2 text-slate-900 dark:text-white"
                data-oid="he5p3:a"
              >
                <AlertTriangle
                  className="h-5 w-5 text-yellow-600"
                  data-oid="z73tubz"
                />
                Utility Messages
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3" data-oid="yi6m4kq">
              <Button
                onClick={handleAuthDemo}
                variant="outline"
                className="w-full"
                data-oid="mjc-6js"
              >
                Auth Messages
              </Button>

              <Button
                onClick={handleUserDemo}
                variant="outline"
                className="w-full"
                data-oid="2avbi_o"
              >
                User Messages
              </Button>

              <Button
                onClick={handleFormDemo}
                variant="outline"
                className="w-full"
                data-oid=".fmba9."
              >
                Form Messages
              </Button>

              <Button
                onClick={handleApiDemo}
                variant="outline"
                className="w-full"
                data-oid="h40-.l9"
              >
                API Messages
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Instructions */}
        <Card
          className="mt-6 bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
          data-oid="4g298f-"
        >
          <CardHeader data-oid="sbaq5wy">
            <CardTitle
              className="text-slate-900 dark:text-white"
              data-oid="qn7puan"
            >
              Instructions
            </CardTitle>
          </CardHeader>
          <CardContent data-oid="1.1_aku">
            <div
              className="text-sm text-slate-600 dark:text-gray-400 space-y-2"
              data-oid="av214qs"
            >
              <p data-oid="jk2-dqn">
                • Click any button to see different types of toast notifications
              </p>
              <p data-oid="mfzfx_z">
                • Toasts automatically adapt to your current theme (light/dark)
              </p>
              <p data-oid="yfm4uij">
                • Success toasts disappear after 4 seconds, errors after 6
                seconds
              </p>
              <p data-oid="dp237k6">
                • You can manually dismiss any toast by clicking the X button
              </p>
              <p data-oid="amef4r3">
                • Loading toasts persist until manually dismissed or replaced
              </p>
              <p data-oid="fyt_s-0">
                • Promise demos show how to handle async operations
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
