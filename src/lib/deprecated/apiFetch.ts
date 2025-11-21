// export type ApiFetchOptions = Omit<RequestInit, "headers"> & {
//   headers?: HeadersInit;
//   retries?: number;
// };
//
// export type ApiFetchConfig = {
//   baseUrl: string;
//   maxRetries?: number;
//   timeoutMs?: number;
//   autoRefreshOn401?: boolean;
//   onError?: (error: ApiError) => void;
//   logger?: (msg: string, meta?: Record<string, any>) => void;
//
//   getServerCookies?: () => Promise<string>;
//   redirectOn401?: () => void;
//   onNewTokens?: (headers: Headers) => void;
// };
//
// export class ApiError extends Error {
//   status: number;
//   info?: unknown;
//
//   constructor(message: string, status: number, info?: unknown) {
//     super(message);
//     this.name = "ApiError";
//     this.status = status;
//     this.info = info;
//   }
// }
//
// export class NetworkError extends Error {
//   constructor(message: string) {
//     super(message);
//     this.name = "NetworkError";
//   }
// }
//
// export class ApiFetch {
//   private config: ApiFetchConfig;
//   private isRefreshing = false;
//   private pendingRequests: (() => void)[] = [];
//
//   constructor(config: ApiFetchConfig) {
//     this.config = config;
//   }
//
//   public async fetch<T = unknown>(
//     input: string,
//     init?: ApiFetchOptions,
//   ): Promise<T> {
//     const url = input.startsWith("http")
//       ? input
//       : `${this.config.baseUrl}${input}`;
//     const isServer = typeof window === "undefined";
//     const retries = init?.retries ?? this.config.maxRetries ?? 1;
//     const method = (init?.method || "GET").toUpperCase();
//
//     let headers: Record<string, string> = this.normalizeHeaders(init?.headers);
//
//     if (isServer && this.config.getServerCookies) {
//       const cookieHeader = await this.config.getServerCookies();
//       if (cookieHeader) headers["cookie"] = cookieHeader;
//     }
//
//     const requestConfig: RequestInit = {
//       ...init,
//       headers,
//       credentials: "include",
//     };
//
//     let attempt = 0;
//     let lastError: unknown;
//
//     while (attempt <= retries) {
//       try {
//         const res = await this.fetchWithTimeout(
//           url,
//           requestConfig,
//           this.config.timeoutMs ?? 5000,
//         );
//
//         if (res.status === 401 && this.config.autoRefreshOn401) {
//           console.log("Refreshing token");
//           const refreshed = await this.refreshTokens(
//             isServer ? headers["cookie"] : undefined,
//           );
//
//           console.log("1");
//
//           if (refreshed) {
//             console.log("2");
//             if (isServer && this.config.getServerCookies) {
//               console.log("3");
//               const newCookieHeader = await this.config.getServerCookies();
//               console.log("4");
//               requestConfig.headers = {
//                 ...requestConfig.headers,
//                 cookie: newCookieHeader,
//               };
//             }
//             console.log("5");
//             const retryRes = await this.fetchWithTimeout(
//               url,
//               requestConfig,
//               this.config.timeoutMs ?? 5000,
//             );
//             console.log("6");
//             if (!retryRes.ok) throw await this.buildApiError(retryRes, url);
//             return await this.safeParseJSON<T>(retryRes);
//           } else {
//             console.log("7");
//             this.config.redirectOn401?.();
//             throw new ApiError("Unauthorized", 401);
//           }
//         }
//
//         if (!res.ok) {
//           throw await this.buildApiError(res, url);
//         }
//
//         return (await this.safeParseJSON<T>(res)) as T;
//       } catch (err: any) {
//         lastError = err;
//
//         const canRetry =
//           ["GET", "HEAD", "OPTIONS"].includes(method) &&
//           (err instanceof NetworkError ||
//             (err instanceof ApiError && err.status >= 500));
//
//         attempt++;
//         if (!canRetry || attempt > retries) throw err;
//
//         this.config.logger?.("Retrying API request", { url, attempt });
//         await this.wait(this.getBackoffMs(attempt));
//       }
//     }
//
//     throw lastError;
//   }
//
//   private normalizeHeaders(headers?: HeadersInit): Record<string, string> {
//     const normalized: Record<string, string> = {};
//     if (!headers) return normalized;
//
//     if (headers instanceof Headers) {
//       headers.forEach((v, k) => (normalized[k] = v));
//     } else if (Array.isArray(headers)) {
//       headers.forEach(([k, v]) => (normalized[k] = v));
//     } else {
//       Object.assign(normalized, headers);
//     }
//
//     return normalized;
//   }
//
//   private async refreshTokens(serverCookieHeader?: string): Promise<boolean> {
//     if (this.isRefreshing) {
//       await new Promise<void>((resolve) => this.pendingRequests.push(resolve));
//       return true;
//     }
//
//     this.isRefreshing = true;
//     try {
//       const refreshUrl = `${this.config.baseUrl}/v1/auth/refresh`;
//
//       const requestConfig: RequestInit = {
//         method: "POST",
//         credentials: "include",
//       };
//
//       if (serverCookieHeader) {
//         requestConfig.headers = {
//           cookie: serverCookieHeader,
//         };
//       }
//
//       const res = await this.fetchWithTimeout(
//         refreshUrl,
//         requestConfig,
//         this.config.timeoutMs ?? 5000,
//       );
//
//       if (!res.ok) {
//         this.config.logger?.("Refresh failed", { status: res.status });
//         return false;
//       }
//
//       this.config.onNewTokens?.(res.headers);
//
//       this.pendingRequests.forEach((cb) => cb());
//       this.pendingRequests = [];
//       return true;
//     } finally {
//       this.isRefreshing = false;
//     }
//   }
//
//   private async safeParseJSON<T = any>(res: Response): Promise<T> {
//     try {
//       return (await res.json()) as T;
//     } catch {
//       return {} as T;
//     }
//   }
//
//   private async buildApiError(res: Response, url: string): Promise<ApiError> {
//     let body: unknown = null;
//     try {
//       body = await res.json();
//     } catch {}
//
//     const message =
//       (body as any)?.message || res.statusText || "Unknown API error";
//     const err = new ApiError(message, res.status, body);
//     this.config.logger?.("API request failed", {
//       url,
//       status: res.status,
//       message,
//     });
//     this.config.onError?.(err);
//     return err;
//   }
//
//   private async fetchWithTimeout(
//     url: string,
//     config: RequestInit,
//     timeoutMs: number,
//   ): Promise<Response> {
//     const controller = new AbortController();
//     const timeout = setTimeout(() => controller.abort(), timeoutMs);
//
//     try {
//       const res = await fetch(url, { ...config, signal: controller.signal });
//       if (!res.ok && res.status >= 500)
//         throw new NetworkError(`Server error: ${res.status}`);
//       return res;
//     } catch (err: any) {
//       if (err.name === "AbortError")
//         throw new NetworkError("Request timed out");
//       if (err instanceof TypeError) throw new NetworkError(err.message);
//       throw err;
//     } finally {
//       clearTimeout(timeout);
//     }
//   }
//
//   private getBackoffMs(attempt: number): number {
//     const base = 300;
//     const max = 3000;
//     return Math.min(max, base * 2 ** (attempt - 1)) + Math.random() * 100;
//   }
//
//   private wait(ms: number) {
//     return new Promise((resolve) => setTimeout(resolve, ms));
//   }
// }
