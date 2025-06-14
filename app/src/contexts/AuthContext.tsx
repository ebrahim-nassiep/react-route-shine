import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService, type User } from '../services/authService';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  signIn: (credentials: { username: string; password: string; rememberMe?: boolean }) => Promise<void>;
  signInWithKeycloak: () => Promise<void>;
  signOut: () => Promise<void>;
  register: (userData: { username: string; email: string; firstName: string; lastName: string; password: string }) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  hasRole: (role: string) => boolean;
  hasAnyRole: (roles: string[]) => boolean;
  refreshToken: () => Promise<void>;
  updateProfile: (userData: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const isAuthenticated = !!user;

  // Initialize authentication state - SIMPLIFIED
  useEffect(() => {
    console.log('🔐 Starting auth initialization...');

    // Simple synchronous initialization
    try {
      setIsLoading(true);
      setError(null);

      console.log('🔐 Checking localStorage for existing auth state...');

      // Direct localStorage check without service calls
      const authState = localStorage.getItem('authState');
      if (authState) {
        try {
          const parsed = JSON.parse(authState);
          if (parsed.isAuthenticated && parsed.user) {
            setUser(parsed.user);
            console.log('✅ Existing authentication found, user restored:', parsed.user.username);
          } else {
            console.log('🧹 Invalid auth state found, clearing...');
            localStorage.removeItem('authState');
            localStorage.removeItem('authTokens');
            setUser(null);
          }
        } catch (parseError) {
          console.warn('⚠️ Error parsing auth state, clearing:', parseError);
          localStorage.removeItem('authState');
          localStorage.removeItem('authTokens');
          setUser(null);
        }
      } else {
        console.log('🧹 No auth state found, user must sign in');
        setUser(null);
      }

      console.log('✅ Auth system initialized');
    } catch (error) {
      console.error('❌ Auth initialization failed:', error);
      setError('Failed to initialize authentication');
      setUser(null);
    } finally {
      console.log('🏁 Auth initialization complete, setting isInitialized=true');
      setIsLoading(false);
      setIsInitialized(true);
    }
  }, []); // Run only once on mount

  // Setup token refresh monitoring
  useEffect(() => {
    if (!isAuthenticated) return;

    const checkTokenExpiry = () => {
      const tokens = authService.getTokens();
      if (!tokens || !authService.isAuthenticated()) {
        console.log('Token expired, logging out');
        signOut();
      }
    };

    const interval = setInterval(checkTokenExpiry, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [isAuthenticated]);

  const signIn = useCallback(async (credentials: { username: string; password: string; rememberMe?: boolean }) => {
    try {
      setIsLoading(true);
      setError(null);

      console.log('🔐 Attempting sign in with credentials:', { username: credentials.username, hasPassword: !!credentials.password });

      // Validate credentials
      if (!credentials.username || !credentials.password) {
        throw new Error('Username and password are required');
      }

      const authState = await authService.login(credentials);
      setUser(authState.user);

      console.log('✅ User signed in successfully:', authState.user?.username);
    } catch (error: any) {
      const errorMessage = error.message || 'Sign in failed';
      setError(errorMessage);
      console.error('❌ Sign in failed:', errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signInWithKeycloak = async () => {
    try {
      setIsLoading(true);
      setError(null);

      await authService.loginWithKeycloak();
      // User will be set after redirect back from Keycloak
    } catch (error: any) {
      const errorMessage = error.message || 'Keycloak sign in failed';
      setError(errorMessage);
      console.error('❌ Keycloak sign in failed:', errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = useCallback(async () => {
    try {
      setIsLoading(true);
      await authService.logout();
      setUser(null);
      setError(null);
      console.log('👋 User signed out');
    } catch (error: any) {
      console.error('Sign out error:', error);
      // Force local logout even if remote logout fails
      setUser(null);
      setError(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = async (userData: { username: string; email: string; firstName: string; lastName: string; password: string }) => {
    try {
      setIsLoading(true);
      setError(null);

      await authService.register(userData);
      console.log('✅ User registered successfully');
    } catch (error: any) {
      const errorMessage = error.message || 'Registration failed';
      setError(errorMessage);
      console.error('❌ Registration failed:', errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (email: string) => {
    try {
      setIsLoading(true);
      setError(null);

      await authService.resetPassword(email);
      console.log('✅ Password reset initiated');
    } catch (error: any) {
      const errorMessage = error.message || 'Password reset failed';
      setError(errorMessage);
      console.error('❌ Password reset failed:', errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const hasRole = (role: string): boolean => {
    return authService.hasRole(role);
  };

  const hasAnyRole = (roles: string[]): boolean => {
    return authService.hasAnyRole(roles);
  };

  const refreshToken = async () => {
    try {
      await authService.refreshToken();
      const currentUser = authService.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
      }
    } catch (error: any) {
      console.error('Token refresh failed:', error);
      signOut();
    }
  };

  const updateProfile = async (userData: Partial<User>) => {
    try {
      setIsLoading(true);
      setError(null);

      const updatedUser = await authService.updateProfile(userData);
      setUser(updatedUser);

      console.log('✅ Profile updated successfully');
    } catch (error: any) {
      const errorMessage = error.message || 'Profile update failed';
      setError(errorMessage);
      console.error('❌ Profile update failed:', errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    error,
    signIn,
    signInWithKeycloak,
    signOut,
    register,
    resetPassword,
    hasRole,
    hasAnyRole,
    refreshToken,
    updateProfile,
  };

  // Don't render children until auth is initialized
  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Initializing authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};