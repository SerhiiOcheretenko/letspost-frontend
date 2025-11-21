// import { cookies as nextCookies } from "next/headers";
//
// let isClientSideRefreshing = false;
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
// type ApiOptions = Omit<RequestInit, "body"> & {
//   body?: Record<string, any> | any[];
// };
//
// export async function apiOld<T = unknown>(
//   endpoint: string,
//   options: ApiOptions = {},
// ): Promise<T> {
//   const isServer = typeof window === "undefined";
//
//   const executeFetch = async (): Promise<Response> => {
//     const url = `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`;
//     const headers: any = { ...options.headers };
//
//     if (options.body) headers["Content-Type"] = "application/json";
//
//     if (isServer) {
//       const cookieStore = await nextCookies();
//       const cookieHeader = Array.from(cookieStore.getAll())
//         .map((c) => `${c.name}=${c.value}`)
//         .join("; ");
//       if (cookieHeader) headers["Cookie"] = cookieHeader;
//     }
//
//     const config: RequestInit = {
//       ...options,
//       headers,
//       credentials: isServer ? undefined : "include",
//       body: options.body ? JSON.stringify(options.body) : undefined,
//       cache: options.cache ?? "no-store",
//     };
//
//     return fetch(url, config);
//   };
//
//   const handle401Server = async (): Promise<Response | null> => {
//     if (!isServer) return null;
//
//     const cookieStore = await nextCookies();
//     const refreshToken = cookieStore.get("refreshToken")?.value;
//     const sessionId = cookieStore.get("sessionId")?.value;
//
//     if (!refreshToken || !sessionId) return null;
//
//     try {
//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/v1/auth/refresh`,
//         {
//           method: "POST",
//           headers: {
//             Cookie: `refreshToken=${refreshToken}; sessionId=${sessionId}`,
//           },
//         },
//       );
//
//       if (!res.ok) return null;
//
//       return executeFetch();
//     } catch {
//       return null;
//     }
//   };
//
//   let response = await executeFetch();
//
//   if (response.status === 401) {
//     if (!isServer) {
//       if (!isClientSideRefreshing) {
//         isClientSideRefreshing = true;
//         try {
//           const refreshRes = await fetch("/api/auth/refresh", {
//             method: "POST",
//           });
//           if (refreshRes.ok) {
//             const retryResponse = await executeFetch();
//             isClientSideRefreshing = false;
//             if (!retryResponse.ok)
//               throw new ApiError(
//                 "Retry failed after refresh",
//                 retryResponse.status,
//               );
//             return retryResponse.status === 204
//               ? ({} as T)
//               : await retryResponse.json();
//           }
//         } finally {
//           isClientSideRefreshing = false;
//         }
//       }
//       window.location.href = "/login";
//       return new Promise(() => {});
//     } else {
//       const retry = await handle401Server();
//       if (retry) response = retry;
//       else throw new ApiError("Unauthorized", 401);
//     }
//   }
//
//   if (!response.ok) {
//     let errorInfo: unknown = null;
//     try {
//       errorInfo = await response.json();
//     } catch {
//       errorInfo = await response.text();
//     }
//     throw new ApiError(
//       `API request failed with status ${response.status}`,
//       response.status,
//       errorInfo,
//     );
//   }
//
//   if (response.status === 204) return {} as T;
//
//   return response.json() as T;
// }
