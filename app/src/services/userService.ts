import { apiService } from './api';

// User Types
export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  phoneNumber?: string;
  status: UserStatus;
  roles: Role[];
  permissions: Permission[];
  profilePicture?: string;
  lastLoginAt?: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  twoFactorEnabled: boolean;
  partnerId?: number;
  partnerName?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
  LOCKED = 'LOCKED'
}

export interface Role {
  id: number;
  roleName: string;
  displayName: string;
  description?: string;
  permissions: Permission[];
  roleType: RoleType;
  systemRole: boolean;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export enum RoleType {
  SYSTEM_ADMIN = 'SYSTEM_ADMIN',
  PARTNER_ADMIN = 'PARTNER_ADMIN',
  PARTNER_USER = 'PARTNER_USER',
  FIELD_AGENT = 'FIELD_AGENT',
  OPERATIONS_STAFF = 'OPERATIONS_STAFF',
  SYSTEM_OPERATOR = 'SYSTEM_OPERATOR',
  FIELD_STAFF = 'FIELD_STAFF',
  CUSTOMER_SERVICE = 'CUSTOMER_SERVICE',
  FINANCE_USER = 'FINANCE_USER',
  REPORT_VIEWER = 'REPORT_VIEWER'
}

export interface Permission {
  id: number;
  permissionName: string;
  displayName: string;
  description?: string;
  resourceType: string;
  action: PermissionAction;
  systemPermission: boolean;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export enum PermissionAction {
  CREATE = 'CREATE',
  READ = 'READ',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  MANAGE = 'MANAGE',
  VIEW_ALL = 'VIEW_ALL',
  VIEW_OWN = 'VIEW_OWN',
  APPROVE = 'APPROVE',
  EXPORT = 'EXPORT'
}

export interface UserCreateRequest {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  password: string;
  confirmPassword: string;
  roles: number[];
  partnerId?: number;
  sendWelcomeEmail?: boolean;
  requirePasswordChange?: boolean;
}

export interface UserUpdateRequest {
  email?: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  status?: UserStatus;
  roles?: number[];
  partnerId?: number;
}

export interface UserPasswordUpdateRequest {
  currentPassword?: string;
  newPassword: string;
  confirmPassword: string;
  forcePasswordChange?: boolean;
}

export interface UserSearchParams {
  search?: string;
  status?: UserStatus;
  roleType?: RoleType;
  partnerId?: number;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  lastLoginAfter?: string;
  lastLoginBefore?: string;
  createdAfter?: string;
  createdBefore?: string;
  page?: number;
  size?: number;
  sortBy?: string;
  sortDirection?: 'ASC' | 'DESC';
}

export interface UserStats {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  suspendedUsers: number;
  pendingVerification: number;
  newUsersThisMonth: number;
  lastLoginToday: number;
  usersByRole: { [roleName: string]: number };
  usersByPartner: { [partnerName: string]: number };
}

export interface LoginRequest {
  username: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  permissions: string[];
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetConfirmRequest {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

export interface UserActivity {
  id: number;
  userId: number;
  action: string;
  resource: string;
  resourceId?: string;
  ipAddress: string;
  userAgent: string;
  timestamp: string;
  details?: Record<string, any>;
}

export interface UserAuditLog {
  id: number;
  userId: number;
  adminUserId: number;
  adminUserName: string;
  action: string;
  oldValues?: Record<string, any>;
  newValues?: Record<string, any>;
  reason?: string;
  timestamp: string;
}

export interface BulkOperationResult {
  success: number;
  failed: number;
  errors: string[];
  details?: { userId: number; error?: string }[];
}

// User Service Class
export class UserService {
  private readonly baseUrl = '/api/v1/users';
  private readonly authUrl = '/api/v1/auth';

  // User CRUD Operations
  async getAllUsers(params?: UserSearchParams): Promise<User[]> {
    try {
      const response = await apiService.get<User[]>(this.baseUrl, params);
      return response.map(user => ({
        ...user,
        fullName: `${user.firstName} ${user.lastName}`
      }));
    } catch (error: any) {
      console.warn('API not available, using mock/local users for development:', error);
      
      // Development fallback - combine mock users with locally created users
      if (error.code === 'ERR_NETWORK' || error.message?.includes('Network Error') || error.code === 'ERR_CONNECTION_REFUSED') {
        // Get users from localStorage (created in development mode)
        const localUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
        
        // Import mock users from types if available
        let allUsers = [...localUsers];
        
        // Add some default mock users if none exist
        if (allUsers.length === 0) {
          const defaultMockUsers: User[] = [
            {
              id: 1,
              username: 'admin',
              email: 'admin@uhuru-travel.com',
              firstName: 'Admin',
              lastName: 'User',
              fullName: 'Admin User',
              phoneNumber: '+27 11 123 4567',
              status: UserStatus.ACTIVE,
              roles: [],
              permissions: [],
              emailVerified: true,
              phoneVerified: true,
              twoFactorEnabled: false,
              createdAt: '2024-01-01T00:00:00Z',
              updatedAt: '2024-01-01T00:00:00Z',
              createdBy: 'system',
              updatedBy: 'system'
            },
            {
              id: 2,
              username: 'testuser',
              email: 'testuser@uhuru-travel.com',
              firstName: 'Test',
              lastName: 'User',
              fullName: 'Test User',
              phoneNumber: '+27 11 987 6543',
              status: UserStatus.ACTIVE,
              roles: [],
              permissions: [],
              emailVerified: false,
              phoneVerified: false,
              twoFactorEnabled: false,
              createdAt: '2024-01-01T00:00:00Z',
              updatedAt: '2024-01-01T00:00:00Z',
              createdBy: 'system',
              updatedBy: 'system'
            }
          ];
          allUsers = defaultMockUsers;
        }
        
        console.log('✅ Loaded users for development:', allUsers.map(u => u.username));
        return allUsers;
      }
      
      console.error('Failed to fetch users:', error);
      throw new Error('Failed to fetch users');
    }
  }

  async getUserById(id: number): Promise<User> {
    try {
      const response = await apiService.get<User>(`${this.baseUrl}/${id}`);
      return {
        ...response,
        fullName: `${response.firstName} ${response.lastName}`
      };
    } catch (error) {
      console.error(`Failed to fetch user ${id}:`, error);
      throw new Error(`Failed to fetch user ${id}`);
    }
  }

  async getUserByUsername(username: string): Promise<User> {
    try {
      const response = await apiService.get<User>(`${this.baseUrl}/username/${username}`);
      return {
        ...response,
        fullName: `${response.firstName} ${response.lastName}`
      };
    } catch (error) {
      console.error(`Failed to fetch user ${username}:`, error);
      throw new Error(`Failed to fetch user ${username}`);
    }
  }

  async createUser(user: UserCreateRequest): Promise<User> {
    try {
      // Validate passwords match
      if (user.password !== user.confirmPassword) {
        throw new Error('Passwords do not match');
      }

      const response = await apiService.post<User>(this.baseUrl, user);
      return {
        ...response,
        fullName: `${response.firstName} ${response.lastName}`
      };
    } catch (error: any) {
      console.warn('API not available, creating user locally for development:', error);
      
      // Development fallback - create mock user when API is not available
      if (error.code === 'ERR_NETWORK' || error.message?.includes('Network Error') || error.code === 'ERR_CONNECTION_REFUSED') {
        console.log('🔧 Creating user with development fallback');
        
        // Generate mock user ID
        const mockId = Date.now();
        
        // Get available roles to map selected role IDs to role objects
        const roleService = new RoleService();
        const availableRoles = await roleService.getAllRoles();
        const userRoles = availableRoles.filter(role => user.roles.includes(role.id));
        
        const mockUser: User = {
          id: mockId,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          fullName: `${user.firstName} ${user.lastName}`,
          phoneNumber: user.phoneNumber,
          status: UserStatus.ACTIVE,
          roles: userRoles,
          permissions: [],
          emailVerified: false,
          phoneVerified: false,
          twoFactorEnabled: false,
          partnerId: user.partnerId,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdBy: 'development-mode',
          updatedBy: 'development-mode'
        };

        // Store in localStorage for development persistence
        const existingUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
        existingUsers.push(mockUser);
        localStorage.setItem('mockUsers', JSON.stringify(existingUsers));
        
        console.log('✅ User created in development mode:', mockUser);
        return mockUser;
      }
      
      console.error('Failed to create user:', error);
      throw new Error('Failed to create user');
    }
  }

  async updateUser(id: number, user: UserUpdateRequest): Promise<User> {
    try {
      const response = await apiService.put<User>(`${this.baseUrl}/${id}`, user);
      return {
        ...response,
        fullName: `${response.firstName} ${response.lastName}`
      };
    } catch (error) {
      console.error(`Failed to update user ${id}:`, error);
      throw new Error(`Failed to update user ${id}`);
    }
  }

  async deleteUser(id: number): Promise<void> {
    try {
      await apiService.delete(`${this.baseUrl}/${id}`);
    } catch (error) {
      console.error(`Failed to delete user ${id}:`, error);
      throw new Error(`Failed to delete user ${id}`);
    }
  }

  async activateUser(id: number): Promise<User> {
    try {
      const response = await apiService.put<User>(`${this.baseUrl}/${id}/activate`);
      return {
        ...response,
        fullName: `${response.firstName} ${response.lastName}`
      };
    } catch (error) {
      console.error(`Failed to activate user ${id}:`, error);
      throw new Error(`Failed to activate user ${id}`);
    }
  }

  async deactivateUser(id: number, reason?: string): Promise<User> {
    try {
      const response = await apiService.put<User>(`${this.baseUrl}/${id}/deactivate`, { reason });
      return {
        ...response,
        fullName: `${response.firstName} ${response.lastName}`
      };
    } catch (error) {
      console.error(`Failed to deactivate user ${id}:`, error);
      throw new Error(`Failed to deactivate user ${id}`);
    }
  }

  async suspendUser(id: number, reason: string): Promise<User> {
    try {
      const response = await apiService.put<User>(`${this.baseUrl}/${id}/suspend`, { reason });
      return {
        ...response,
        fullName: `${response.firstName} ${response.lastName}`
      };
    } catch (error) {
      console.error(`Failed to suspend user ${id}:`, error);
      throw new Error(`Failed to suspend user ${id}`);
    }
  }

  async unlockUser(id: number): Promise<User> {
    try {
      const response = await apiService.put<User>(`${this.baseUrl}/${id}/unlock`);
      return {
        ...response,
        fullName: `${response.firstName} ${response.lastName}`
      };
    } catch (error) {
      console.error(`Failed to unlock user ${id}:`, error);
      throw new Error(`Failed to unlock user ${id}`);
    }
  }

  // Password Management
  async updatePassword(id: number, passwordUpdate: UserPasswordUpdateRequest): Promise<void> {
    try {
      if (passwordUpdate.newPassword !== passwordUpdate.confirmPassword) {
        throw new Error('Passwords do not match');
      }

      await apiService.put(`${this.baseUrl}/${id}/password`, passwordUpdate);
    } catch (error) {
      console.error(`Failed to update password for user ${id}:`, error);
      throw new Error(`Failed to update password for user ${id}`);
    }
  }

  async resetPassword(request: PasswordResetRequest): Promise<void> {
    try {
      await apiService.post(`${this.authUrl}/password/reset`, request);
    } catch (error) {
      console.error('Failed to initiate password reset:', error);
      throw new Error('Failed to initiate password reset');
    }
  }

  async confirmPasswordReset(request: PasswordResetConfirmRequest): Promise<void> {
    try {
      if (request.newPassword !== request.confirmPassword) {
        throw new Error('Passwords do not match');
      }

      await apiService.post(`${this.authUrl}/password/reset/confirm`, request);
    } catch (error) {
      console.error('Failed to confirm password reset:', error);
      throw new Error('Failed to confirm password reset');
    }
  }

  // Role Management
  async getUserRoles(id: number): Promise<Role[]> {
    try {
      return await apiService.get<Role[]>(`${this.baseUrl}/${id}/roles`);
    } catch (error) {
      console.error(`Failed to fetch roles for user ${id}:`, error);
      throw new Error(`Failed to fetch roles for user ${id}`);
    }
  }

  async assignRoles(id: number, roleIds: number[]): Promise<User> {
    try {
      const response = await apiService.put<User>(`${this.baseUrl}/${id}/roles`, { roleIds });
      return {
        ...response,
        fullName: `${response.firstName} ${response.lastName}`
      };
    } catch (error) {
      console.error(`Failed to assign roles to user ${id}:`, error);
      throw new Error(`Failed to assign roles to user ${id}`);
    }
  }

  async removeRole(id: number, roleId: number): Promise<User> {
    try {
      const response = await apiService.delete<User>(`${this.baseUrl}/${id}/roles/${roleId}`);
      return {
        ...response,
        fullName: `${response.firstName} ${response.lastName}`
      };
    } catch (error) {
      console.error(`Failed to remove role ${roleId} from user ${id}:`, error);
      throw new Error(`Failed to remove role ${roleId} from user ${id}`);
    }
  }

  // Permission Management
  async getUserPermissions(id: number): Promise<Permission[]> {
    try {
      return await apiService.get<Permission[]>(`${this.baseUrl}/${id}/permissions`);
    } catch (error) {
      console.error(`Failed to fetch permissions for user ${id}:`, error);
      throw new Error(`Failed to fetch permissions for user ${id}`);
    }
  }

  async hasPermission(id: number, permission: string): Promise<boolean> {
    try {
      const response = await apiService.get<{ hasPermission: boolean }>(`${this.baseUrl}/${id}/permissions/${permission}`);
      return response.hasPermission;
    } catch (error) {
      console.error(`Failed to check permission ${permission} for user ${id}:`, error);
      return false;
    }
  }

  // Search and Filter
  async searchUsers(searchTerm: string, filters?: UserSearchParams): Promise<User[]> {
    try {
      const params = {
        search: searchTerm,
        ...filters
      };
      const response = await apiService.get<User[]>(`${this.baseUrl}/search`, params);
      return response.map(user => ({
        ...user,
        fullName: `${user.firstName} ${user.lastName}`
      }));
    } catch (error) {
      console.error('Failed to search users:', error);
      throw new Error('Failed to search users');
    }
  }

  async getUsersByRole(roleName: string, params?: UserSearchParams): Promise<User[]> {
    try {
      const response = await apiService.get<User[]>(`${this.baseUrl}/role/${roleName}`, params);
      return response.map(user => ({
        ...user,
        fullName: `${user.firstName} ${user.lastName}`
      }));
    } catch (error) {
      console.error(`Failed to fetch users with role ${roleName}:`, error);
      throw new Error(`Failed to fetch users with role ${roleName}`);
    }
  }

  async getUsersByPartner(partnerId: number, params?: UserSearchParams): Promise<User[]> {
    try {
      const response = await apiService.get<User[]>(`${this.baseUrl}/partner/${partnerId}`, params);
      return response.map(user => ({
        ...user,
        fullName: `${user.firstName} ${user.lastName}`
      }));
    } catch (error) {
      console.error(`Failed to fetch users for partner ${partnerId}:`, error);
      throw new Error(`Failed to fetch users for partner ${partnerId}`);
    }
  }

  // Statistics and Analytics
  async getUserStats(params?: { fromDate?: string; toDate?: string; partnerId?: number }): Promise<UserStats> {
    try {
      return await apiService.get<UserStats>(`${this.baseUrl}/stats`, params);
    } catch (error) {
      console.error('Failed to fetch user stats:', error);
      throw new Error('Failed to fetch user stats');
    }
  }

  async getRecentUsers(limit: number = 10): Promise<User[]> {
    try {
      const response = await apiService.get<User[]>(`${this.baseUrl}/recent`, { limit });
      return response.map(user => ({
        ...user,
        fullName: `${user.firstName} ${user.lastName}`
      }));
    } catch (error) {
      console.error('Failed to fetch recent users:', error);
      throw new Error('Failed to fetch recent users');
    }
  }

  // Email and Phone Verification
  async sendEmailVerification(id: number): Promise<void> {
    try {
      await apiService.post(`${this.baseUrl}/${id}/verify-email`);
    } catch (error) {
      console.error(`Failed to send email verification for user ${id}:`, error);
      throw new Error(`Failed to send email verification for user ${id}`);
    }
  }

  async verifyEmail(token: string): Promise<void> {
    try {
      await apiService.post(`${this.authUrl}/verify-email`, { token });
    } catch (error) {
      console.error('Failed to verify email:', error);
      throw new Error('Failed to verify email');
    }
  }

  async sendPhoneVerification(id: number): Promise<void> {
    try {
      await apiService.post(`${this.baseUrl}/${id}/verify-phone`);
    } catch (error) {
      console.error(`Failed to send phone verification for user ${id}:`, error);
      throw new Error(`Failed to send phone verification for user ${id}`);
    }
  }

  async verifyPhone(id: number, code: string): Promise<void> {
    try {
      await apiService.post(`${this.baseUrl}/${id}/verify-phone/confirm`, { code });
    } catch (error) {
      console.error(`Failed to verify phone for user ${id}:`, error);
      throw new Error(`Failed to verify phone for user ${id}`);
    }
  }

  // Two-Factor Authentication
  async enableTwoFactor(id: number): Promise<{ qrCode: string; secret: string }> {
    try {
      return await apiService.post(`${this.baseUrl}/${id}/2fa/enable`);
    } catch (error) {
      console.error(`Failed to enable 2FA for user ${id}:`, error);
      throw new Error(`Failed to enable 2FA for user ${id}`);
    }
  }

  async disableTwoFactor(id: number, code: string): Promise<void> {
    try {
      await apiService.post(`${this.baseUrl}/${id}/2fa/disable`, { code });
    } catch (error) {
      console.error(`Failed to disable 2FA for user ${id}:`, error);
      throw new Error(`Failed to disable 2FA for user ${id}`);
    }
  }

  async verifyTwoFactor(id: number, code: string): Promise<boolean> {
    try {
      const response = await apiService.post<{ valid: boolean }>(`${this.baseUrl}/${id}/2fa/verify`, { code });
      return response.valid;
    } catch (error) {
      console.error(`Failed to verify 2FA code for user ${id}:`, error);
      return false;
    }
  }

  // Authentication
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    try {
      const response = await apiService.post<LoginResponse>(`${this.authUrl}/login`, credentials);
      
      // Store tokens
      if (response.accessToken) {
        localStorage.setItem('authToken', response.accessToken);
        localStorage.setItem('refreshToken', response.refreshToken);
        localStorage.setItem('user', JSON.stringify(response.user));
      }

      return response;
    } catch (error) {
      console.error('Login failed:', error);
      throw new Error('Login failed');
    }
  }

  async logout(): Promise<void> {
    try {
      await apiService.post(`${this.authUrl}/logout`);
    } catch (error) {
      console.warn('Logout API call failed:', error);
    } finally {
      // Clear tokens regardless of API call success
      localStorage.removeItem('authToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
    }
  }

  async refreshToken(): Promise<LoginResponse> {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await apiService.post<LoginResponse>(`${this.authUrl}/refresh`, { refreshToken });
      
      // Update stored tokens
      if (response.accessToken) {
        localStorage.setItem('authToken', response.accessToken);
        localStorage.setItem('refreshToken', response.refreshToken);
        localStorage.setItem('user', JSON.stringify(response.user));
      }

      return response;
    } catch (error) {
      console.error('Token refresh failed:', error);
      // Clear tokens on refresh failure
      localStorage.removeItem('authToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
      throw new Error('Token refresh failed');
    }
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        return {
          ...user,
          fullName: `${user.firstName} ${user.lastName}`
        };
      }

      // If no stored user, try to fetch from API
      const response = await apiService.get<User>(`${this.authUrl}/me`);
      const user = {
        ...response,
        fullName: `${response.firstName} ${response.lastName}`
      };
      
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    } catch (error) {
      console.error('Failed to get current user:', error);
      return null;
    }
  }

