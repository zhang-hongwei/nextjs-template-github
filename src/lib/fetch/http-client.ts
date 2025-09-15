import type {
  HttpClientConfig,
  RequestOptions,
  HttpResponse,
  HttpError,
  HttpMethod,
} from "./types";

export class HttpClient {
  private config: Required<HttpClientConfig>;

  constructor(config: HttpClientConfig = {}) {
    this.config = {
      baseUrl: config.baseUrl ?? "",
      timeout: config.timeout ?? 10000,
      getToken: config.getToken ?? (() => null),
      headers: config.headers ?? {},
    };
  }

  private createUrl(path: string, params?: Record<string, unknown>): string {
    const baseUrl =
      this.config.baseUrl ||
      (typeof window !== "undefined" ? window.location.origin : "");
    const url = new URL(path, baseUrl);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          if (Array.isArray(value)) {
            value.forEach((item) => url.searchParams.append(key, String(item)));
          } else {
            url.searchParams.set(key, String(value));
          }
        }
      });
    }

    return url.toString();
  }

  private createHeaders(options: RequestOptions): Headers {
    const headers = new Headers();

    // Set default headers
    Object.entries(this.config.headers).forEach(([key, value]) => {
      headers.set(key, value);
    });

    // Set request headers
    if (options.headers) {
      Object.entries(options.headers).forEach(([key, value]) => {
        headers.set(key, value);
      });
    }

    // Set authorization header
    const token = this.config.getToken();
    if (token) {
      headers.set("Authorization", token);
    }

    return headers;
  }

  private createBody(data: unknown, headers: Headers): BodyInit | null {
    if (!data) return null;

    if (data instanceof FormData) {
      // Let browser set Content-Type for FormData
      return data;
    }

    if (typeof data === "string") {
      headers.set("Content-Type", "application/x-www-form-urlencoded");
      return data;
    }

    // Default to JSON
    headers.set("Content-Type", "application/json");
    return JSON.stringify(data);
  }

  private async createRequest(
    method: HttpMethod,
    path: string,
    data?: unknown,
    options: RequestOptions = {}
  ): Promise<Request> {
    const { params, timeout, directResponse, ...fetchOptions } = options;

    const url =
      method === "GET" || method === "DELETE"
        ? this.createUrl(path, params)
        : this.createUrl(path);

    const headers = this.createHeaders(options);
    const body =
      method !== "GET" && method !== "DELETE"
        ? this.createBody(data, headers)
        : null;

    return new Request(url, {
      method,
      headers,
      body,
      ...fetchOptions,
    });
  }

  private createError(
    type: HttpError["type"],
    message: string,
    response?: Response,
    data?: unknown
  ): HttpError {
    const error = new Error(message) as HttpError;
    error.type = type;
    error.response = response;
    error.status = response?.status;
    error.data = data;
    error.toJSON = () => ({
      type: error.type,
      message: error.message,
      status: error.status,
      code: error.code,
      data: error.data,
    });
    return error;
  }

  async request<T = unknown>(
    method: HttpMethod,
    path: string,
    data?: unknown,
    options: RequestOptions = {}
  ): Promise<HttpResponse<T>> {
    const controller = new AbortController();
    const timeout = options.timeout ?? this.config.timeout;

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, timeout);

    try {
      const request = await this.createRequest(method, path, data, {
        ...options,
        signal: controller.signal,
      });

      const response = await fetch(request);

      clearTimeout(timeoutId);

      if (options.directResponse) {
        return {
          data: response as unknown as T,
          status: response.status,
          headers: response.headers,
          response,
        };
      }

      let responseData: unknown;
      const contentType = response.headers.get("content-type");

      if (contentType?.includes("application/json")) {
        responseData = await response.json();
      } else {
        responseData = await response.text();
      }

      if (!response.ok) {
        throw this.createError(
          "http",
          `HTTP ${response.status}`,
          response,
          responseData
        );
      }

      return {
        data: responseData as T,
        status: response.status,
        headers: response.headers,
        response,
      };
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof Error && error.name === "AbortError") {
        throw this.createError("timeout", `Request timeout after ${timeout}ms`);
      }

      if (error instanceof TypeError) {
        throw this.createError("network", "Network error or CORS issue");
      }

      throw error;
    }
  }

  get<T = unknown>(
    path: string,
    params?: Record<string, unknown>,
    options?: RequestOptions
  ): Promise<HttpResponse<T>> {
    return this.request<T>("GET", path, params, options);
  }

  post<T = unknown>(
    path: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<HttpResponse<T>> {
    return this.request<T>("POST", path, data, options);
  }

  put<T = unknown>(
    path: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<HttpResponse<T>> {
    return this.request<T>("PUT", path, data, options);
  }

  delete<T = unknown>(
    path: string,
    params?: Record<string, unknown>,
    options?: RequestOptions
  ): Promise<HttpResponse<T>> {
    return this.request<T>("DELETE", path, params, options);
  }

  patch<T = unknown>(
    path: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<HttpResponse<T>> {
    return this.request<T>("PATCH", path, data, options);
  }
}
