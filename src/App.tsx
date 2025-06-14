
import React, { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Providers from current src (shadcn/ui, react-query, tooltip)
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";

// Providers, configs, and components from 'app' directory
// Assuming 'app' is a sibling directory to 'src' at the project root.
import { AuthProvider, useAuth } from "../app/src/context/AuthContext";
import { ThemeProvider as AppThemeProvider } from "../app/src/context/ThemeContext";
import { ToastProvider } from "../app/src/context/ToastContext";
import { routes } from "../app/src/config/routes.config";

// Lazy load public pages from 'app' directory's components
const SplashScreen = lazy(() => import("../app/src/components/SplashScreen"));
const SignIn = lazy(() => import("../app/src/components/SignIn"));

const queryClient = new QueryClient();

// --- Helper Components (adapted from app/src/App.tsx) ---

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4 text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
    // You could also log the error to an error reporting service here
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-foreground mb-2">
              Something went wrong
            </h2>
            <p className="text-muted-foreground">
              Please refresh the page to try again.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <PageLoader />;
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/signin" replace />;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <PageLoader />;
  }

  return !isAuthenticated ? <>{children}</> : <Navigate to="/dashboard" replace />;
}

// --- AppRoutes ---

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={
            <PublicRoute>
              <SplashScreen />
            </PublicRoute>
          }
        />
        <Route
          path="/signin"
          element={
            <PublicRoute>
              <SignIn />
            </PublicRoute>
          }
        />

        {/* Protected Routes - Generated from app/src/config/routes.config.ts */}
        {routes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <Suspense fallback={<PageLoader />}>
                    <route.component />
                  </Suspense>
                </ErrorBoundary>
              </ProtectedRoute>
            }
          />
        ))}

        {/* 404 Route - Navigate to root as per app/src/App.tsx behavior */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

// --- Main App Component ---

const App = () => (
  <AppThemeProvider> {/* ThemeProvider from app/src/context */}
    <AuthProvider>   {/* AuthProvider from app/src/context */}
      <ToastProvider>{/* ToastProvider from app/src/context */}
        <QueryClientProvider client={queryClient}> {/* Original QueryClientProvider */}
          <TooltipProvider> {/* Original TooltipProvider */}
            <Toaster />       {/* Original Shadcn Toaster for useToast */}
            <Sonner />        {/* Original Shadcn Sonner for toast */}
            <Router>
              <AppRoutes />
            </Router>
          </TooltipProvider>
        </QueryClientProvider>
      </ToastProvider>
    </AuthProvider>
  </AppThemeProvider>
);

export default App;

