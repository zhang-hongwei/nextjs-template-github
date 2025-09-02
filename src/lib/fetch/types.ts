// HTTP request types
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS';

// Request configuration
export interface RequestConfig {
  url: string;
  method?: HttpMethod;
  params?: Record<string, any>;
  data?: any;
  headers?: Record<string, string>;
  timeout?: number;
  baseURL?: string;
  withCredentials?: boolean;
  directResponse?: boolean;
  skipAuth?: boolean;
  skipErrorHandling?: boolean;
}

// Response structure
export interface ApiResponse<T = any> {
  code: number;
  success: boolean;
  message?: string;
  msg?: string;
  data?: T;
  timestamp?: number;
}

// Error response
export interface ApiError {
  code: number;
  message: string;
  status?: number;
  url?: string;
  method?: string;
}

// Interceptor types
export interface RequestInterceptor {
  onFulfilled?: (config: RequestConfig) => RequestConfig | Promise<RequestConfig>;
  onRejected?: (error: any) => any;
}

export interface ResponseInterceptor {
  onFulfilled?: (response: any) => any;
  onRejected?: (error: ApiError) => any;
}

// Fetch client configuration
export interface FetchClientConfig {
  baseURL?: string;
  timeout?: number;
  headers?: Record<string, string>;
  withCredentials?: boolean;
}