export const RESOURCE_FORM_CONFIG = {
  fields: {
    type: {
      options: [
        { value: 'VEHICLE', label: 'Vehicle' },
        { value: 'EQUIPMENT', label: 'Equipment' },
        { value: 'FACILITY', label: 'Facility' },
        { value: 'OTHER', label: 'Other' }
      ],
      required: true
    },
    status: {
      options: [
        { value: 'AVAILABLE', label: 'Available' },
        { value: 'IN_USE', label: 'In Use' },
        { value: 'MAINTENANCE', label: 'Under Maintenance' },
        { value: 'RETIRED', label: 'Retired' }
      ],
      required: true
    }
  }
}