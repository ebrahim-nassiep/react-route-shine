// Operator form configuration following DRY principles

// Payment type options
export const PAYMENT_TYPES = [
  { value: 'PREPAID', label: 'Prepaid' },
  { value: 'ACCOUNT', label: 'Account' }
] as const

// Country options (common African countries for tourism)
export const COUNTRIES = [
  { value: 'Kenya', label: 'Kenya' },
  { value: 'Tanzania', label: 'Tanzania' },
  { value: 'Uganda', label: 'Uganda' },
  { value: 'Rwanda', label: 'Rwanda' },
  { value: 'South Africa', label: 'South Africa' },
  { value: 'Botswana', label: 'Botswana' },
  { value: 'Namibia', label: 'Namibia' },
  { value: 'Zimbabwe', label: 'Zimbabwe' },
  { value: 'Zambia', label: 'Zambia' },
  { value: 'Ethiopia', label: 'Ethiopia' },
  { value: 'Morocco', label: 'Morocco' },
  { value: 'Egypt', label: 'Egypt' }
] as const

// Cities options (major tourism cities in Africa)
export const CITIES = [
  // Kenya
  { value: 'Nairobi', label: 'Nairobi' },
  { value: 'Mombasa', label: 'Mombasa' },
  { value: 'Kisumu', label: 'Kisumu' },
  { value: 'Nakuru', label: 'Nakuru' },
  { value: 'Eldoret', label: 'Eldoret' },
  // Tanzania
  { value: 'Dar es Salaam', label: 'Dar es Salaam' },
  { value: 'Arusha', label: 'Arusha' },
  { value: 'Mwanza', label: 'Mwanza' },
  { value: 'Dodoma', label: 'Dodoma' },
  { value: 'Zanzibar', label: 'Zanzibar' },
  // Uganda
  { value: 'Kampala', label: 'Kampala' },
  { value: 'Entebbe', label: 'Entebbe' },
  { value: 'Jinja', label: 'Jinja' },
  { value: 'Mbarara', label: 'Mbarara' },
  // Rwanda
  { value: 'Kigali', label: 'Kigali' },
  { value: 'Butare', label: 'Butare' },
  { value: 'Gisenyi', label: 'Gisenyi' },
  // South Africa
  { value: 'Cape Town', label: 'Cape Town' },
  { value: 'Johannesburg', label: 'Johannesburg' },
  { value: 'Durban', label: 'Durban' },
  { value: 'Pretoria', label: 'Pretoria' },
  { value: 'Port Elizabeth', label: 'Port Elizabeth' },
  // Other countries
  { value: 'Gaborone', label: 'Gaborone' },
  { value: 'Windhoek', label: 'Windhoek' },
  { value: 'Harare', label: 'Harare' },
  { value: 'Lusaka', label: 'Lusaka' },
  { value: 'Addis Ababa', label: 'Addis Ababa' },
  { value: 'Casablanca', label: 'Casablanca' },
  { value: 'Cairo', label: 'Cairo' }
] as const

// Form field configuration
export const OPERATOR_FORM_FIELDS = {
  // Basic Information
  operatorName: {
    name: 'operatorName',
    label: 'Operator Name',
    type: 'text',
    required: true,
    placeholder: 'Operator Name'
  },
  email: {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    required: true,
    placeholder: 'Email Address'
  },
  contactNumber: {
    name: 'contactNumber',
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
  
  // Address Information
  country: {
    name: 'country',
    label: 'Country',
    type: 'select',
    options: COUNTRIES,
    placeholder: 'Select Country'
  },
  city: {
    name: 'city',
    label: 'City',
    type: 'select',
    options: CITIES,
    placeholder: 'Select City'
  },
  postalAddress: {
    name: 'postalAddress',
    label: 'Postal Address',
    type: 'textarea',
    placeholder: 'Postal Address'
  },
  officeAddress: {
    name: 'officeAddress',
    label: 'Office Address',
    type: 'textarea',
    placeholder: 'Office Address'
  },
  
  // Financial Details
  vatNumber: {
    name: 'vatNumber',
    label: 'VAT Number',
    type: 'text',
    placeholder: 'VAT Number'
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
  
  // Cities of Operation
  citiesOfOperation: {
    name: 'citiesOfOperation',
    label: 'Cities of Operation',
    type: 'multiselect',
    options: CITIES,
    placeholder: 'Select cities of operation'
  }
} as const

export const OPERATOR_FORM_CONFIG = {
  fields: OPERATOR_FORM_FIELDS,
  sections: {
    basic: {
      title: 'Basic Details',
      fields: ['operatorName', 'email', 'contactNumber', 'contactPerson']
    },
    address: {
      title: 'Address Information',
      fields: ['country', 'city', 'postalAddress', 'officeAddress']
    },
    financial: {
      title: 'Financial Details',
      fields: ['vatNumber', 'accountUser', 'paymentType', 'receiveBookingConfirmation']
    },
    operations: {
      title: 'Cities of Operation',
      fields: ['citiesOfOperation']
    }
  },
  layout: {
    columns: 2,
    fullWidthFields: ['postalAddress', 'officeAddress', 'paymentType', 'receiveBookingConfirmation', 'citiesOfOperation']
  }
} as const
