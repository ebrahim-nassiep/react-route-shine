import axios, { type AxiosInstance, type AxiosResponse, type AxiosError } from 'axios';

// Import API configuration
const isDevelopment = import.meta.env.MODE === 'development' || import.meta.env.DEV;
const API_BASE_URL = isDevelopment
  ? 'http://localhost:8090'  // Development - API Gateway
  : (import.meta.env.VITE_API_BASE_URL || 'https://api.uhuru-travel.com'); // Production

// Debug logging for API configuration (development only)
if (isDevelopment) {
  console.log('API Configuration:', {
    mode: import.meta.env.MODE,
    isDevelopment,
    API_BASE_URL
  });
}

// Create axios instance with default configuration
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Loading state management
let activeRequests = 0;
const loadingListeners: Array<(isLoading: boolean) => void> = [];

export const addLoadingListener = (listener: (isLoading: boolean) => void) => {
  loadingListeners.push(listener);
};

export const removeLoadingListener = (listener: (isLoading: boolean) => void) => {
  const index = loadingListeners.indexOf(listener);
  if (index > -1) {
    loadingListeners.splice(index, 1);
  }
};

const notifyLoadingState = () => {
  const isLoading = activeRequests > 0;
  loadingListeners.forEach(listener => listener(isLoading));
};