  // Bulk Operations
  async bulkActivateUsers(userIds: number[]): Promise<{ success: number; failed: number; errors: string[] }> {
    try {
      return await apiService.post<{ success: number; failed: number; errors: string[] }>(`${this.baseUrl}/bulk/activate`, { userIds });
    } catch (error) {
      console.error('Failed to bulk activate users:', error);
      throw new Error('Failed to bulk activate users');
    }
  }

  async bulkDeactivateUsers(userIds: number[], reason?: string): Promise<{ success: number; failed: number; errors: string[] }> {
    try {
      return await apiService.post<{ success: number; failed: number; errors: string[] }>(`${this.baseUrl}/bulk/deactivate`, { userIds, reason });
    } catch (error) {
      console.error('Failed to bulk deactivate users:', error);
      throw new Error('Failed to bulk deactivate users');
    }
  }

  async bulkDeleteUsers(userIds: number[]): Promise<{ success: number; failed: number; errors: string[] }> {
    try {
      return await apiService.post<{ success: number; failed: number; errors: string[] }>(`${this.baseUrl}/bulk/delete`, { userIds });
    } catch (error) {
      console.error('Failed to bulk delete users:', error);
      throw new Error('Failed to bulk delete users');
    }
  }

  async bulkAssignRoles(userIds: number[], roleIds: number[]): Promise<{ success: number; failed: number; errors: string[] }> {
    try {
      return await apiService.post<{ success: number; failed: number; errors: string[] }>(`${this.baseUrl}/bulk/assign-roles`, { userIds, roleIds });
    } catch (error) {
      console.error('Failed to bulk assign roles:', error);
      throw new Error('Failed to bulk assign roles');
    }
  }

