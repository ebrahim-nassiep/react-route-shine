import { useToast } from '@/context/ToastContext'

// Common toast messages and utilities
export const useToastMessages = () => {
  const toast = useToast()

  return {
    // Authentication messages
    auth: {
      loginSuccess: (name: string) => toast.success(`Welcome back, ${name}!`),
      loginError: (message?: string) => toast.error(message || 'Invalid email or password'),
      logoutSuccess: () => toast.info('You have been signed out successfully'),
      sessionExpired: () => toast.warning('Your session has expired. Please sign in again.'),
    },

    // User management messages
    user: {
      createSuccess: (name: string) => toast.success(`User ${name} created successfully!`),
      createError: (message?: string) => toast.error(message || 'Failed to create user. Please try again.'),
      updateSuccess: (name: string) => toast.success(`User ${name} updated successfully!`),
      updateError: (message?: string) => toast.error(message || 'Failed to update user. Please try again.'),
      deleteSuccess: (name: string) => toast.success(`${name} has been deleted successfully`),
      deleteError: (name: string, message?: string) => toast.error(message || `Failed to delete ${name}. Please try again.`),
      loadError: () => toast.error('Failed to load users. Please try again.'),
      searchError: () => toast.error('Search failed. Please try again.'),
      refreshed: () => toast.info('User list refreshed'),
    },

    // General API messages
    api: {
      networkError: () => toast.error('Network error. Please check your connection and try again.'),
      serverError: () => toast.error('Server error. Please try again later.'),
      unauthorized: () => toast.error('You are not authorized to perform this action.'),
      forbidden: () => toast.error('Access denied. You do not have permission to perform this action.'),
      notFound: () => toast.error('The requested resource was not found.'),
      timeout: () => toast.error('Request timed out. Please try again.'),
    },

    // Form validation messages
    form: {
      validationError: (field?: string) => toast.error(field ? `Please check the ${field} field` : 'Please check the form for errors'),
      requiredFields: () => toast.warning('Please fill in all required fields'),
      invalidEmail: () => toast.error('Please enter a valid email address'),
      passwordMismatch: () => toast.error('Passwords do not match'),
      weakPassword: () => toast.warning('Password should be at least 8 characters long'),
    },

    // File operations
    file: {
      uploadSuccess: (filename: string) => toast.success(`${filename} uploaded successfully`),
      uploadError: (filename?: string) => toast.error(filename ? `Failed to upload ${filename}` : 'File upload failed'),
      downloadSuccess: (filename: string) => toast.success(`${filename} downloaded successfully`),
      downloadError: () => toast.error('Download failed. Please try again.'),
      exportSuccess: (type: string) => toast.success(`${type} exported successfully`),
      exportError: () => toast.error('Export failed. Please try again.'),
    },

    // Data operations
    data: {
      saveSuccess: () => toast.success('Changes saved successfully'),
      saveError: () => toast.error('Failed to save changes. Please try again.'),
      loadSuccess: () => toast.success('Data loaded successfully'),
      loadError: () => toast.error('Failed to load data. Please try again.'),
      syncSuccess: () => toast.success('Data synchronized successfully'),
      syncError: () => toast.error('Synchronization failed. Please try again.'),
    },

    // System messages
    system: {
      maintenanceMode: () => toast.warning('System is in maintenance mode. Some features may be unavailable.'),
      updateAvailable: () => toast.info('A new version is available. Please refresh the page.'),
      connectionLost: () => toast.error('Connection lost. Please check your internet connection.'),
      connectionRestored: () => toast.success('Connection restored'),
      featureUnavailable: () => toast.info('This feature is currently unavailable'),
    },

    // Custom messages
    custom: {
      success: (message: string) => toast.success(message),
      error: (message: string) => toast.error(message),
      warning: (message: string) => toast.warning(message),
      info: (message: string) => toast.info(message),
      loading: (message: string) => toast.loading(message),
      promise: <T>(
        promise: Promise<T>,
        messages: {
          loading: string
          success: string | ((data: T) => string)
          error: string | ((error: any) => string)
        }
      ) => toast.promise(promise, messages),
    },
  }
}

// Standalone utility functions for use outside of React components
export const createToastMessage = (type: 'success' | 'error' | 'warning' | 'info', message: string) => {
  return { type, message }
}

// Common error handler for API calls
export const handleApiError = (error: any, toast: ReturnType<typeof useToast>) => {
  if (error.response) {
    const status = error.response.status
    switch (status) {
      case 400:
        toast.error('Bad request. Please check your input.')
        break
      case 401:
        toast.error('You are not authorized. Please sign in again.')
        break
      case 403:
        toast.error('Access denied. You do not have permission.')
        break
      case 404:
        toast.error('The requested resource was not found.')
        break
      case 422:
        toast.error('Validation error. Please check your input.')
        break
      case 429:
        toast.error('Too many requests. Please try again later.')
        break
      case 500:
        toast.error('Server error. Please try again later.')
        break
      case 503:
        toast.error('Service unavailable. Please try again later.')
        break
      default:
        toast.error('An unexpected error occurred. Please try again.')
    }
  } else if (error.request) {
    toast.error('Network error. Please check your connection.')
  } else {
    toast.error('An unexpected error occurred. Please try again.')
  }
}

// Validation helpers
export const validateAndToast = (
  value: any,
  validator: (value: any) => boolean,
  errorMessage: string,
  toast: ReturnType<typeof useToast>
): boolean => {
  if (!validator(value)) {
    toast.error(errorMessage)
    return false
  }
  return true
}

// Common validators
export const validators = {
  email: (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
  phone: (phone: string) => /^[\+]?[1-9][\d]{0,15}$/.test(phone),
  required: (value: any) => value !== null && value !== undefined && value !== '',
  minLength: (value: string, min: number) => value.length >= min,
  maxLength: (value: string, max: number) => value.length <= max,
}
