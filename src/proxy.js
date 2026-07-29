import { NextResponse } from "next/server";

export function proxy(request) {
  const hostname = request.headers.get("host") || "";
  const url = request.nextUrl.clone();
  const { pathname } = url;

  // 1. Skip proxy for static assets, API, and files
  const isFile = pathname.includes(".") && !pathname.startsWith("/.well-known");
  const isInternal = pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.startsWith("/favicon.ico");

  if (isFile || isInternal) {
    return NextResponse.next();
  }

  // 2. Auth protection for gym dashboard and shopadmin
  const accessToken = request.cookies.get("access_token")?.value || request.cookies.get("token")?.value;
  const refreshToken = request.cookies.get("refresh_token")?.value;
  const hasToken = !!(accessToken || refreshToken);
  
  // Gym Dashboard Paths that require authentication
  const isGymDashboardPath = pathname === "/" || 
                             pathname.startsWith("/members") || 
                             pathname.startsWith("/packages") || 
                             pathname.startsWith("/workouts") || 
                             pathname.startsWith("/analysis") || 
                             pathname.startsWith("/settings");
  
  // Shop Admin Dashboard Paths that require authentication
  const isShopAdminPath = pathname.startsWith("/shopadmin");

  // Determine if subdomain is present before running auth check
  const host = hostname.split(":")[0];
  const parts = host.split(".");
  const IS_LOCALHOST = host.includes("localhost");

  let subdomain = null;
  if (IS_LOCALHOST) {
    if (parts.length >= 2) {
      subdomain = parts[0];
    }
  } else {
    // For custom domains (e.g. flex.alkhashin.site)
    if (parts.length > 2) {
      subdomain = parts[0];
    }
  }

  // If subdomain is present and it's not www, it's a shop request.
  // The home path "/" for a subdomain is rewritten to the shop, not the gym dashboard, so it does NOT require auth.
  const isSubdomainShopRequest = subdomain && subdomain !== "www";
  const isGymHomeDashboardPath = pathname === "/" && !isSubdomainShopRequest;

  const requiresAuth = (isGymDashboardPath && isGymHomeDashboardPath) || 
                       (isGymDashboardPath && pathname !== "/") || 
                       isShopAdminPath;

  // If visiting /login and already logged in, redirect to "/" (gym dashboard)
  if (pathname === "/login") {
    if (hasToken) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  if (requiresAuth && !hasToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 3. Subdomain Routing / Rewriting
  if (isSubdomainShopRequest) {
    // Do NOT rewrite if the path is a shared admin dashboard or login page
    const isSharedAdminPath = pathname.startsWith("/shopadmin") || 
                              pathname.startsWith("/login") || 
                              pathname.startsWith("/view") ||
                              pathname.startsWith("/members") || 
                              pathname.startsWith("/packages") || 
                              pathname.startsWith("/workouts") || 
                              pathname.startsWith("/analysis") || 
                              pathname.startsWith("/settings");
                                 
    if (!isSharedAdminPath) {
      url.pathname = `/${subdomain}${pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
