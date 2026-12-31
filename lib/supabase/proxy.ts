import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabasePublishableKey) {
    throw new Error("Supabase environment variables are missing.");
  }

  const supabase = createServerClient(supabaseUrl, supabasePublishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
        Object.entries(headers).forEach(([name, value]) => {
          response.headers.set(name, value);
        });
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const isAuthenticated = Boolean(data?.claims.sub);
  const pathname = request.nextUrl.pathname;
  const isProtectedPage = pathname === "/" || pathname === "/applications" || pathname.startsWith("/applications/");
  const isAuthPage = pathname === "/login" || pathname === "/register";

  let redirectPath: string | null = null;
  if (isProtectedPage && !isAuthenticated) {
    redirectPath = "/login";
  } else if (isAuthPage && isAuthenticated) {
    redirectPath = "/";
  }

  if (!redirectPath) {
    return response;
  }

  const redirectResponse = NextResponse.redirect(new URL(redirectPath, request.url));
  response.cookies.getAll().forEach((cookie) => redirectResponse.cookies.set(cookie));

  for (const headerName of ["cache-control", "expires", "pragma"]) {
    const headerValue = response.headers.get(headerName);
    if (headerValue) {
      redirectResponse.headers.set(headerName, headerValue);
    }
  }

  return redirectResponse;
}
