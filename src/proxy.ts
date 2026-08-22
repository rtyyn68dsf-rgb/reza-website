import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

/**
 * Detecteert de taalvoorkeur alleen op de kale root ("/"), en stuurt door
 * naar /nl of /en. Routes die al een localeprefix hebben (of assets/API's)
 * worden ongemoeid gelaten.
 *
 * Was `middleware.ts` — Next.js 16.3 heeft die conventie hernoemd naar
 * `proxy.ts` (zelfde functie, alleen de naam is veranderd; zie
 * https://nextjs.org/docs/messages/middleware-to-proxy). Bewust
 * meegenomen tijdens de productieklaar-audit om de deprecation-warning
 * in `next build` weg te nemen voordat de oude conventie ooit verwijderd
 * wordt.
 */
function detectLocale(request: NextRequest): string {
  const acceptLanguage = request.headers.get("accept-language");
  if (!acceptLanguage) return defaultLocale;

  const preferred = acceptLanguage
    .split(",")
    .map((part) => part.split(";")[0]?.trim().slice(0, 2).toLowerCase());

  const match = preferred.find((lang) => (locales as readonly string[]).includes(lang ?? ""));
  return match ?? defaultLocale;
}

/**
 * Mock Coach Injector (dev-mode, Fase 2 testing)
 *
 * IN PRODUCTION: deze headers komen van de echte auth-provider
 * (next-auth / Supabase / Clerk middleware). Deze mock is alleen
 * voor lokale ontwikkeling en testvalidatie van de JARVIS
 * coach-context pipeline.
 */
const MOCK_COACH_ID = "dev-coach-001";
const MOCK_COACH_EMAIL = "roberto@rezahealthandperformance.nl";

function injectMockCoach(response: NextResponse): void {
  // Use VERCEL_ENV for production-safe check + explicit opt-in flag
  // production and preview environments never receive mock coach headers
  // unless ENABLE_DEV_COACH_INJECTION is explicitly set to true
  const isDevMode =
    process.env.NODE_ENV === "development" &&
    process.env.VERCEL_ENV !== "production" &&
    process.env.VERCEL_ENV !== "preview" &&
    process.env.ENABLE_DEV_COACH_INJECTION === "true";

  if (isDevMode) {
    response.headers.set("x-coach-id", MOCK_COACH_ID);
    response.headers.set("x-coach-email", MOCK_COACH_EMAIL);
    response.headers.set("x-coach-name", "Roberto (dev)");
    response.headers.set("x-coach-locale", "nl");
  }
}

/**
 * Next.js 16.3 proxy entry-point (vervangt vroegere middleware.ts).
 * Combinaties: locale-redirect + JARVIS coach header injection.
 *
 * Matcher scope: root ("/") + /api/jarvis routes.
 */
export function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  // 1. Locale redirect op root
  if (pathname === "/") {
    const locale = detectLocale(request);
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;
    const response = NextResponse.redirect(url);
    injectMockCoach(response);
    return response;
  }

  // 2. JARVIS API routes: injecteer mock-coach headers (dev-mode)
  if (pathname.startsWith("/api/jarvis")) {
    const response = NextResponse.next();
    injectMockCoach(response);
    return response;
  }

  // 3. Alle andere routes: ongemoeid (zonder coach headers in prod)
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/api/jarvis/:path*"],
};
