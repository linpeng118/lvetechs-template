(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/[root-of-the-server]__353cd287._.js",
"[externals]/node:buffer [external] (node:buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:buffer", () => require("node:buffer"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[project]/templates/next/src/routing.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "routing",
    ()=>routing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$routing$2f$defineRouting$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$export__default__as__defineRouting$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next-intl@4.8.3_next@16.1.6_37ed9ee632065aec1187a1981ea3a294/node_modules/next-intl/dist/esm/development/routing/defineRouting.js [middleware-edge] (ecmascript) <export default as defineRouting>");
;
const routing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$routing$2f$defineRouting$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$export__default__as__defineRouting$3e$__["defineRouting"])({
    // A list of all locales that are supported
    locales: [
        "en",
        "zh"
    ],
    // Used when no locale matches
    defaultLocale: "en"
});
}),
"[project]/templates/next/src/lib/geo.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * IP地理位置检测工具
 * 根据访问者的IP地址自动检测其所在国家/地区
 * 支持CDN头部和IP API查询，带缓存以提高性能
 */ // 国家代码到语言代码的映射
__turbopack_context__.s([
    "COUNTRY_TO_LOCALE",
    ()=>COUNTRY_TO_LOCALE,
    "detectLocaleFromRequest",
    ()=>detectLocaleFromRequest,
    "getClientIP",
    ()=>getClientIP,
    "getCountryFromHeaders",
    ()=>getCountryFromHeaders,
    "getCountryFromIP",
    ()=>getCountryFromIP,
    "getLocaleFromCountry",
    ()=>getLocaleFromCountry
]);
const COUNTRY_TO_LOCALE = {
    // 英语国家
    US: "en",
    GB: "en",
    CA: "en",
    AU: "en",
    NZ: "en",
    IE: "en",
    SG: "en",
    HK: "en",
    // 中文国家/地区
    CN: "zh",
    TW: "zh",
    HK: "zh",
    MO: "zh",
    SG: "zh",
    // 其他常见语言
    JP: "ja",
    KR: "ko",
    DE: "de",
    FR: "fr",
    ES: "es",
    PT: "pt",
    IT: "it",
    RU: "ru",
    AR: "ar",
    TH: "th",
    VI: "vi",
    ID: "id",
    MS: "ms",
    HI: "hi",
    NL: "nl",
    PL: "pl",
    TR: "tr",
    UK: "uk",
    SV: "sv",
    DA: "da",
    FI: "fi",
    NO: "no",
    CS: "cs",
    RO: "ro",
    HU: "hu",
    EL: "el",
    HE: "he"
};
// 简单的内存缓存
const localeCache = new Map();
const CACHE_TTL = 60 * 60 * 1000; // 缓存1小时
function getCountryFromHeaders(headers) {
    // Cloudflare
    const cfCountry = headers.get("cf-ipcountry");
    if (cfCountry) return cfCountry;
    // Vercel
    const vercelCountry = headers.get("x-vercel-ip-country");
    if (vercelCountry) return vercelCountry;
    // Akamai
    const akamaiCountry = headers.get("x-akamai-request-client-geolocation");
    if (akamaiCountry) return akamaiCountry;
    // AWS CloudFront
    const cloudfrontCountry = headers.get("cloudfront-viewer-country");
    if (cloudfrontCountry) return cloudfrontCountry;
    // Nginx (需要配置 geoip 模块)
    const nginxCountry = headers.get("x-geo-country");
    if (nginxCountry) return nginxCountry;
    return null;
}
async function getCountryFromIP(ip) {
    // 跳过本地和私有IP
    if (ip === "localhost" || ip.startsWith("127.") || ip.startsWith("10.") || ip.startsWith("192.168.") || ip.startsWith("172.16.") || ip.startsWith("::1") || ip.startsWith("fe80:") || ip.startsWith("fc00:") || ip.startsWith("fd00:")) {
        return null;
    }
    // 检查缓存
    const cached = localeCache.get(ip);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        return cached.locale;
    }
    try {
        // 使用 ip-api.com (免费版有限制，生产环境建议使用付费版或本地数据库)
        const response = await fetch(`http://ip-api.com/json/${ip}?fields=countryCode`, {
            signal: AbortSignal.timeout(3000)
        });
        if (!response.ok) {
            return null;
        }
        const data = await response.json();
        const countryCode = data.countryCode || null;
        // 存入缓存
        if (countryCode) {
            localeCache.set(ip, {
                locale: countryCode,
                timestamp: Date.now()
            });
        }
        return countryCode;
    } catch (error) {
        console.error("Failed to get country from IP:", error);
        return null;
    }
}
function getLocaleFromCountry(countryCode) {
    if (!countryCode) return null;
    return COUNTRY_TO_LOCALE[countryCode.toUpperCase()] || null;
}
function getClientIP(headers) {
    // 检查各种代理头部
    const forwarded = headers.get("x-forwarded-for");
    if (forwarded) {
        return forwarded.split(",")[0].trim();
    }
    const realIP = headers.get("x-real-ip");
    if (realIP) return realIP;
    const clientIP = headers.get("client-ip");
    if (clientIP) return clientIP;
    return null;
}
async function detectLocaleFromRequest(headers) {
    // 1. 尝试从请求头获取国家代码（CDN/代理提供）
    let countryCode = getCountryFromHeaders(headers);
    if (countryCode) {
        return getLocaleFromCountry(countryCode);
    }
    // 2. 尝试从IP地址查询
    const clientIP = getClientIP(headers);
    if (clientIP) {
        countryCode = await getCountryFromIP(clientIP);
        if (countryCode) {
            return getLocaleFromCountry(countryCode);
        }
    }
    // 3. 无法检测，返回null使用默认语言
    return null;
}
}),
"[project]/templates/next/src/middleware.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>config,
    "default",
    ()=>middleware
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$middleware$2f$middleware$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next-intl@4.8.3_next@16.1.6_37ed9ee632065aec1187a1981ea3a294/node_modules/next-intl/dist/esm/development/middleware/middleware.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$routing$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/routing.ts [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$geo$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/geo.ts [middleware-edge] (ecmascript)");
;
;
;
const intlMiddleware = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$middleware$2f$middleware$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$routing$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["routing"]);
async function middleware(request) {
    const { pathname } = new URL(request.url);
    // 检查pathname是否已经有语言前缀
    const hasLocalePrefix = __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$routing$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["routing"].locales.some((locale)=>pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));
    const detectedLocale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$geo$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["detectLocaleFromRequest"])(request.headers);
    // 如果没有语言前缀，尝试检测地理位置并重定向
    if (!hasLocalePrefix) {
        // 检测访问者的语言
        const detectedLocale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$geo$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["detectLocaleFromRequest"])(request.headers);
        // 如果检测到支持的语言且不是默认语言，则重定向
        if (detectedLocale && __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$routing$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["routing"].locales.includes(detectedLocale) && detectedLocale !== __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$routing$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["routing"].defaultLocale) {
            const newUrl = new URL(`/${detectedLocale}${pathname}`, request.url);
            return Response.redirect(newUrl);
        }
    }
    // 使用默认的next-intl中间件处理
    return intlMiddleware(request);
}
const config = {
    // Match only internationalized pathnames
    matcher: [
        "/",
        "/(en|zh)/:path*"
    ]
};
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__353cd287._.js.map