// Request interceptor for adding auth tokens and tracking loading
api.interceptors.request.use(
  (config) => {
    // Increment active requests counter
    activeRequests++;
    notifyLoadingState();

    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add request ID for tracking
    (config as any).metadata = { startTime: Date.now() };

    // Log API requests in development
    if (import.meta.env.VITE_DEBUG_API === 'true') {
      console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`, config.data);
    }

    return config;
  },
  (error) => {
    activeRequests = Math.max(0, activeRequests - 1);
    notifyLoadingState();
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors and tracking loading
api.interceptors.response.use(
  (response: AxiosResponse) => {
    // Decrement active requests counter
    activeRequests = Math.max(0, activeRequests - 1);
    notifyLoadingState();

    // Log API responses in development
    if (import.meta.env.VITE_DEBUG_API === 'true') {
      const duration = Date.now() - ((response.config as any).metadata?.startTime || 0);
      console.log(`[API] ${response.status} ${response.config.method?.toUpperCase()} ${response.config.url} (${duration}ms)`);
    }

    return response;
  },
  (error: AxiosError) => {
    // Decrement active requests counter
    activeRequests = Math.max(0, activeRequests - 1);
    notifyLoadingState();

    // Log API errors in development
    if (import.meta.env.VITE_DEBUG_API === 'true') {
      console.error(`[API] Error ${error.response?.status} ${error.config?.method?.toUpperCase()} ${error.config?.url}`, error.response?.data);
    }

    // Handle specific error cases
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('authToken');
      if (window.location.pathname !== '/sign-in') {
        window.location.href = '/sign-in';
      }
    } else if (error.response?.status === 403) {
      // Handle forbidden access
      console.warn('Access forbidden - insufficient permissions');
    } else if (error.response?.status >= 500) {
      // Handle server errors
      console.error('Server error occurred');
    } else if (error.code === 'ECONNABORTED') {
      // Handle timeout
      console.error('Request timeout');
    } else if (!error.response) {
      // Handle network errors
      console.error('Network error - check if services are running');
    }

    return Promise.reject(error);
  }
);

// API Response wrapper for consistent error handling
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
}

// Enhanced error interface
export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  details?: any;
}

// Create user-friendly error messages
const createErrorMessage = (error: AxiosError): ApiError => {
  if (error.response) {
    // Server responded with error status
    const status = error.response.status;
    const data = error.response.data as any;
    
    switch (status) {
      case 400:
        return {
          message: data?.message || 'Invalid request data provided',
          status,
          code: 'BAD_REQUEST',
          details: data
        };
      case 401:
        return {
          message: 'Authentication required. Please sign in.',
          status,
          code: 'UNAUTHORIZED'
        };
      case 403:
        return {
          message: 'You do not have permission to access this resource',
          status,
          code: 'FORBIDDEN'
        };
      case 404:
        return {
          message: 'The requested resource was not found',
          status,
          code: 'NOT_FOUND'
        };
      case 409:
        return {
          message: data?.message || 'A conflict occurred with the current state',
          status,
          code: 'CONFLICT',
          details: data
        };
      case 422:
        return {
          message: data?.message || 'Validation failed',
          status,
          code: 'VALIDATION_ERROR',
          details: data
        };
      case 429:
        return {
          message: 'Too many requests. Please try again later.',
          status,
          code: 'RATE_LIMITED'
        };
      case 500:
        return {
          message: 'An internal server error occurred. Please try again.',
          status,
          code: 'INTERNAL_ERROR'
        };
      case 502:
        return {
          message: 'Service temporarily unavailable. Please try again.',
          status,
          code: 'BAD_GATEWAY'
        };
      case 503:
        return {
          message: 'Service temporarily unavailable. Please try again later.',
          status,
          code: 'SERVICE_UNAVAILABLE'
        };
      default:
        return {
          message: data?.message || `Server error (${status})`,
          status,
          code: 'SERVER_ERROR',
          details: data
        };
    }
  } else if (error.code === 'ECONNABORTED') {
    return {
      message: 'Request timed out. Please check your connection and try again.',
      code: 'TIMEOUT'
    };
  } else if (error.request) {
    return {
      message: 'Unable to connect to the server. Please check if the services are running.',
      code: 'NETWORK_ERROR'
    };
  } else {
    return {
      message: error.message || 'An unexpected error occurred',
      code: 'UNKNOWN_ERROR'
    };
  }
};

// Generic API service methods with enhanced error handling
export const apiService = {
  // Generic GET request
  get: async <T>(url: string, params?: any): Promise<T> => {
    try {
      const response = await api.get(url, { params });
      return response.data;
    } catch (error) {
      const apiError = createErrorMessage(error as AxiosError);
      console.error(`API GET Error for ${url}:`, apiError);
      throw apiError;
    }
  },

  // Generic POST request
  post: async <T>(url: string, data?: any): Promise<T> => {
    try {
      const response = await api.post(url, data);
      return response.data;
    } catch (error) {
      const apiError = createErrorMessage(error as AxiosError);
      console.error(`API POST Error for ${url}:`, apiError);
      throw apiError;
    }
  },

  // Generic PUT request
  put: async <T>(url: string, data?: any): Promise<T> => {
    try {
      const response = await api.put(url, data);
      return response.data;
    } catch (error) {
      const apiError = createErrorMessage(error as AxiosError);
      console.error(`API PUT Error for ${url}:`, apiError);
      throw apiError;
    }
  },

  // Generic PATCH request
  patch: async <T>(url: string, data?: any): Promise<T> => {
    try {
      const response = await api.patch(url, data);
      return response.data;
    } catch (error) {
      const apiError = createErrorMessage(error as AxiosError);
      console.error(`API PATCH Error for ${url}:`, apiError);
      throw apiError;
    }
  },

  // Generic DELETE request
  delete: async <T>(url: string): Promise<T> => {
    try {
      const response = await api.delete(url);
      return response.data;
    } catch (error) {
      const apiError = createErrorMessage(error as AxiosError);
      console.error(`API DELETE Error for ${url}:`, apiError);
      throw apiError;
    }
  },

  // Health check for services
  healthCheck: async (serviceName: string = 'api-gateway'): Promise<boolean> => {
    try {
      const response = await api.get('/actuator/health');
      return response.status === 200;
    } catch (error) {
      console.warn(`Service ${serviceName} health check failed:`, error);
      return false;
    }
  },

  // Batch requests with parallel execution
  batch: async <T>(requests: Array<() => Promise<T>>): Promise<T[]> => {
    try {
      return await Promise.all(requests.map(req => req()));
    } catch (error) {
      const apiError = createErrorMessage(error as AxiosError);
      console.error('API Batch Error:', apiError);
      throw apiError;
    }
  },

  // Retry mechanism for failed requests
  retry: async <T>(
    operation: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<T> => {
    let lastError: any;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;
        
        // Don't retry on client errors (4xx)
        if ((error as ApiError).status && (error as ApiError).status! >= 400 && (error as ApiError).status! < 500) {
          throw error;
        }
        
        if (attempt < maxRetries) {
          console.warn(`Request failed, retrying (${attempt}/${maxRetries})...`);
          await new Promise(resolve => setTimeout(resolve, delay * attempt));
        }
      }
    }
    
    throw lastError;
  },

  // Upload file with progress tracking
  upload: async <T>(
    url: string,
    formData: FormData,
    onProgress?: (progress: number) => void
  ): Promise<T> => {
    try {
      const response = await api.post(url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (onProgress && progressEvent.total) {
            const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            onProgress(progress);
          }
        },
      });
      return response.data;
    } catch (error) {
      const apiError = createErrorMessage(error as AxiosError);
      console.error(`API Upload Error for ${url}:`, apiError);
      throw apiError;
    }
  },

  // Download blob data (for file exports)
  getBlob: async (url: string, params?: any): Promise<Blob> => {
    try {
      const response = await api.get(url, { 
        params,
        responseType: 'blob',
        headers: {
          'Accept': 'application/octet-stream, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, text/csv'
        }
      });
      return response.data;
    } catch (error) {
      const apiError = createErrorMessage(error as AxiosError);
      console.error(`API Blob Download Error for ${url}:`, apiError);
      throw apiError;
    }
  },

  // POST file data
  postFile: async <T>(url: string, formData: FormData): Promise<T> => {
    try {
      const response = await api.post(url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      const apiError = createErrorMessage(error as AxiosError);
      console.error(`API File Post Error for ${url}:`, apiError);
      throw apiError;
    }
  }
};

// Export both default and named exports for compatibility
export default api;
