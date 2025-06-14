import axios from 'axios';

// Keycloak configuration
const KEYCLOAK_CONFIG = {
  url: import.meta.env.VITE_KEYCLOAK_URL || 'http://localhost:8025',
  realm: import.meta.env.VITE_KEYCLOAK_REALM || 'uhuru',
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID || 'uhuru-frontend',
};

// Types
export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  emailVerified: boolean;
  enabled: boolean;
  attributes?: Record<string, any>;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  idToken?: string;
  tokenType: string;
  expiresIn: number;
  refreshExpiresIn: number;
}

export interface LoginCredentials {
  username: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  tokens: AuthTokens | null;
  loading: boolean;
  error: string | null;
}

class AuthService {
  private keycloak: any = null;
  private initPromise: Promise<any> | null = null;

  // Initialize Keycloak
  async initKeycloak(): Promise<any> {
    if (this.initPromise) {
      return this.initPromise;
    }

    this.initPromise = new Promise(async (resolve, reject) => {
      try {
        // Dynamic import of Keycloak
        const KeycloakModule = await import('keycloak-js');
        const Keycloak = KeycloakModule.default || KeycloakModule;

        this.keycloak = new Keycloak({
          url: KEYCLOAK_CONFIG.url,
          realm: KEYCLOAK_CONFIG.realm,
          clientId: KEYCLOAK_CONFIG.clientId,
        });

        const authenticated = await this.keycloak.init({
          onLoad: 'check-sso',
          silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
          checkLoginIframe: true,
          checkLoginIframeInterval: 30,
        });

        if (authenticated) {
          this.setupTokenRefresh();
          await this.loadUserProfile();
        }

        resolve(authenticated);
      } catch (error) {
        console.error('Failed to initialize Keycloak:', error);
        reject(error);
      }
    });

    return this.initPromise;
  }

  // Setup automatic token refresh
  private setupTokenRefresh(): void {
    if (!this.keycloak) return;

    this.keycloak.onTokenExpired = () => {
      this.refreshToken().catch(error => {
        console.error('Failed to refresh token:', error);
        this.logout();
      });
    };

    // Refresh token when it's about to expire (30 seconds before)
    setInterval(() => {
      if (this.keycloak?.token) {
        this.keycloak.updateToken(30).catch(() => {
          console.warn('Failed to refresh token');
          this.logout();
        });
      }
    }, 10000); // Check every 10 seconds
  }

  // Login with Keycloak
  async loginWithKeycloak(): Promise<void> {
    try {
      if (!this.keycloak) {
        await this.initKeycloak();
      }

      await this.keycloak.login({
        redirectUri: window.location.origin + '/dashboard',
      });
    } catch (error) {
      console.error('Keycloak login failed:', error);
      throw new Error('Failed to login with Keycloak');
    }
  }

