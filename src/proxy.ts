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

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname !== "/") return NextResponse.next();

  const locale = detectLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/"],
};
