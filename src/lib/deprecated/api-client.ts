// // lib/api-client.ts
// export async function clientApi<T>(
//   endpoint: string,
//   init: RequestInit = {},
// ): Promise<T> {
//   const res = await fetch(`/api/proxy${endpoint}`, {
//     ...init,
//     credentials: "include",
//   });
//
//   if (res.status === 401) {
//     // опційно: router.replace('/login')
//     throw new Error("AuthError");
//   }
//   if (res.status === 204) return {} as T;
//
//   const ct = res.headers.get("content-type") || "";
//   if (ct.includes("application/json")) return res.json();
//   throw new Error(`Unexpected response (${res.status})`);
// }
