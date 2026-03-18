import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Eye, EyeOff } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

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
        toast.success("Welcome back! Redirecting to dashboard...");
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
    <div className="min-h-screen bg-gradient-to-br from-secondary via-background to-muted flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="absolute top-0 right-0 -mt-4 -mr-4">
          <ThemeToggle />
        </div>

        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <MapPin className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Uhuru Partner Portal</h1>
          <p className="text-muted-foreground mt-2">Sign in to your account to manage your tourism business</p>
        </div>

        <Card className="bg-card/95 border-border backdrop-blur-sm shadow-2xl">
          <CardHeader className="space-y-1 border-b border-border">
            <CardTitle className="text-2xl text-center text-foreground">Welcome Back</CardTitle>
            <CardDescription className="text-center text-muted-foreground">Enter your email and password to access your account</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-muted-foreground font-medium">Email Address</Label>
                <Input id="email" type="email" placeholder="admin@uhuru.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="shadow-sm" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-muted-foreground font-medium">Password</Label>
                <div className="relative">
                  <Input id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required className="pr-10 shadow-sm" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input id="remember" type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="rounded border-input bg-background text-primary focus:ring-ring shadow-sm" />
                <Label htmlFor="remember" className="text-sm text-muted-foreground">Remember me</Label>
              </div>

              {error && (
                <div className="text-destructive text-sm text-center bg-destructive/10 border border-destructive/30 rounded-md p-3">{error}</div>
              )}

              <Button type="submit" className="w-full shadow-lg hover:shadow-xl transition-all duration-200 mt-6" disabled={isLoading}>
                {isLoading ? "Signing In..." : "Sign In"}
              </Button>

              <div className="text-center">
                <button type="button" className="text-sm text-primary hover:underline" onClick={() => alert("Password reset functionality coming soon!")}>
                  Don't have an account? Contact us for access
                </button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="text-center mt-8 text-sm text-muted-foreground">
          <p>© 2024 Uhuru Tourism Platform. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
