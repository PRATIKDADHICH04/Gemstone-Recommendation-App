import jwt from "jsonwebtoken";
import cookie from "cookie";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretgemstonekey123";

// Public pages — accessible without login
const PUBLIC_PATHS = [
  "/",
  "/login",
  "/logout",
  "/catalog",
  "/gemstone",
  "/recommend",
  "/about",
  "/user",
];

function isPublicPath(pathname) {
  // Always allow static assets
  if (
    pathname.startsWith("/_astro") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/audio") ||
    pathname.startsWith("/gemstones") ||
    pathname === "/favicon.ico" ||
    pathname === "/favicon.svg" ||
    pathname === "/favicon.png"
  ) {
    return true;
  }

  // Check against public page list
  return PUBLIC_PATHS.some((pub) => {
    if (pub === "/") return pathname === "/";
    return pathname === pub || pathname.startsWith(pub + "/");
  });
}

export async function onRequest(context, next) {
  const url = new URL(context.request.url);
  const isPublic = isPublicPath(url.pathname);

  // Read cookies from header
  const cookieHeader = context.request.headers.get("cookie") || "";
  const cookies = cookie.parse(cookieHeader);
  const token = cookies.token;

  let user = null;

  if (token) {
    try {
      user = jwt.verify(token, JWT_SECRET);
      context.locals.user = user;
    } catch (err) {
      // Invalid/expired token — clear it from cookies
      context.cookies.delete("token", { path: "/" });
    }
  }

  // Admin route guard: /admin/* requires authentication
  if (!isPublic && !user) {
    return context.redirect("/login");
  }

  // If logged-in user visits /login, redirect to admin dashboard
  if (url.pathname === "/login" && user) {
    return context.redirect("/admin");
  }

  return next();
}
