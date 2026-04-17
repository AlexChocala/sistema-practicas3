import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const publicRoutes = ["/", "/login", "/register", "/recuperar", "/reset-password"];
const adminOnlyRoutes = ["/reportes", "/productos"];
const protectedRoutes = ["/dashboard", "/pedidos", "/clientes", ...adminOnlyRoutes];

function startsWithSome(pathname: string, routes: string[]) {
  return routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublicRoute = startsWithSome(pathname, publicRoutes);
  const isProtectedRoute = startsWithSome(pathname, protectedRoutes);

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (token && isPublicRoute && pathname !== "/") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (token && token.role !== "ADMIN" && startsWithSome(pathname, adminOnlyRoutes)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
