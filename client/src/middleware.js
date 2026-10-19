import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("accessToken")?.value;
  const role = request.cookies.get("userRole")?.value;
  const { pathname } = request.nextUrl;

  const isAdminAuthenticated = Boolean(token && role === "admin");

  // 1. If accessing login with an active admin session -> redirect to dashboard
  if (pathname === "/admin/login") {
    if (isAdminAuthenticated) {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }
    return NextResponse.next();
  }

  // 2. If accessing root "/admin"
  if (pathname === "/admin") {
    const destination = isAdminAuthenticated
      ? "/admin/dashboard"
      : "/admin/login";
    return NextResponse.redirect(new URL(destination, request.url));
  }

  // 3. If accessing any other protected /admin/* routes without admin credentials
  if (pathname.startsWith("/admin") && !isAdminAuthenticated) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
