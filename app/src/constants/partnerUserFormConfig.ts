// Partner User form configuration following DRY principles

// Role options for partner users
export const PARTNER_USER_ROLES = [
  { value: 'ADMIN', label: 'Admin' },
  { value: 'USER', label: 'User' },
  { value: 'VIEWER', label: 'Viewer' }
] as const

// Status options for partner users
export const PARTNER_USER_STATUSES = [
  { value: 'ACTIVE', label: 'Active' },
  { value: 'INACTIVE', label: 'Inactive' },
  { value: 'PENDING', label: 'Pending' }
] as const

// Form field configuration
export const PARTNER_USER_FORM_FIELDS = {
  firstName: {
    name: 'firstName',
    label: 'First Name',
    type: 'text',
    required: true,
    placeholder: 'First Name'
  },
  lastName: {
    name: 'lastName',
    label: 'Last Name',
    type: 'text',
    required: true,
    placeholder: 'Last Name'
  },
  email: {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    required: true,
    placeholder: 'Email Address'
  },
  phone: {
    name: 'phone',
    label: 'Contact Number',
    type: 'tel',
    placeholder: 'Contact Number'
  },
  role: {
    name: 'role',
    label: 'Role',
    type: 'select',
    options: PARTNER_USER_ROLES,
    defaultValue: 'USER'
  },
  status: {
    name: 'status',
    label: 'Status',
    type: 'select',
    options: PARTNER_USER_STATUSES,
    defaultValue: 'ACTIVE'
  }
} as const

export const PARTNER_USER_FORM_CONFIG = {
  fields: PARTNER_USER_FORM_FIELDS,
  layout: {
    columns: 2,
    fullWidthFields: []
  }
} as const
