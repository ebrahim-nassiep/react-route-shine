// User form configuration constants following DRY principles

export const USER_ROLES = [
  { value: 'super_admin', label: 'Super Admin' },
  { value: 'admin', label: 'Admin' },
  { value: 'manager', label: 'Manager' },
  { value: 'operations', label: 'Operations' },
  { value: 'sales', label: 'Sales' },
  { value: 'field', label: 'Field Agent' },
  { value: 'partner', label: 'Partner User' }
] as const

export const USER_TITLES = [
  { value: 'mr', label: 'Mr' },
  { value: 'mrs', label: 'Mrs' },
  { value: 'ms', label: 'Ms' },
  { value: 'dr', label: 'Dr' },
  { value: 'prof', label: 'Prof' }
] as const

export const HOME_LANGUAGES = [
  { value: 'english', label: 'English' },
  { value: 'afrikaans', label: 'Afrikaans' },
  { value: 'zulu', label: 'Zulu' },
  { value: 'xhosa', label: 'Xhosa' },
  { value: 'sotho', label: 'Sotho' },
  { value: 'tswana', label: 'Tswana' },
  { value: 'pedi', label: 'Pedi' },
  { value: 'venda', label: 'Venda' },
  { value: 'tsonga', label: 'Tsonga' },
  { value: 'ndebele', label: 'Ndebele' },
  { value: 'swati', label: 'Swati' }
] as const

export const COUNTRIES = [
  { value: 'south_africa', label: 'South Africa' },
  { value: 'united_states', label: 'United States' },
  { value: 'united_kingdom', label: 'United Kingdom' },
  { value: 'germany', label: 'Germany' },
  { value: 'france', label: 'France' },
  { value: 'australia', label: 'Australia' },
  { value: 'canada', label: 'Canada' },
  { value: 'netherlands', label: 'Netherlands' },
  { value: 'italy', label: 'Italy' },
  { value: 'spain', label: 'Spain' },
  { value: 'brazil', label: 'Brazil' },
  { value: 'india', label: 'India' },
  { value: 'china', label: 'China' },
  { value: 'japan', label: 'Japan' },
  { value: 'south_korea', label: 'South Korea' },
  { value: 'singapore', label: 'Singapore' },
  { value: 'united_arab_emirates', label: 'United Arab Emirates' },
  { value: 'kenya', label: 'Kenya' },
  { value: 'nigeria', label: 'Nigeria' },
  { value: 'egypt', label: 'Egypt' },
  { value: 'morocco', label: 'Morocco' },
  { value: 'tanzania', label: 'Tanzania' },
  { value: 'botswana', label: 'Botswana' },
  { value: 'namibia', label: 'Namibia' },
  { value: 'zimbabwe', label: 'Zimbabwe' },
  { value: 'zambia', label: 'Zambia' },
  { value: 'malawi', label: 'Malawi' },
  { value: 'mozambique', label: 'Mozambique' },
  { value: 'eswatini', label: 'Eswatini' },
  { value: 'lesotho', label: 'Lesotho' },
  { value: 'uganda', label: 'Uganda' },
  { value: 'rwanda', label: 'Rwanda' },
  { value: 'burundi', label: 'Burundi' },
  { value: 'ethiopia', label: 'Ethiopia' },
  { value: 'ghana', label: 'Ghana' },
  { value: 'senegal', label: 'Senegal' },
  { value: 'ivory_coast', label: 'Ivory Coast' },
  { value: 'cameroon', label: 'Cameroon' },
  { value: 'angola', label: 'Angola' },
  { value: 'democratic_republic_congo', label: 'Democratic Republic of Congo' },
  { value: 'madagascar', label: 'Madagascar' },
  { value: 'mauritius', label: 'Mauritius' },
  { value: 'seychelles', label: 'Seychelles' },
  { value: 'other', label: 'Other' }
] as const

export const USER_STATUSES = [
  { value: 'Active', label: 'Active', color: 'green' },
  { value: 'Inactive', label: 'Inactive', color: 'gray' },
  { value: 'Suspended', label: 'Suspended', color: 'red' }
] as const

// Form field configuration
export const USER_FORM_FIELDS = {
  role: {
    name: 'role',
    label: 'Role',
    type: 'select',
    required: true,
    options: USER_ROLES
  },
  email: {
    name: 'email',
    label: 'Email address',
    type: 'email',
    required: true,
    placeholder: 'Email address'
  },
  mobileNumber: {
    name: 'mobileNumber',
    label: 'Mobile number',
    type: 'tel',
    placeholder: 'Mobile number'
  },
  title: {
    name: 'title',
    label: 'Title',
    type: 'select',
    options: USER_TITLES
  },
  firstName: {
    name: 'firstName',
    label: 'First name',
    type: 'text',
    required: true,
    placeholder: 'First name'
  },
  lastName: {
    name: 'lastName',
    label: 'Surname',
    type: 'text',
    required: true,
    placeholder: 'Surname'
  },
  dateOfBirth: {
    name: 'dateOfBirth',
    label: 'Date of birth',
    type: 'date'
  },
  placeOfBirth: {
    name: 'placeOfBirth',
    label: 'Place of birth',
    type: 'text',
    placeholder: 'Place of birth'
  },
  homeLanguage: {
    name: 'homeLanguage',
    label: 'Home language',
    type: 'select',
    options: HOME_LANGUAGES
  },
  idNumber: {
    name: 'idNumber',
    label: 'ID number',
    type: 'text',
    placeholder: 'ID number'
  },
  passportNumber: {
    name: 'passportNumber',
    label: 'Passport number',
    type: 'text',
    placeholder: 'Passport number'
  },
  taxReferenceNumber: {
    name: 'taxReferenceNumber',
    label: 'Tax reference number',
    type: 'text',
    placeholder: 'Tax reference number'
  },
  taxOffice: {
    name: 'taxOffice',
    label: 'Tax office',
    type: 'text',
    placeholder: 'Tax office'
  },
  race: {
    name: 'race',
    label: 'Race (EE purposes)',
    type: 'text',
    placeholder: 'Race'
  },
  nationality: {
    name: 'nationality',
    label: 'Nationality',
    type: 'select',
    options: COUNTRIES
  },
  password: {
    name: 'password',
    label: 'Password',
    type: 'password',
    required: true,
    placeholder: 'Password',
    showOnlyForNew: true
  }
} as const

export const USER_FORM_CONFIG = {
  fields: USER_FORM_FIELDS,
  layout: {
    columns: 2,
    fullWidthFields: ['password']
  }
} as const
