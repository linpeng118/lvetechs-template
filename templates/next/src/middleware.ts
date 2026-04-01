import createMiddleware from "next-intl/middleware";
import { routing } from "./routing";
import { detectLocaleFromRequest } from "./lib/geo";

const intlMiddleware = createMiddleware(routing);

export default async function middleware(request: Request) {
  const { pathname } = new URL(request.url);
  const basePath = "/lvetechsMaill";

  // 检查pathname是否已经有语言前缀（包含basePath）
  const hasLocalePrefix = routing.locales.some(
    (locale) => pathname === `${basePath}/${locale}` || pathname.startsWith(`${basePath}/${locale}/`)
  );
  const detectedLocale = await detectLocaleFromRequest(request.headers);

  // 如果没有语言前缀，尝试检测地理位置并重定向
  if (!hasLocalePrefix) {
    const detectedLocale = await detectLocaleFromRequest(request.headers);
    if (
      detectedLocale &&
      routing.locales.includes(detectedLocale as typeof routing.locales[number]) &&
      detectedLocale !== routing.defaultLocale
    ) {
      const newUrl = new URL(`${basePath}/${detectedLocale}${pathname}`, request.url);
      return Response.redirect(newUrl);
    }
  }

  // 使用默认的next-intl中间件处理
  return intlMiddleware(request as any);
}

export const config = {
  // Match only internationalized pathnames
  matcher: ["/lvetechsMaill", "/lvetechsMaill/(en|zh)/:path*"],
};
