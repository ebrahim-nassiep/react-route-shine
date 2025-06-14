import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MapPin, Eye, EyeOff } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        toast.success(`Welcome back! Redirecting to dashboard...`);
        navigate("/dashboard");
      } else {
        toast.error("Invalid email or password");
        setError("Invalid email or password");
      }
    } catch (err) {
      const errorMessage = "An error occurred during sign in";
      console.error("Login error:", err);
      toast.error(errorMessage);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4"
      data-oid="zk5b.zq"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" data-oid="1uwo.di">
        <div
          className="absolute inset-0 bg-gradient-to-br from-blue-200/20 to-purple-200/20 dark:from-blue-900/20 dark:to-purple-900/20"
          data-oid="nofn-vg"
        ></div>
      </div>

      <div className="w-full max-w-md relative z-10" data-oid="5vkw2na">
        {/* Theme Toggle */}
        <div className="absolute top-0 right-0 -mt-4 -mr-4" data-oid="zdl8_0u">
          <ThemeToggle
            className="text-slate-700 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
            data-oid="hhepgvz"
          />
        </div>

        {/* Logo and Header */}
        <div className="text-center mb-8" data-oid="v1uh.yk">
          <div
            className="flex items-center justify-center mb-4"
            data-oid="e0o8dy4"
          >
            <MapPin
              className="h-12 w-12 text-blue-600 dark:text-blue-400"
              data-oid="9l0mr0z"
            />
          </div>
          <h1
            className="text-2xl font-bold text-slate-900 dark:text-white"
            data-oid="8ttlts1"
          >
            Uhuru Partner Portal
          </h1>
          <p
            className="text-slate-700 dark:text-gray-300 mt-2"
            data-oid="b8-zktl"
          >
            Sign in to your account to manage your tourism business
          </p>
        </div>

        {/* Sign In Form */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-2xl"
          data-oid="vhlzsr9"
        >
          <CardHeader
            className="space-y-1 border-b border-slate-200 dark:border-slate-700"
            data-oid=".m3zds2"
          >
            <CardTitle
              className="text-2xl text-center text-slate-900 dark:text-white"
              data-oid="8:dfrhx"
            >
              Welcome Back
            </CardTitle>
            <CardDescription
              className="text-center text-slate-700 dark:text-gray-300"
              data-oid="z10h4j."
            >
              Enter your email and password to access your account
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6" data-oid="aya7xu5">
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              data-oid="eijpzna"
            >
              {/* Test Credentials Info
                <div className="bg-blue-50 dark:bg-blue-600/20 border border-blue-300 dark:border-blue-500/30 rounded-md p-3 text-sm backdrop-blur-sm">
                 <p className="font-medium text-blue-800 dark:text-blue-300 mb-1">Test Credentials:</p>
                 <p className="text-blue-700 dark:text-blue-200">Email: admin@uhuru.com</p>
                 <p className="text-blue-700 dark:text-blue-200">Password: password</p>
                </div> */}

              {/* Email Field */}
              <div className="space-y-2" data-oid="-vchvyr">
                <Label
                  htmlFor="email"
                  className="text-slate-700 dark:text-gray-300 font-medium"
                  data-oid="y.0dcq-"
                >
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@uhuru.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="shadow-sm"
                  data-oid="xifl7w:"
                />
              </div>

              {/* Password Field */}
              <div className="space-y-2" data-oid="g83m_.:">
                <Label
                  htmlFor="password"
                  className="text-slate-700 dark:text-gray-300 font-medium"
                  data-oid="c89en7e"
                >
                  Password
                </Label>
                <div className="relative" data-oid="1qsa2d3">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pr-10 shadow-sm"
                    data-oid="ygupxpv"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    data-oid="xbyaixi"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" data-oid="_rimua8" />
                    ) : (
                      <Eye className="h-4 w-4" data-oid="isoj1w." />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div
                className="flex items-center space-x-2 pt-2"
                data-oid="0-:2kjb"
              >
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-input bg-background text-primary focus:ring-ring shadow-sm"
                  data-oid="h9.6zyf"
                />

                <Label
                  htmlFor="remember"
                  className="text-sm text-slate-700 dark:text-gray-300"
                  data-oid="uqvuzah"
                >
                  Remember me
                </Label>
              </div>

              {/* Error Message */}
              {error && (
                <div
                  className="text-red-800 dark:text-red-300 text-sm text-center bg-red-50 dark:bg-red-600/20 border border-red-300 dark:border-red-500/30 rounded-md p-3 backdrop-blur-sm shadow-sm"
                  data-oid="214cugu"
                >
                  {error}
                </div>
              )}

              {/* Sign In Button */}
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 mt-6"
                disabled={isLoading}
                data-oid="vo8phb1"
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </Button>

              {/* Forgot Password Link */}
              <div className="text-center" data-oid="y_c7pag">
                <button
                  type="button"
                  className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline"
                  onClick={() =>
                    alert("Password reset functionality coming soon!")
                  }
                  data-oid="27k8h-b"
                >
                  Don't have an account? Contact us for access
                </button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div
          className="text-center mt-8 text-sm text-slate-600 dark:text-gray-400"
          data-oid="9j23hck"
        >
          <p data-oid="yd23dv9">
            © 2024 Uhuru Tourism Platform. All rights reserved.
          </p>
          <div className="mt-2 space-x-4" data-oid="4sq1991">
            <a
              href="#"
              className="hover:text-slate-800 dark:hover:text-gray-300 transition-colors"
              data-oid="81uq4dq"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-slate-800 dark:hover:text-gray-300 transition-colors"
              data-oid="a316_za"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="hover:text-slate-800 dark:hover:text-gray-300 transition-colors"
              data-oid="0_zpc8x"
            >
              Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