  // User Activity and Audit Log
  async getUserActivity(id: number, params?: { fromDate?: string; toDate?: string; action?: string; page?: number; size?: number }): Promise<UserActivity[]> {
    try {
      return await apiService.get<UserActivity[]>(`${this.baseUrl}/${id}/activity`, params);
    } catch (error) {
      console.error(`Failed to fetch activity for user ${id}:`, error);
      throw new Error(`Failed to fetch activity for user ${id}`);
    }
  }

  async getUserAuditLog(id: number, params?: { fromDate?: string; toDate?: string; page?: number; size?: number }): Promise<UserAuditLog[]> {
    try {
      return await apiService.get<UserAuditLog[]>(`${this.baseUrl}/${id}/audit`, params);
    } catch (error) {
      console.error(`Failed to fetch audit log for user ${id}:`, error);
      throw new Error(`Failed to fetch audit log for user ${id}`);
    }
  }

  // Export and Import
  async exportUsers(filters?: UserSearchParams): Promise<Blob> {
    try {
      const response = await apiService.getBlob(`${this.baseUrl}/export`, filters);
      return response;
    } catch (error) {
      console.error('Failed to export users:', error);
      throw new Error('Failed to export users');
    }
  }

  async importUsers(file: File): Promise<{ success: number; failed: number; errors: string[] }> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      return await apiService.postFile<{ success: number; failed: number; errors: string[] }>(`${this.baseUrl}/import`, formData);
    } catch (error) {
      console.error('Failed to import users:', error);
      throw new Error('Failed to import users');
    }
  }

