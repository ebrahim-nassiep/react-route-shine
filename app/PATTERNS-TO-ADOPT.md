# Key Patterns to Extract from React Frontend Branch

## 1. Context-Based State Management Pattern

### AuthContext Implementation
```typescript
// Centralized auth state with persistence
const AuthContext = createContext<AuthContextType>()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

// Key features:
- User state persistence via localStorage
- Loading states for async operations
- Type-safe authentication methods
- Error handling
```

### ToastContext with Custom Components
```typescript
// Beautiful, themed toast notifications
const ToastContext = createContext<ToastContextType>()

// Custom toast components with icons
const SuccessToast = ({ message, onDismiss }) => (
  <div className="flex items-center gap-3 bg-white dark:bg-slate-800">
    <CheckCircle className="h-5 w-5 text-green-600" />
    <span>{message}</span>
    <X onClick={onDismiss} />
  </div>
)

// Promise-based toasts
toast.promise(apiCall(), {
  loading: 'Processing...',
  success: 'Done!',
  error: 'Failed!'
})
```

## 2. Protected Route Pattern

```typescript
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  
  if (loading) return <LoadingSpinner />
  return isAuthenticated ? children : <Navigate to="/signin" />
}

// Usage
<Route path="/dashboard" element={
  <ProtectedRoute>
    <Dashboard />
  </ProtectedRoute>
} />
```

## 3. Collapsible Sidebar Pattern

```typescript
interface SidebarProps {
  isCollapsed: boolean
  onToggle: () => void
}

// Features:
- Animated collapse with icons
- Active route highlighting
- User profile section
- Responsive design
- Icon tooltips in collapsed mode
```

## 4. UI Component Composition Pattern

```typescript
// Shadcn/ui inspired components
const Card = forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("rounded-lg border bg-card", className)}
    {...props}
  />
))

// Composable structure:
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Actions</CardFooter>
</Card>
```

## 5. Form Handling Pattern

```typescript
// Controlled form with validation
const [formData, setFormData] = useState(initialState)
const [loading, setLoading] = useState(false)

const handleSubmit = async (e) => {
  e.preventDefault()
  setLoading(true)
  
  try {
    await toast.promise(
      apiService.create(formData),
      {
        loading: 'Creating...',
        success: 'Created successfully!',
        error: 'Creation failed'
      }
    )
    onSuccess()
  } catch (error) {
    // Error handled by toast
  } finally {
    setLoading(false)
  }
}
```

## 6. Dark Mode Implementation

```typescript
// CSS Variables approach
:root {
  --background: 255 255 255;
  --foreground: 0 0 0;
}

.dark {
  --background: 0 0 0;
  --foreground: 255 255 255;
}

// Tailwind classes
className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
```

## 7. API Service Pattern

```typescript
const apiService = {
  users: {
    getAll: () => api.get('/users'),
    getById: (id) => api.get(`/users/${id}`),
    create: (data) => api.post('/users', data),
    update: (id, data) => api.put(`/users/${id}`, data),
    delete: (id) => api.delete(`/users/${id}`)
  }
}

// With interceptors for auth
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
```

## 8. Loading States Pattern

```typescript
// Component-level loading
const [loading, setLoading] = useState(true)
const [data, setData] = useState(null)

useEffect(() => {
  fetchData()
    .then(setData)
    .finally(() => setLoading(false))
}, [])

if (loading) return <LoadingSpinner />
if (!data) return <EmptyState />
return <DataDisplay data={data} />
```

## 9. Error Boundary Pattern (Should Add)

```typescript
class ErrorBoundary extends Component {
  state = { hasError: false }
  
  static getDerivedStateFromError(error) {
    return { hasError: true }
  }
  
  componentDidCatch(error, info) {
    console.error('Error caught:', error, info)
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback />
    }
    return this.props.children
  }
}
```

## 10. TypeScript Patterns

```typescript
// Strict typing throughout
interface User {
  id: string
  email: string
  roles: Role[]
}

// Type-safe props
interface ComponentProps {
  user: User
  onSuccess: () => void
  onCancel: () => void
}

// Generic API responses
type ApiResponse<T> = {
  data: T
  success: boolean
  message?: string
}
```

## Implementation Priority

### Phase 1 (Immediate)
1. ✅ Context-based auth
2. ✅ Toast notifications
3. ✅ Protected routes
4. ✅ Collapsible sidebar

### Phase 2 (Next Sprint)
1. Form validation library
2. Error boundaries
3. Loading skeletons
4. Data fetching patterns

### Phase 3 (Future)
1. Animation library
2. State machines
3. Advanced caching
4. Performance optimization

## Benefits Summary

1. **Better UX**: Smooth animations, instant feedback, consistent UI
2. **Better DX**: Type safety, hot reload, component reuse
3. **Maintainability**: Clear patterns, separation of concerns
4. **Performance**: Code splitting, lazy loading, optimized bundling