  // Login with username/password
  async login(credentials: LoginCredentials): Promise<AuthState> {
    try {
    console.log('🔐 AuthService.login called with username:', credentials.username);

      const response = await axios.post(`${KEYCLOAK_CONFIG.url}/realms/${KEYCLOAK_CONFIG.realm}/protocol/openid-connect/token`,
        new URLSearchParams({
          grant_type: 'password',
          client_id: KEYCLOAK_CONFIG.clientId,
          username: credentials.username,
          password: credentials.password,
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      console.log('✅ Login API call successful');

      const tokens: AuthTokens = {
        accessToken: response.data.access_token,
        refreshToken: response.data.refresh_token,
        idToken: response.data.id_token,
        tokenType: response.data.token_type,
        expiresIn: response.data.expires_in,
        refreshExpiresIn: response.data.refresh_expires_in,
      };

      // Store tokens
      this.storeTokens(tokens);

      // Load user profile
      const user = await this.loadUserFromToken(tokens.accessToken);

      const authState: AuthState = {
        isAuthenticated: true,
        user,
        tokens,
        loading: false,
        error: null,
      };

      // Store auth state
      localStorage.setItem('authState', JSON.stringify(authState));

      return authState;
    } catch (error: any) {
      console.error('Login failed:', error);

      // Development fallback authentication
      if (error.code === 'ECONNREFUSED' || error.message?.includes('Network Error')) {
        console.warn('🔧 Keycloak not available, using development fallback authentication');
        return this.developmentLogin(credentials);
      }

      let errorMessage = 'Login failed';
      if (error.response?.status === 401) {
        errorMessage = 'Invalid username or password';
      } else if (error.response?.status === 400) {
        errorMessage = 'Invalid request. Please check your credentials.';
      }

      throw new Error(errorMessage);
    }
  }

  // Development fallback authentication (when Keycloak is not available)
  private async developmentLogin(credentials: LoginCredentials): Promise<AuthState> {
    console.log('🔧 Development login for:', credentials.username);

    // Check against test credentials (matching Keycloak setup script)
    const validCredentials = [
      { username: 'testuser@uhuru-travel.com', password: 'password123', roles: ['user'] },
      { username: 'admin@uhuru-travel.com', password: 'admin123', roles: ['admin', 'superadmin', 'user'] },
      { username: 'user@uhuru-travel.com', password: 'user123', roles: ['user'] },
      { username: 'partner@uhuru-travel.com', password: 'partner123', roles: ['partner', 'user'] },
      { username: 'agent@uhuru-travel.com', password: 'agent123', roles: ['agent', 'user'] },
      { username: 'operator@uhuru-travel.com', password: 'operator123', roles: ['operator', 'user'] }
    ];

    const validUser = validCredentials.find(cred =>
      cred.username === credentials.username && cred.password === credentials.password
    );

    if (!validUser) {
      throw new Error('Invalid username or password');
    }

    // Create mock user and tokens with proper roles
    const mockUser: User = {
      id: 'dev-' + credentials.username,
      username: credentials.username,
      email: credentials.username,
      firstName: credentials.username.split('@')[0],
      lastName: 'User',
      roles: validUser.roles,
      emailVerified: true,
      enabled: true,
    };

    const mockTokens: AuthTokens = {
      accessToken: 'dev-access-token-' + Date.now(),
      refreshToken: 'dev-refresh-token-' + Date.now(),
      tokenType: 'Bearer',
      expiresIn: 3600,
      refreshExpiresIn: 7200,
    };

    const authState: AuthState = {
      isAuthenticated: true,
      user: mockUser,
      tokens: mockTokens,
      loading: false,
      error: null,
    };

    // Store auth state
    localStorage.setItem('authState', JSON.stringify(authState));
    this.storeTokens(mockTokens);

    console.log('✅ Development login successful for:', mockUser.username);
    console.log('👥 User roles assigned:', mockUser.roles);
    return authState;
  }

  // Load user profile from Keycloak
  async loadUserProfile(): Promise<User | null> {
    try {
      if (!this.keycloak?.authenticated) {
        return null;
      }

      const profile = await this.keycloak.loadUserProfile();
      const roles = this.keycloak.realmAccess?.roles || [];

      const user: User = {
        id: profile.id,
        username: profile.username,
        email: profile.email,
        firstName: profile.firstName,
        lastName: profile.lastName,
        roles,
        emailVerified: profile.emailVerified,
        enabled: true,
        attributes: profile.attributes,
      };

      return user;
    } catch (error) {
      console.error('Failed to load user profile:', error);
      return null;
    }
  }

  // Load user from JWT token
  async loadUserFromToken(token: string): Promise<User> {
    try {
      // Decode JWT token (simple base64 decode for payload)
      const payload = JSON.parse(atob(token.split('.')[1]));

      const user: User = {
        id: payload.sub,
        username: payload.preferred_username,
        email: payload.email,
        firstName: payload.given_name,
        lastName: payload.family_name,
        roles: payload.realm_access?.roles || [],
        emailVerified: payload.email_verified,
        enabled: true,
        attributes: payload.attributes,
      };

      return user;
    } catch (error) {
      console.error('Failed to decode user from token:', error);
      throw new Error('Invalid token');
    }
  }

  // Refresh token
  async refreshToken(): Promise<AuthTokens> {
    try {
      const currentTokens = this.getTokens();
      if (!currentTokens?.refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await axios.post(`${KEYCLOAK_CONFIG.url}/realms/${KEYCLOAK_CONFIG.realm}/protocol/openid-connect/token`,
        new URLSearchParams({
          grant_type: 'refresh_token',
          client_id: KEYCLOAK_CONFIG.clientId,
          refresh_token: currentTokens.refreshToken,
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      const tokens: AuthTokens = {
        accessToken: response.data.access_token,
        refreshToken: response.data.refresh_token,
        idToken: response.data.id_token,
        tokenType: response.data.token_type,
        expiresIn: response.data.expires_in,
        refreshExpiresIn: response.data.refresh_expires_in,
      };

      this.storeTokens(tokens);
      return tokens;
    } catch (error) {
      console.error('Token refresh failed:', error);
      this.logout();
      throw new Error('Failed to refresh token');
    }
  }

  // Logout
  async logout(): Promise<void> {
    try {
      // Logout from Keycloak if initialized
      if (this.keycloak?.authenticated) {
        await this.keycloak.logout({
          redirectUri: window.location.origin,
        });
      }

      // Clear local storage
      this.clearTokens();
      localStorage.removeItem('authState');

      // Redirect to home page
      window.location.href = '/';
    } catch (error) {
      console.error('Logout failed:', error);
      // Force clear local data even if Keycloak logout fails
      this.clearTokens();
      localStorage.removeItem('authState');
      window.location.href = '/';
    }
  }

  // Get current user - STRICT CHECK
  getCurrentUser(): User | null {
    try {
      // Only get user from localStorage, ignore Keycloak auto-auth
      const authState = localStorage.getItem('authState');
      if (authState) {
        const parsed = JSON.parse(authState);
        if (parsed.isAuthenticated && this.isTokenValid(parsed.tokens)) {
          console.log('👤 Current user from localStorage:', parsed.user?.username);
          return parsed.user;
        }
      }

      console.log('👤 No authenticated user found');
      return null;
    } catch (error) {
      console.error('Failed to get current user:', error);
      return null;
    }
  }

  // Check if user is authenticated - STRICT CHECK
  isAuthenticated(): boolean {
    try {
      // Only check localStorage auth state, ignore Keycloak auto-auth
      const authState = localStorage.getItem('authState');
      if (authState) {
        const parsed = JSON.parse(authState);
        const isValid = parsed.isAuthenticated && this.isTokenValid(parsed.tokens);
        console.log('🔍 Auth check - localStorage state:', { isAuthenticated: parsed.isAuthenticated, tokenValid: this.isTokenValid(parsed.tokens), result: isValid });
        return isValid;
      }

      console.log('🔍 Auth check - no auth state found, user not authenticated');
      return false;
    } catch (error) {
      console.error('Failed to check authentication status:', error);
      return false;
    }
  }

  // Check if user has specific role
  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user?.roles?.includes(role) || false;
  }

  // Check if user has any of the specified roles
  hasAnyRole(roles: string[]): boolean {
    const user = this.getCurrentUser();
    if (!user?.roles) return false;
    return roles.some(role => user.roles.includes(role));
  }

  // Get authentication tokens
  getTokens(): AuthTokens | null {
    try {
      const tokens = localStorage.getItem('authTokens');
      return tokens ? JSON.parse(tokens) : null;
    } catch (error) {
      console.error('Failed to get tokens:', error);
      return null;
    }
  }

  // Store authentication tokens
  private storeTokens(tokens: AuthTokens): void {
    localStorage.setItem('authTokens', JSON.stringify(tokens));
  }

  // Clear authentication tokens
  private clearTokens(): void {
    localStorage.removeItem('authTokens');
  }

  // Clear all authentication state (public method)
  clearAuthState(): void {
    console.log('🧹 Clearing all authentication state');
    this.clearTokens();
    localStorage.removeItem('authState');
    // Don't clear Keycloak instance, just reset its state
    if (this.keycloak) {
      this.keycloak.authenticated = false;
      this.keycloak.token = null;
      this.keycloak.refreshToken = null;
    }
  }

  // Check if token is valid (not expired)
  private isTokenValid(tokens: AuthTokens | null): boolean {
    if (!tokens?.accessToken) {
      console.log('🔍 Token validation: no access token');
      return false;
    }

    try {
      // Handle development tokens
      if (tokens.accessToken.startsWith('dev-access-token-')) {
        console.log('🔧 Development token detected, considering valid');
        return true;
      }

      const payload = JSON.parse(atob(tokens.accessToken.split('.')[1]));
      const currentTime = Math.floor(Date.now() / 1000);
      const isValid = payload.exp > currentTime;
      console.log('🔍 Token validation:', { exp: payload.exp, currentTime, isValid });
      return isValid;
    } catch (error) {
      console.error('Failed to validate token:', error);
      return false;
    }
  }

  // Get authorization header
  getAuthHeader(): Record<string, string> {
    const tokens = this.getTokens();
    if (tokens?.accessToken) {
      return {
        Authorization: `Bearer ${tokens.accessToken}`,
      };
    }
    return {};
  }

  // Register new user
  async register(userData: {
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    password: string;
  }): Promise<void> {
    try {
      // This would typically call a registration endpoint
      // For now, redirect to Keycloak registration
      const registrationUrl = `${KEYCLOAK_CONFIG.url}/realms/${KEYCLOAK_CONFIG.realm}/protocol/openid-connect/registrations?client_id=${KEYCLOAK_CONFIG.clientId}&redirect_uri=${encodeURIComponent(window.location.origin + '/dashboard')}`;
      window.location.href = registrationUrl;
    } catch (error) {
      console.error('Registration failed:', error);
      throw new Error('Failed to register user');
    }
  }

  // Reset password
  async resetPassword(email: string): Promise<void> {
    try {
      // This would typically call a password reset endpoint
      // For now, redirect to Keycloak password reset
      const resetUrl = `${KEYCLOAK_CONFIG.url}/realms/${KEYCLOAK_CONFIG.realm}/login-actions/reset-credentials?client_id=${KEYCLOAK_CONFIG.clientId}`;
      window.location.href = resetUrl;
    } catch (error) {
      console.error('Password reset failed:', error);
      throw new Error('Failed to reset password');
    }
  }

  // Update user profile
  async updateProfile(userData: Partial<User>): Promise<User> {
    try {
      if (this.keycloak?.authenticated) {
        // Update via Keycloak
        await this.keycloak.updateProfile(userData);
        return await this.loadUserProfile() as User;
      } else {
        // Update via API
        const tokens = this.getTokens();
        if (!tokens) throw new Error('Not authenticated');

        const response = await axios.put('/api/v1/users/profile', userData, {
          headers: this.getAuthHeader(),
        });

        return response.data;
      }
    } catch (error) {
      console.error('Profile update failed:', error);
      throw new Error('Failed to update profile');
    }
  }

  // Get Keycloak instance (for advanced usage)
  getKeycloak(): any {
    return this.keycloak;
  }
}

// Export singleton instance
export const authService = new AuthService();
export default authService;