  // Advanced User Management
  async getActiveSessionsCount(id: number): Promise<number> {
    try {
      const response = await apiService.get<{ count: number }>(`${this.baseUrl}/${id}/sessions/count`);
      return response.count;
    } catch (error) {
      console.error(`Failed to get session count for user ${id}:`, error);
      return 0;
    }
  }

  async revokeAllSessions(id: number): Promise<void> {
    try {
      await apiService.post(`${this.baseUrl}/${id}/sessions/revoke-all`);
    } catch (error) {
      console.error(`Failed to revoke sessions for user ${id}:`, error);
      throw new Error(`Failed to revoke sessions for user ${id}`);
    }
  }

  async impersonateUser(id: number): Promise<{ impersonationToken: string; originalUser: User }> {
    try {
      return await apiService.post<{ impersonationToken: string; originalUser: User }>(`${this.baseUrl}/${id}/impersonate`);
    } catch (error) {
      console.error(`Failed to impersonate user ${id}:`, error);
      throw new Error(`Failed to impersonate user ${id}`);
    }
  }

  async stopImpersonation(): Promise<void> {
    try {
      await apiService.post(`${this.authUrl}/stop-impersonation`);
    } catch (error) {
      console.error('Failed to stop impersonation:', error);
      throw new Error('Failed to stop impersonation');
    }
  }

