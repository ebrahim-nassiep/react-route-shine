import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import React, { Suspense, lazy } from "react";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { ToastProvider } from "@/context/ToastContext";
import { routes } from "@/config/routes.config";

// Lazy load public pages
const SplashScreen = lazy(() => import("@/components/SplashScreen"));
const SignIn = lazy(() => import("@/components/SignIn"));

// Protected Route component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        data-oid="1np2m60"
      >
        Loading...
      </div>
    );
  }

  return isAuthenticated ? (
    <>{children}</>
  ) : (
    <Navigate to="/signin" replace data-oid="0itsai8" />
  );
}

// Public Route component (redirect to dashboard if already authenticated)
function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        data-oid="a2gut1t"
      >
        Loading...
      </div>
    );
  }

  return !isAuthenticated ? (
    <>{children}</>
  ) : (
    <Navigate to="/dashboard" replace data-oid="c-_-kvk" />
  );
}

// Loading component
function PageLoader() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900"
      data-oid="cle8zfr"
    >
      <div className="text-center" data-oid="h_d.q.a">
        <div
          className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"
          data-oid="aa7gg9t"
        ></div>
        <p
          className="mt-4 text-slate-600 dark:text-gray-400"
          data-oid="a89enxe"
        >
          Loading...
        </p>
      </div>
    </div>
  );
}

// Error Boundary component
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
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900"
          data-oid="b09x.8o"
        >
          <div className="text-center" data-oid="myo9m30">
            <h2
              className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
              data-oid="p1-kk.q"
            >
              Something went wrong
            </h2>
            <p className="text-slate-600 dark:text-gray-400" data-oid="db:p:rl">
              Please refresh the page to try again.
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader data-oid="q85qxkx" />} data-oid=".s.vdx4">
      <Routes data-oid="jvizr5x">
        {/* Public Routes */}
        <Route
          path="/"
          element={
            <PublicRoute data-oid="tff5l29">
              <SplashScreen data-oid="n2.8uc0" />
            </PublicRoute>
          }
          data-oid="y77qiru"
        />

        <Route
          path="/signin"
          element={
            <PublicRoute data-oid="ryei406">
              <SignIn data-oid="qo7qzy9" />
            </PublicRoute>
          }
          data-oid="2hb8whw"
        />

        {/* Protected Routes - Generated from config */}
        {routes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={
              <ProtectedRoute data-oid="f2ehd-y">
                <ErrorBoundary data-oid="xz5jcyj">
                  <Suspense
                    fallback={<PageLoader data-oid="hbnoxln" />}
                    data-oid="5zqn.j0"
                  >
                    <route.component data-oid="0-b0od7" />
                  </Suspense>
                </ErrorBoundary>
              </ProtectedRoute>
            }
            data-oid="i84.:o3"
          />
        ))}

        {/* 404 Route */}
        <Route
          path="*"
          element={<Navigate to="/" replace data-oid="q_bby1f" />}
          data-oid="xfj6mmq"
        />
      </Routes>
    </Suspense>
  );
}

function App() {
  return (
    <ThemeProvider data-oid="q7el64n">
      <AuthProvider data-oid=".temfwm">
        <ToastProvider data-oid="9pemrif">
          <Router data-oid="lo:n3at">
            <AppRoutes data-oid="u8yk8ze" />
          </Router>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
