// import { cookies } from "next/headers";
// import { getIronSession } from "iron-session";
// import { SessionData, sessionOptions } from "@/lib/session";
// import { redirect } from "next/navigation";
//
// export async function serverApi<T>(
//   endpoint: string,
//   options: RequestInit = {},
// ): Promise<T> {
//   const cookieHeader = (await cookies()).toString();
//   const cookieStore = await cookies();
//   const session = await getIronSession<SessionData>(
//     cookieStore,
//     sessionOptions,
//   );
//
//   const res = await fetch(
//     // `${process.env.NEXT_PUBLIC_URL}/api/proxy${endpoint}`,
//     `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`,
//     {
//       ...options,
//       headers: {
//         ...(options.headers || {}),
//         Cookie: cookieHeader,
//         Authorization: `Bearer ${session.accessToken}`,
//       },
//       cache: "no-store",
//     },
//   );
//
//   if (res.status === 401) {
//     redirect("/login");
//     // throw new Error("AuthError");
//   }
//   if (res.status === 204) return {} as T;
//
//   const ct = res.headers.get("content-type") || "";
//   if (ct.includes("application/json")) return res.json();
//   throw new Error(`Unexpected response: ${await res.text()}`);
// }
