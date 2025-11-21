// import { redirect } from "next/navigation";
// import { cookies as nextCookies } from "next/headers";
//
// let clientRefreshPromise: Promise<Response> | null = null;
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
//   autoRedirectOn401?: boolean;
// };
//
// export async function api<T = unknown>(
//   endpoint: string,
//   options: ApiOptions = {},
// ): Promise<T> {
//   const isServer = typeof window === "undefined";
//   const { autoRedirectOn401 = true, ...fetchOptions } = options;
//
//   const executeFetch = async (): Promise<Response> => {
//     const url = `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`;
//     const headers = new Headers(fetchOptions.headers);
//
//     if (fetchOptions.body) {
//       headers.set("Content-Type", "application/json");
//     }
//
//     if (isServer) {
//       const cookieStore = await nextCookies();
//       const cookieHeader = Array.from(cookieStore.getAll())
//         .map((c) => `${c.name}=${c.value}`)
//         .join("; ");
//       if (cookieHeader) {
//         headers.set("Cookie", cookieHeader);
//       }
//     }
//
//     const config: RequestInit = {
//       ...fetchOptions,
//       headers,
//       credentials: isServer ? undefined : "include",
//       cache: fetchOptions.cache ?? "no-store",
//       body: fetchOptions.body ? JSON.stringify(fetchOptions.body) : undefined,
//     };
//
//     return fetch(url, config);
//   };
//
//   const handle401Client = async (): Promise<Response> => {
//     if (!clientRefreshPromise) {
//       clientRefreshPromise = fetch("/api/auth/refresh", { method: "POST" });
//     }
//
//     try {
//       const refreshRes = await clientRefreshPromise;
//       if (!refreshRes.ok) {
//         throw new Error("Refresh failed");
//       }
//
//       return await executeFetch();
//     } catch (e) {
//       if (autoRedirectOn401) {
//         window.location.href = "/login";
//       }
//       return new Promise(() => {});
//     } finally {
//       clientRefreshPromise = null;
//     }
//   };
//
//   let response = await executeFetch();
//
//   if (response.status === 401) {
//     if (isServer) {
//       if (autoRedirectOn401) {
//         redirect("/login");
//       }
//       throw new ApiError("Unauthorized", 401);
//     } else {
//       response = await handle401Client();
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
//   if (response.status === 204) {
//     return {} as T;
//   }
//
//   return response.json() as Promise<T>;
// }