  // Health check
  async healthCheck(): Promise<boolean> {
    return await apiService.healthCheck('user-service');
  }
}

// Role Service Class
export class RoleService {
  private readonly baseUrl = '/api/v1/roles';

  async getAllRoles(): Promise<Role[]> {
    try {
      return await apiService.get<Role[]>(this.baseUrl);
    } catch (error) {
      console.warn('API not available, using mock roles for development:', error);
      
      // Fallback to mock roles when API is not available
      const mockRoles: Role[] = [
        {
          id: 1,
          roleName: 'superadmin',
          displayName: 'Uhuru Superadmin',
          description: 'Full system access and administration',
          permissions: [],
          roleType: RoleType.SYSTEM_ADMIN,
          systemRole: true,
          active: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 2,
          roleName: 'admin',
          displayName: 'Administrator',
          description: 'Administrative access to platform features',
          permissions: [],
          roleType: RoleType.SYSTEM_ADMIN,
          systemRole: true,
          active: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 3,
          roleName: 'user',
          displayName: 'Regular User',
          description: 'Standard user access',
          permissions: [],
          roleType: RoleType.SYSTEM_OPERATOR,
          systemRole: true,
          active: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 4,
          roleName: 'partner',
          displayName: 'Partner',
          description: 'Partner user with product management access',
          permissions: [],
          roleType: RoleType.PARTNER_USER,
          systemRole: true,
          active: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 5,
          roleName: 'agent',
          displayName: 'Agent',
          description: 'Agent user with booking management access',
          permissions: [],
          roleType: RoleType.FIELD_AGENT,
          systemRole: true,
          active: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 6,
          roleName: 'operator',
          displayName: 'System Operator',
          description: 'System operators with comprehensive visibility and dashboard access',
          permissions: [],
          roleType: RoleType.SYSTEM_OPERATOR,
          systemRole: true,
          active: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 7,
          roleName: 'field_staff',
          displayName: 'Field Staff',
          description: 'Field workers with mobile/remote access and limited permissions',
          permissions: [],
          roleType: RoleType.FIELD_STAFF,
          systemRole: true,
          active: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];
      
      console.log('✅ Loaded mock roles for development:', mockRoles.map(r => r.displayName));
      return mockRoles;
    }
  }

  async getRoleById(id: number): Promise<Role> {
    try {
      return await apiService.get<Role>(`${this.baseUrl}/${id}`);
    } catch (error) {
      console.error(`Failed to fetch role ${id}:`, error);
      throw new Error(`Failed to fetch role ${id}`);
    }
  }

  async createRole(role: Omit<Role, 'id' | 'createdAt' | 'updatedAt'>): Promise<Role> {
    try {
      return await apiService.post<Role>(this.baseUrl, role);
    } catch (error) {
      console.error('Failed to create role:', error);
      throw new Error('Failed to create role');
    }
  }

  async updateRole(id: number, role: Partial<Role>): Promise<Role> {
    try {
      return await apiService.put<Role>(`${this.baseUrl}/${id}`, role);
    } catch (error) {
      console.error(`Failed to update role ${id}:`, error);
      throw new Error(`Failed to update role ${id}`);
    }
  }

  async deleteRole(id: number): Promise<void> {
    try {
      await apiService.delete(`${this.baseUrl}/${id}`);
    } catch (error) {
      console.error(`Failed to delete role ${id}:`, error);
      throw new Error(`Failed to delete role ${id}`);
    }
  }
}

// Permission Service Class
export class PermissionService {
  private readonly baseUrl = '/api/v1/permissions';

