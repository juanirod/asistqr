import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.AUTH_SECRET);

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  const token = req.cookies.get("auth_token")?.value;

  // 1. INTENTAR VALIDAR TOKEN (si existe)
  let isValidToken = false;

  if (token) {
    try {
      await jwtVerify(token, secret);
      isValidToken = true;
    } catch {
      isValidToken = false;
    }
  }

  // 2. Si entra a /login pero YA está logueado → redirigir a /
  if (pathname === "/login" && isValidToken) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // 3. Dejar pasar siempre /login y /api/login
  if (pathname === "/login" || pathname.startsWith("/api/login")) {
    return NextResponse.next();
  }

  // 4. Rutas protegidas
  const protectedRoutes = ["/", "/mesas", "/list", "/qr", "/api"];

  const needsAuth = protectedRoutes.some((p) => pathname.startsWith(p));

  if (needsAuth && !isValidToken) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/login",
    "/mesas/:path*",
    "/list/:path*",
    "/qr/:path*",
    "/api/:path*",
  ],
};
