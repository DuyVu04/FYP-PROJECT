/** @format */


// import createMiddleware from "next-intl/middleware";
// import { routing } from "./i18n/routing";
// import { NextRequest, NextResponse } from "next/server";

// const intlMiddleware = createMiddleware(routing);

// export default function middleware(request: NextRequest) {
//   const token = request.cookies.get("accessToken")?.value;
//   const userRole = request.cookies.get("userRole")?.value;
//   const { pathname } = request.nextUrl;

//   // Giả sử các route admin bắt đầu bằng /admin (ví dụ: /en/admin, /vi/admin)
//   const isAdminRoute = pathname.match(/^\/(en|vi)\/admin/);
//   const isAuthRoute = pathname.match(/^\/(en|vi)\/(login|register)/);

//   // 1. Nếu vào trang Admin mà không có quyền ADMIN
//   if (isAdminRoute && userRole !== "ADMIN") {
//     const url = request.nextUrl.clone();
//     url.pathname = "/"; // Hoặc trang 403
//     return NextResponse.redirect(url);
//   }

//   // 2. Nếu đã log in rồi mà cố vào trang login/register
//   if (isAuthRoute && token) {
//     const url = request.nextUrl.clone();
//     url.pathname = "/";
//     return NextResponse.redirect(url);
//   }

//   return intlMiddleware(request);
// }

// export const config = {
//   matcher: ['/((?!_next|.*\\..*|api).*)']
// };

import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get("accessToken")?.value;
  const userRole = request.cookies.get("userRole")?.value;

  const segments = pathname.split('/');
  const currentLocale = routing.locales.includes(segments[1] as any)
    ? segments[1]
    : routing.defaultLocale;

  const isAdminRoute = pathname.startsWith(`/${currentLocale}/admin`);
  const isUserRoute = pathname.startsWith(`/${currentLocale}/user`);
  const isAuthRoute =
    pathname.startsWith(`/${currentLocale}/login`) ||
    pathname.startsWith(`/${currentLocale}/register`);
  const isHomePage =
    pathname === `/${currentLocale}` ||
    pathname === `/${currentLocale}/`;

  // A. Login rồi mà vào login / home → dashboard
  if ((isHomePage || isAuthRoute) && token && userRole) {
    const dashPath =
      userRole === "ADMIN" ? "admin/dashboard" : "user/dashboard";
    return NextResponse.redirect(
      new URL(`/${currentLocale}/${dashPath}`, request.url)
    );
  }

  // B. Admin route
  if (isAdminRoute) {
    if (!token || !userRole) {
      return NextResponse.redirect(
        new URL(`/${currentLocale}/login`, request.url)
      );
    }

    if (userRole !== "ADMIN") {
      return NextResponse.redirect(
        new URL(`/${currentLocale}/user/dashboard`, request.url)
      );
    }
  }

  // C. User route
  if (isUserRoute && (!token || !userRole)) {
    return NextResponse.redirect(
      new URL(`/${currentLocale}/login`, request.url)
    );
  }

  // Cuối cùng mới chạy intl
  return intlMiddleware(request);
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)']
};