  async getAllPermissions(): Promise<Permission[]> {
    try {
      return await apiService.get<Permission[]>(this.baseUrl);
    } catch (error) {
      console.error('Failed to fetch permissions:', error);
      throw new Error('Failed to fetch permissions');
    }
  }

  async getPermissionById(id: number): Promise<Permission> {
    try {
      return await apiService.get<Permission>(`${this.baseUrl}/${id}`);
    } catch (error) {
      console.error(`Failed to fetch permission ${id}:`, error);
      throw new Error(`Failed to fetch permission ${id}`);
    }
  }

  async createPermission(permission: Omit<Permission, 'id' | 'createdAt' | 'updatedAt'>): Promise<Permission> {
    try {
      return await apiService.post<Permission>(this.baseUrl, permission);
    } catch (error) {
      console.error('Failed to create permission:', error);
      throw new Error('Failed to create permission');
    }
  }

  async updatePermission(id: number, permission: Partial<Permission>): Promise<Permission> {
    try {
      return await apiService.put<Permission>(`${this.baseUrl}/${id}`, permission);
    } catch (error) {
      console.error(`Failed to update permission ${id}:`, error);
      throw new Error(`Failed to update permission ${id}`);
    }
  }

  async deletePermission(id: number): Promise<void> {
    try {
      await apiService.delete(`${this.baseUrl}/${id}`);
    } catch (error) {
      console.error(`Failed to delete permission ${id}:`, error);
      throw new Error(`Failed to delete permission ${id}`);
    }
  }
}

// Export singleton instances
export const userService = new UserService();
export const roleService = new RoleService();
export const permissionService = new PermissionService();