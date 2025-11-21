// import { NextRequest, NextResponse } from "next/server";
// import {
//   RequestCookies,
//   ResponseCookies,
// } from "next/dist/server/web/spec-extension/cookies";
//
// export function applySetCookie(req: NextRequest, res: NextResponse): void {
//   const newReqHeaders = new Headers(req.headers);
//   const newReqCookies = new RequestCookies(newReqHeaders);
//   const newResCookies = new ResponseCookies(res.headers);
//
//   for (const cookie of newResCookies.getAll()) {
//     newReqCookies.set(cookie);
//   }
//
//   const dummyRes = NextResponse.next({
//     request: {
//       headers: newReqHeaders,
//     },
//   });
//
//   dummyRes.headers.forEach((value, key) => {
//     if (
//       key.startsWith("x-middleware-override-headers") ||
//       key.startsWith("x-middleware-request-")
//     ) {
//       res.headers.set(key, value);
//     }
//   });
// }
