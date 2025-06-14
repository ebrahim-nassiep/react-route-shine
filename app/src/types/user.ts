// User and Role Management Types for Uhuru Partner Portal

export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: UserRole[];
  status: UserStatus;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
  enabled: boolean;
  emailVerified: boolean;
  attributes?: Record<string, any>;
}

export interface UserRole {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  type: RoleType;
}

export interface Permission {
  id: string;
  name: string;
  description: string;
  resource: string;
  action: string;
}

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  PENDING = 'pending',
  SUSPENDED = 'suspended'
}

export enum RoleType {
  PARTNER = 'partner',
  AGENT = 'agent',
  OPERATIONS = 'operations',
  SUPERADMIN = 'superadmin',
  SYSTEM_USER = 'system_user',
  FIELD_STAFF = 'field_staff'
}

// Role definitions based on Uhuru hierarchy
export const SYSTEM_ROLES = {
  SUPERADMIN: 'superadmin',
  ADMIN: 'admin',
  AGENT: 'agent',
  OPERATOR: 'operator',
  FIELD_STAFF: 'field_staff',
  PARTNER_USER: 'partner_user',
  PARTNER_API_USER: 'partner_api_user'
} as const;

export const ROLE_DEFINITIONS: Record<string, { name: string; description: string; type: RoleType }> = {
  [SYSTEM_ROLES.SUPERADMIN]: {
    name: 'Uhuru Superadmin',
    description: 'Full system access and administration',
    type: RoleType.SUPERADMIN
  },
  [SYSTEM_ROLES.ADMIN]: {
    name: 'Administrator',
    description: 'Administrative access to platform features',
    type: RoleType.OPERATIONS
  },
  [SYSTEM_ROLES.AGENT]: {
    name: 'Field Agent',
    description: 'Field staff and sales agents',
    type: RoleType.AGENT
  },
  [SYSTEM_ROLES.OPERATOR]: {
    name: 'System Operator',
    description: 'System operators with comprehensive visibility and monitoring access',
    type: RoleType.OPERATIONS
  },
  [SYSTEM_ROLES.FIELD_STAFF]: {
    name: 'Field Staff',
    description: 'Field workers with mobile access for on-site operations',
    type: RoleType.FIELD_STAFF
  },
  [SYSTEM_ROLES.PARTNER_USER]: {
    name: 'Partner User',
    description: 'Tourism business partners',
    type: RoleType.PARTNER
  },
  [SYSTEM_ROLES.PARTNER_API_USER]: {
    name: 'Partner API User',
    description: 'API access for partner integrations',
    type: RoleType.PARTNER
  }
};

export const ROLE_GROUPS = {
  Partners: [SYSTEM_ROLES.PARTNER_USER, SYSTEM_ROLES.PARTNER_API_USER],
  Agents: [SYSTEM_ROLES.AGENT],
  'Field Staff': [SYSTEM_ROLES.FIELD_STAFF],
  Operations: [SYSTEM_ROLES.OPERATOR, SYSTEM_ROLES.ADMIN],
  'Uhuru Superadmins': [SYSTEM_ROLES.SUPERADMIN],
  'System Users': [SYSTEM_ROLES.PARTNER_API_USER]
};

// User filters interface
export interface UserFilters {
  role?: string;
  status?: UserStatus;
  search?: string;
  dateRange?: {
    start: string;
    end: string;
  };
}

// User creation/update interfaces
export interface CreateUserRequest {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  enabled?: boolean;
  emailVerified?: boolean;
  attributes?: Record<string, any>;
  temporaryPassword?: string;
}

export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  enabled?: boolean;
  emailVerified?: boolean;
  attributes?: Record<string, any>;
}

// Utility functions
export const getUserDisplayName = (user: User): string => {
  if (user.firstName && user.lastName) {
    return `${user.firstName} ${user.lastName}`;
  }
  return user.username || user.email;
};

export const getUserStatusFromKeycloak = (user: User): UserStatus => {
  if (!user.enabled) return UserStatus.SUSPENDED;
  if (!user.emailVerified) return UserStatus.PENDING;
  return UserStatus.ACTIVE;
};

export const getRoleDefinition = (roleName: string) => {
  return ROLE_DEFINITIONS[roleName] || {
    name: roleName,
    description: 'Custom role',
    type: RoleType.SYSTEM_USER
  };
};


// Extended types for user service integration
export interface UserServiceUser extends User {
  fullName?: string;
  phoneNumber?: string;
  profilePicture?: string;
  twoFactorEnabled?: boolean;
  phoneVerified?: boolean;
  partnerId?: number;
  partnerName?: string;
}

export interface UserSearchFilters extends UserFilters {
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
  newUsersThisMonth: number;
}

// Operator status for dashboard visibility
export interface OperatorStatus {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  status: 'online' | 'offline' | 'away';
  lastSeen: string;
  currentLocation?: string;
  activeSession?: boolean;
}

// User statistics for dashboard
export interface UserStatistics {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  suspendedUsers: number;
  pendingVerification: number;
  newUsersThisMonth: number;
  lastLoginToday: number;
  usersByRole: { [roleName: string]: number };
  usersByPartner: { [partnerName: string]: number };
  operatorsOnline: number;
  fieldStaffActive: number;
}
