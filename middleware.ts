import { NextRequest, NextResponse } from "next/server";
import { auth } from "./auth";

/**
 * Next.js Middleware 中间件
 *
 * 功能：
 * 1. 🔐 身份验证保护（NextAuth.js）
 * 2. 🛡️ 路由访问控制
 * 3. 📝 请求日志记录
 * 4. 🔒 API 路由保护
 * 5. 🌐 CORS 处理
 * 6. 🛡️ 安全头添加
 */

// 🔐 需要身份验证的路由
const protectedRoutes = [
  "/dashboard",
  "/profile",
  "/settings",
  "/meals",
  "/api/protected",
];

// 🌍 公开访问的路由（无需认证）
const publicRoutes = [
  "/",
  "/signin",
  "/signup",
  "/forgot-password",
  "/api/auth",
  "/api/upload-image",
  "/api/upload-simple",
  "/api/upload-base64",
];

// 👨‍💼 管理员专用路由
const adminRoutes = ["/admin", "/api/admin"];

/**
 * 检查路径是否匹配指定的路由规则
 */
function isRouteMatch(pathname: string, routes: string[]): boolean {
  return routes.some((route) => {
    if (route.endsWith("*")) {
      return pathname.startsWith(route.slice(0, -1));
    }
    return pathname === route || pathname.startsWith(route + "/");
  });
}

/**
 * 处理身份验证逻辑
 */
async function handleAuthentication(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 公开路由直接通过
  if (isRouteMatch(pathname, publicRoutes)) {
    return null;
  }

  // 获取用户会话
  const session = await auth();

  // 保护路由需要登录
  if (isRouteMatch(pathname, protectedRoutes)) {
    if (!session?.user) {
      const loginUrl = new URL("/auth/signin", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 管理员路由权限检查
  if (isRouteMatch(pathname, adminRoutes)) {
    if (!session?.user) {
      return NextResponse.redirect(new URL("/auth/signin", request.url));
    }

    // 扩展：管理员权限检查
    // const userRole = session.user.role;
    // if (userRole !== 'admin') {
    //   return NextResponse.redirect(new URL('/unauthorized', request.url));
    // }
  }

  return null;
}

/**
 * 添加安全响应头
 */
function addSecurityHeaders(response: NextResponse) {
  // 基础安全头
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  // 生产环境增强安全
  if (process.env.NODE_ENV === "production") {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains"
    );
    response.headers.set(
      "Content-Security-Policy",
      "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;"
    );
  }

  // 开发环境 CORS 支持
  if (process.env.NODE_ENV === "development") {
    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set(
      "Access-Control-Allow-Methods",
      "GET, POST, PUT, DELETE, OPTIONS"
    );
    response.headers.set(
      "Access-Control-Allow-Headers",
      "Content-Type, Authorization"
    );
  }

  return response;
}

/**
 * 请求日志记录（仅开发环境）
 */
function logRequest(request: NextRequest) {
  if (process.env.NODE_ENV === "development") {
    const { method, url } = request;
    const userAgent = request.headers.get("user-agent") || "Unknown";
    const ip =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "Unknown";

    console.log(`🌐 ${method} ${new URL(url).pathname}`);
    console.log(`📍 IP: ${ip} | 🔧 UA: ${userAgent.substring(0, 50)}...`);
  }
}

/**
 * 主要的 middleware 处理函数
 */
export default async function middleware(request: NextRequest) {
  // 记录请求日志
  logRequest(request);

  // 处理 OPTIONS 预检请求
  if (request.method === "OPTIONS") {
    const response = new NextResponse(null, { status: 200 });
    return addSecurityHeaders(response);
  }

  // 身份验证处理
  const authResponse = await handleAuthentication(request);
  if (authResponse) return authResponse;

  // 默认响应并添加安全头
  const response = NextResponse.next();
  return addSecurityHeaders(response);
}

/**
 * Middleware 匹配配置
 *
 * 排除规则：
 * - _next/static: Next.js 静态资源
 * - _next/image: Next.js 图像优化
 * - favicon.ico: 网站图标
 * - 静态文件: .svg, .png, .jpg, .jpeg, .gif, .webp
 */
export const config = {
  matcher: [
    /*
     * 匹配所有请求路径，除了：
     * - _next/static (静态文件)
     * - _next/image (图像优化)
     * - favicon.ico (网站图标)
     * - 静态资源文件
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
