import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import crypto from "crypto";

const ACCESS_TOKEN_EXPIRES_IN = "15m";
const ACCESS_TOKEN_MAX_AGE = 15 * 60; // 15 minutes in seconds

const REFRESH_TOKEN_EXPIRES_IN = "7d";
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60; // 7 days in seconds

const JWT_ISSUER = "gym-saas";
const JWT_AUDIENCE = "gym-web-app";

/**
 * تشفير التوكن عبر SHA-256 قبل تخزينه أو مطابقته في قاعدة البيانات
 */
export function hashToken(token) {
  if (!token) return "";
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function getJwtSecret() {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    console.error("JWT_SECRET is not configured in environment variables");
    throw new Error("Internal Server Error: Missing Auth Configuration");
  }
  return jwtSecret;
}

export function getRefreshSecret() {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) {
    console.error("JWT_REFRESH_SECRET is not configured in environment variables");
    throw new Error("Internal Server Error: Missing JWT_REFRESH_SECRET Configuration");
  }
  return secret;
}

export function generateTokens(payload) {
  const jwtSecret = getJwtSecret();
  const refreshSecret = getRefreshSecret();

  const accessToken = jwt.sign(payload, jwtSecret, {
    expiresIn: ACCESS_TOKEN_EXPIRES_IN,
    issuer: JWT_ISSUER,
    audience: JWT_AUDIENCE,
  });
  const refreshToken = jwt.sign(payload, refreshSecret, {
    expiresIn: REFRESH_TOKEN_EXPIRES_IN,
    issuer: JWT_ISSUER,
    audience: JWT_AUDIENCE,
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
    cookieStore.delete("token"); // إزالة كوكيز token القديمة إن وجدت
  } catch (error) {
    console.error("Error deleting auth cookies:", error);
  }
}

export async function tryRefreshToken(refreshTokenValue) {
  if (!refreshTokenValue) return null;

  try {
    const refreshSecret = getRefreshSecret();
    const decoded = jwt.verify(refreshTokenValue, refreshSecret, {
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    });

    const hashedToken = hashToken(refreshTokenValue);

    // مطابقة التوكن المشفر مع قاعدة البيانات والتأكد من عدم انتهاء صلاحيته
    const savedToken = await prisma.refreshToken.findUnique({
      where: { token: hashedToken },
    });

    if (!savedToken || savedToken.expiresAt < new Date()) {
      if (savedToken) {
        await prisma.refreshToken.delete({ where: { id: savedToken.id } }).catch(() => {});
      }
      return null;
    }

    let authUser = null;

    if (decoded.type === "ADMIN" || decoded.adminId) {
      const targetId = decoded.sub || decoded.adminId;
      const admin = await prisma.admin.findUnique({
        where: { id: targetId },
        include: { gym: true, branch: true },
      });

      if (admin && admin.isActive && admin.gym && !admin.gym.deletedAt) {
        authUser = {
          ...admin.gym,
          adminId: admin.id,
          adminName: admin.name,
          role: admin.role,
          isSuperAdmin: admin.role === "SUPER_ADMIN",
          branchId: admin.branchId,
          branchName: admin.branch?.name || null,
          branch: admin.branch,
          gymId: admin.gymId,
        };
      }
    } else if (decoded.type === "GYM" || (!decoded.type && (decoded.gymId || decoded.id))) {
      const targetId = decoded.sub || decoded.gymId || decoded.id;
      const gym = await prisma.gym.findUnique({
        where: { id: targetId },
      });

      if (gym && !gym.deletedAt) {
        authUser = {
          ...gym,
          adminId: null,
          adminName: gym.managerName || gym.name,
          role: "SUPER_ADMIN",
          isSuperAdmin: true,
          branchId: null,
          branchName: null,
          branch: null,
          gymId: gym.id,
        };
      }
    }

    if (!authUser) return null;

    // إصدار زوج توكنات جديد مع Claims مختصرة ومحمية
    const tokenPayload = {
      sub: authUser.adminId || authUser.id,
      type: authUser.adminId ? "ADMIN" : "GYM",
      gymId: authUser.gymId,
      branchId: authUser.branchId || null,
    };

    const { accessToken: newAccessToken, refreshToken: newRefreshToken } = generateTokens(tokenPayload);

    // 🔴 Atomic Refresh Token Rotation: حذف التوكن القديم وحفظ التوكن الجديد في عملية Transaction واحدة
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await prisma.$transaction([
      prisma.refreshToken.delete({ where: { id: savedToken.id } }),
      prisma.refreshToken.create({
        data: {
          token: hashToken(newRefreshToken),
          gymId: authUser.gymId,
          expiresAt,
        },
      }),
    ]);

    // تحديث الكوكيز بالتوكنات الجديدة
    try {
      const cookieStore = await cookies();
      await setAuthCookies(cookieStore, newAccessToken, newRefreshToken);
    } catch {
      // تجاهل إذا تم الاستدعاء في سياق لا يسمح بتعديل الكوكيز
    }

    return { authUser, newAccessToken, newRefreshToken };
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
      const decoded = jwt.verify(accessToken, jwtSecret, {
        issuer: JWT_ISSUER,
        audience: JWT_AUDIENCE,
      });

      if (decoded.type === "ADMIN" || decoded.adminId) {
        const targetId = decoded.sub || decoded.adminId;
        const admin = await prisma.admin.findUnique({
          where: { id: targetId },
          include: { gym: true, branch: true },
        });

        if (admin && admin.isActive && admin.gym && !admin.gym.deletedAt) {
          return {
            ...admin.gym,
            adminId: admin.id,
            adminName: admin.name,
            role: admin.role,
            isSuperAdmin: admin.role === "SUPER_ADMIN",
            branchId: admin.branchId,
            branchName: admin.branch?.name || null,
            branch: admin.branch,
            gymId: admin.gymId,
          };
        }
      } else if (decoded.type === "GYM" || (!decoded.type && (decoded.gymId || decoded.id))) {
        const targetId = decoded.sub || decoded.gymId || decoded.id;
        const gym = await prisma.gym.findUnique({
          where: { id: targetId },
        });

        if (gym && !gym.deletedAt) {
          return {
            ...gym,
            adminId: null,
            adminName: gym.managerName || gym.name,
            role: "SUPER_ADMIN",
            isSuperAdmin: true,
            branchId: null,
            branchName: null,
            branch: null,
            gymId: gym.id,
          };
        }
      }
    } catch (jwtError) {
      console.warn("Access token validation failed:", jwtError.message);
    }
  }

  // Access Token منتهي أو غير موجود، محاولة التجديد عبر Refresh Token
  if (refreshToken) {
    const refreshResult = await tryRefreshToken(refreshToken);
    if (refreshResult?.authUser) {
      return refreshResult.authUser;
    }
  }

  // في حال فشل كلاهما، تنظيف الكوكيز وإعادة التوجيه لصفحة تسجيل الدخول
  await clearAuthCookies(cookieStore);
  redirect("/login?expired=1");
}
