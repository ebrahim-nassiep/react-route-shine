// Agent form configuration constants following DRY principles

export const AGENT_STATUSES = [
  { value: 'ACTIVE', label: 'Active', color: 'green' },
  { value: 'INACTIVE', label: 'Inactive', color: 'red' },
  { value: 'PENDING', label: 'Pending', color: 'yellow' }
] as const

// Form field configuration
export const AGENT_FORM_FIELDS = {
  agentName: {
    name: 'agentName',
    label: 'Agent Name',
    type: 'text',
    required: true,
    placeholder: 'Agent Name'
  },
  firstName: {
    name: 'firstName',
    label: 'First name',
    type: 'text',
    required: true,
    placeholder: 'First name'
  },
  surname: {
    name: 'surname',
    label: 'Surname',
    type: 'text',
    required: true,
    placeholder: 'Surname'
  },
  email: {
    name: 'email',
    label: 'Email',
    type: 'email',
    required: true,
    placeholder: 'Email'
  },
  contactNumber: {
    name: 'contactNumber',
    label: 'Contact Number',
    type: 'tel',
    placeholder: 'Contact Number'
  },
  partnerId: {
    name: 'partnerId',
    label: 'Partner',
    type: 'select',
    required: true,
    placeholder: 'Select Partner'
  },
  status: {
    name: 'status',
    label: 'Status',
    type: 'select',
    options: AGENT_STATUSES,
    defaultValue: 'ACTIVE'
  }
} as const

export const AGENT_FORM_CONFIG = {
  fields: AGENT_FORM_FIELDS,
  layout: {
    columns: 2,
    fullWidthFields: ['email']
  }
} as const
