import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";

const ACCESS_TOKEN_EXPIRES_IN = "15m";
const ACCESS_TOKEN_MAX_AGE = 15 * 60; // 15 minutes in seconds

const REFRESH_TOKEN_EXPIRES_IN = "7d";
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60; // 7 days in seconds

export function getJwtSecret() {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    console.error("JWT_SECRET is not defined in environment variables");
    throw new Error("Internal Server Error: Missing Auth Configuration");
  }
  return jwtSecret;
}

export function getRefreshSecret() {
  return process.env.JWT_REFRESH_SECRET || getJwtSecret();
}

export function generateTokens(payload) {
  const jwtSecret = getJwtSecret();
  const refreshSecret = getRefreshSecret();

  const accessToken = jwt.sign(payload, jwtSecret, {
    expiresIn: ACCESS_TOKEN_EXPIRES_IN,
  });
  const refreshToken = jwt.sign(payload, refreshSecret, {
    expiresIn: REFRESH_TOKEN_EXPIRES_IN,
  });

  return { accessToken, refreshToken };
}

export async function setAuthCookies(cookieStore, accessToken, refreshToken) {
  const isProd = process.env.NODE_ENV === "production";

  cookieStore.set("access_token", accessToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_TOKEN_MAX_AGE,
  });

  // Legacy fallback support for token
  cookieStore.set("token", accessToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_TOKEN_MAX_AGE,
  });

  if (refreshToken) {
    cookieStore.set("refresh_token", refreshToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: REFRESH_TOKEN_MAX_AGE,
    });
  }
}

export async function clearAuthCookies(cookieStore) {
  try {
    cookieStore.delete("access_token");
    cookieStore.delete("refresh_token");
    cookieStore.delete("token");
  } catch (error) {
    console.error("Error deleting auth cookies:", error);
  }
}

export async function tryRefreshToken(refreshTokenValue) {
  if (!refreshTokenValue) return null;

  try {
    const refreshSecret = getRefreshSecret();
    const decoded = jwt.verify(refreshTokenValue, refreshSecret);

    // Check if token exists in DB and is not expired
    const savedToken = await prisma.refreshToken.findUnique({
      where: { token: refreshTokenValue },
    });

    if (!savedToken || savedToken.expiresAt < new Date()) {
      if (savedToken) {
        await prisma.refreshToken.delete({ where: { id: savedToken.id } }).catch(() => {});
      }
      return null;
    }

    const gym = await prisma.gym.findUnique({
      where: { id: decoded.id },
    });

    if (!gym) return null;

    // Issue new Access Token
    const jwtSecret = getJwtSecret();
    const newAccessToken = jwt.sign(
      { id: gym.id, uniqueName: gym.uniquename },
      jwtSecret,
      { expiresIn: ACCESS_TOKEN_EXPIRES_IN }
    );

    // Try updating cookies
    try {
      const cookieStore = await cookies();
      cookieStore.set("access_token", newAccessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: ACCESS_TOKEN_MAX_AGE,
      });
      cookieStore.set("token", newAccessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: ACCESS_TOKEN_MAX_AGE,
      });
    } catch {
      // Ignore error if called where cookie mutations are not allowed
    }

    return { gym, newAccessToken };
  } catch (error) {
    console.warn("Refresh token validation failed:", error.message);
    return null;
  }
}

export async function verifyAuth() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("access_token")?.value || cookieStore.get("token")?.value;
  const refreshToken = cookieStore.get("refresh_token")?.value;

  const jwtSecret = getJwtSecret();

  if (accessToken) {
    try {
      const decoded = jwt.verify(accessToken, jwtSecret);
      const gym = await prisma.gym.findUnique({
        where: { id: decoded.id },
      });

      if (gym) {
        return gym;
      }
    } catch (jwtError) {
      console.warn("Access token validation failed:", jwtError.message);
    }
  }

  // Access Token is missing or expired, try Refresh Token
  if (refreshToken) {
    const refreshResult = await tryRefreshToken(refreshToken);
    if (refreshResult?.gym) {
      return refreshResult.gym;
    }
  }

  // If both failed
  await clearAuthCookies(cookieStore);
  redirect("/login?expired=1");
}
