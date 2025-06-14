// Partner form configuration following DRY principles

// Payment type options
export const PAYMENT_TYPES = [
  { value: 'PREPAID', label: 'Prepaid' },
  { value: 'ACCOUNT', label: 'Account' }
] as const

// Sector options for partners
export const PARTNER_SECTORS = [
  { value: 'Tourism', label: 'Tourism' },
  { value: 'Tour Operator', label: 'Tour Operator' },
  { value: 'Travel Agent', label: 'Travel Agent' },
  { value: 'Safari Operator', label: 'Safari Operator' },
  { value: 'Adventure Tours', label: 'Adventure Tours' },
  { value: 'Hospitality', label: 'Hospitality' },
  { value: 'Hotel', label: 'Hotel' },
  { value: 'Lodge', label: 'Lodge' },
  { value: 'Accommodation', label: 'Accommodation' },
  { value: 'Transport', label: 'Transport' },
  { value: 'Car Rental', label: 'Car Rental' },
  { value: 'Airlines', label: 'Airlines' },
  { value: 'Booking Agent', label: 'Booking Agent' },
  { value: 'Supplier', label: 'Supplier' },
  { value: 'General', label: 'General' }
] as const

// Form field configuration
export const PARTNER_FORM_FIELDS = {
  // Basic Information
  name: {
    name: 'name',
    label: 'Partner Name',
    type: 'text',
    required: true,
    placeholder: 'Partner Name'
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
  contactPerson: {
    name: 'contactPerson',
    label: 'Contact Person',
    type: 'text',
    placeholder: 'Contact Person'
  },
  
  // Partner Details
  partOfGroup: {
    name: 'partOfGroup',
    label: 'Part of Group',
    type: 'text',
    placeholder: 'Group name if applicable'
  },
  sector: {
    name: 'sector',
    label: 'Sector',
    type: 'select',
    options: PARTNER_SECTORS,
    placeholder: 'Select Sector'
  },
  businessRegistrationNumber: {
    name: 'businessRegistrationNumber',
    label: 'Business Registration Number',
    type: 'text',
    placeholder: 'Business Registration Number'
  },
  website: {
    name: 'website',
    label: 'Website',
    type: 'url',
    placeholder: 'https://example.com'
  },
  address: {
    name: 'address',
    label: 'Address',
    type: 'textarea',
    placeholder: 'Business Address'
  },
  
  // Financial Details
  vatNumber: {
    name: 'vatNumber',
    label: 'VAT Number',
    type: 'text',
    placeholder: 'VAT Number'
  },
  partnerRate: {
    name: 'partnerRate',
    label: 'Partner Rate (%)',
    type: 'number',
    placeholder: 'Partner Rate',
    min: '0',
    max: '100',
    step: '0.01'
  },
  accountingNumber: {
    name: 'accountingNumber',
    label: 'Accounting Number',
    type: 'text',
    placeholder: 'Accounting Number'
  },
  accountUser: {
    name: 'accountUser',
    label: 'Account User',
    type: 'text',
    placeholder: 'Account User'
  },
  paymentType: {
    name: 'paymentType',
    label: 'Payment Type',
    type: 'radio',
    options: PAYMENT_TYPES,
    defaultValue: 'PREPAID'
  },
  receiveBookingConfirmation: {
    name: 'receiveBookingConfirmation',
    label: 'Receive Booking Confirmation',
    type: 'checkbox'
  },
  
  // Legacy fields
  description: {
    name: 'description',
    label: 'Description',
    type: 'textarea',
    placeholder: 'Partner Description'
  }
} as const

export const PARTNER_FORM_CONFIG = {
  fields: PARTNER_FORM_FIELDS,
  sections: {
    basic: {
      title: 'Basic Information',
      fields: ['name', 'email', 'phone', 'contactPerson']
    },
    details: {
      title: 'Partner Details',
      fields: ['partOfGroup', 'sector', 'businessRegistrationNumber', 'website', 'address']
    },
    financial: {
      title: 'Financial Details',
      fields: ['vatNumber', 'partnerRate', 'accountingNumber', 'accountUser', 'paymentType', 'receiveBookingConfirmation']
    }
  },
  layout: {
    columns: 2,
    fullWidthFields: ['address', 'description', 'paymentType', 'receiveBookingConfirmation']
  }
} as const
