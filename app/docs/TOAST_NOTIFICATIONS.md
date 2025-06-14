# Toast Notifications System

This document describes the toast notification system implemented in the Uhuru Tourism Platform frontend application.

## Overview

The toast notification system provides a consistent way to display feedback messages to users across the application. It's built using `react-hot-toast` with custom components that match the application's design system and theme.

## Features

- **Theme Integration**: Automatically adapts to light/dark mode
- **Custom Components**: Styled to match the application's design system
- **Multiple Types**: Success, error, warning, info, and loading notifications
- **Promise Support**: Built-in support for async operations
- **Utility Functions**: Pre-built messages for common scenarios
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Positioning**: Configurable positioning (default: top-right)
- **Auto-dismiss**: Configurable duration with manual dismiss option

## Installation

The toast notification system is already installed and configured. Dependencies:

```json
{
  "react-hot-toast": "^2.4.1"
}
```

## Architecture

### Core Components

1. **ToastContext** (`src/context/ToastContext.tsx`)
   - Provides toast functionality throughout the app
   - Custom toast components with theme integration
   - Wrapper around react-hot-toast

2. **Toast Utilities** (`src/utils/toastUtils.ts`)
   - Pre-built message functions for common scenarios
   - Error handling utilities
   - Validation helpers

### Provider Setup

The `ToastProvider` is configured in `App.tsx`:

```tsx
function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <Router>
            <AppRoutes />
          </Router>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
```

## Usage

### Basic Usage

```tsx
import { useToast } from '@/context/ToastContext'

function MyComponent() {
  const toast = useToast()

  const handleSuccess = () => {
    toast.success('Operation completed successfully!')
  }

  const handleError = () => {
    toast.error('Something went wrong. Please try again.')
  }

  const handleWarning = () => {
    toast.warning('Please review your input.')
  }

  const handleInfo = () => {
    toast.info('Information updated.')
  }

  const handleLoading = () => {
    const loadingToast = toast.loading('Processing...')
    
    // Later, dismiss the loading toast
    setTimeout(() => {
      toast.dismiss(loadingToast)
      toast.success('Done!')
    }, 2000)
  }

  return (
    <div>
      <button onClick={handleSuccess}>Success</button>
      <button onClick={handleError}>Error</button>
      <button onClick={handleWarning}>Warning</button>
      <button onClick={handleInfo}>Info</button>
      <button onClick={handleLoading}>Loading</button>
    </div>
  )
}
```

### Promise-based Operations

```tsx
import { useToast } from '@/context/ToastContext'

function MyComponent() {
  const toast = useToast()

  const handleAsyncOperation = async () => {
    const promise = fetch('/api/data').then(res => res.json())

    toast.promise(promise, {
      loading: 'Fetching data...',
      success: 'Data loaded successfully!',
      error: 'Failed to load data.'
    })
  }

  return <button onClick={handleAsyncOperation}>Load Data</button>
}
```

### Using Utility Functions

```tsx
import { useToastMessages } from '@/utils/toastUtils'

function UserForm() {
  const toastMessages = useToastMessages()

  const handleCreateUser = async (userData: any) => {
    try {
      await userService.createUser(userData)
      toastMessages.user.createSuccess(userData.name)
    } catch (error) {
      toastMessages.user.createError()
    }
  }

  const handleValidation = (email: string) => {
    if (!email) {
      toastMessages.form.requiredFields()
      return false
    }
    
    if (!validators.email(email)) {
      toastMessages.form.invalidEmail()
      return false
    }
    
    return true
  }

  return (
    // Your form JSX
  )
}
```

## Toast Types

### Success Toast
- **Color**: Green
- **Icon**: CheckCircle
- **Duration**: 4 seconds
- **Use case**: Successful operations, confirmations

### Error Toast
- **Color**: Red
- **Icon**: XCircle
- **Duration**: 6 seconds
- **Use case**: Errors, failures, validation issues

### Warning Toast
- **Color**: Yellow/Orange
- **Icon**: AlertCircle
- **Duration**: 5 seconds
- **Use case**: Warnings, cautions, non-critical issues

### Info Toast
- **Color**: Blue
- **Icon**: Info
- **Duration**: 4 seconds
- **Use case**: Information, updates, neutral messages

### Loading Toast
- **Color**: Blue
- **Icon**: Spinner
- **Duration**: Infinite (until dismissed)
- **Use case**: Ongoing operations, async processes

## Customization

### Custom Duration

```tsx
toast.success('Message', { duration: 8000 }) // 8 seconds
```

### Custom Position

```tsx
toast.error('Error message', { position: 'bottom-center' })
```

### Manual Dismiss

```tsx
const toastId = toast.info('Persistent message', { duration: Infinity })

// Later...
toast.dismiss(toastId)
```

## Integration Examples

### Authentication Flow

```tsx
// In AuthContext
const login = async (email: string, password: string) => {
  try {
    const user = await authService.login(email, password)
    toast.success(`Welcome back, ${user.firstName}!`)
    return true
  } catch (error) {
    toast.error('Invalid email or password')
    return false
  }
}
```

### Form Validation

```tsx
// In UserForm component
const handleSubmit = async (formData: any) => {
  try {
    if (isEditing) {
      await userService.updateUser(formData)
      toast.success(`User ${formData.firstName} ${formData.lastName} updated successfully!`)
    } else {
      await userService.createUser(formData)
      toast.success(`User ${formData.firstName} ${formData.lastName} created successfully!`)
    }
    onSuccess()
  } catch (error) {
    const errorMessage = isEditing 
      ? 'Failed to update user. Please try again.' 
      : 'Failed to create user. Please try again.'
    toast.error(errorMessage)
  }
}
```

### API Error Handling

```tsx
// In API service
import { handleApiError } from '@/utils/toastUtils'

const apiCall = async () => {
  try {
    const response = await fetch('/api/endpoint')
    return response.json()
  } catch (error) {
    handleApiError(error, toast)
    throw error
  }
}
```

## Best Practices

1. **Consistent Messaging**: Use the utility functions for common scenarios
2. **Appropriate Duration**: Longer for errors, shorter for success messages
3. **Clear Language**: Use simple, actionable language
4. **Avoid Spam**: Don't show multiple toasts for the same action
5. **Loading States**: Always provide feedback for async operations
6. **Error Context**: Include helpful information in error messages
7. **Success Confirmation**: Confirm successful operations, especially destructive ones

## Accessibility

The toast system includes:
- ARIA live regions for screen readers
- Keyboard navigation support
- High contrast colors for visibility
- Proper focus management
- Dismissible with keyboard (Escape key)

## Theme Integration

Toasts automatically adapt to the current theme:
- **Light Mode**: White background with colored borders and icons
- **Dark Mode**: Dark slate background with appropriate contrast
- **Consistent**: Matches the application's color scheme and typography

## Troubleshooting

### Common Issues

1. **Toast not appearing**: Ensure ToastProvider is properly wrapped around your app
2. **Styling issues**: Check that Tailwind CSS classes are available
3. **Theme not applying**: Verify ThemeProvider is above ToastProvider in the component tree
4. **TypeScript errors**: Ensure proper type imports for ToastOptions

### Debug Mode

To debug toast issues, check the browser console for any error messages and ensure the toast container is rendered in the DOM.
