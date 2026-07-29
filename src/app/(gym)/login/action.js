"use server";

import { prisma } from "@/lib/db";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";
import { generateTokens, setAuthCookies, clearAuthCookies } from "@/lib/auth";

export async function Login(phone, password) {
  try {
    const gym = await prisma.gym.findUnique({
      where: {
        phone,
      },
    });

    if (!gym) {
      return { success: false, error: "رقم الهاتف غير مسجل" };
    }

    const isPasswordValid = await bcrypt.compare(password, gym.password);
    if (!isPasswordValid) {
      return { success: false, error: "كلمة المرور غير صحيحة" };
    }

    const { accessToken, refreshToken } = generateTokens({
      id: gym.id,
      uniqueName: gym.uniquename,
    });

    // Save refresh token in database (expires in 7 days)
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        gymId: gym.id,
        expiresAt,
      },
    });

    const cookieStore = await cookies();
    await setAuthCookies(cookieStore, accessToken, refreshToken);

    return {
      success: true,
      gym: {
        id: gym.id,
        name: gym.name,
        uniqueName: gym.uniquename,
        phone: gym.phone,
        logoUrl: gym.logoUrl,
      },
    };
  } catch (error) {
    console.error("Login error:", error);
    return { success: false, error: "حدث خطأ أثناء عملية تسجيل الدخول" };
  }
}

export async function Logout() {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get("refresh_token")?.value;

    if (refreshToken) {
      await prisma.refreshToken.deleteMany({
        where: { token: refreshToken },
      }).catch(() => {});
    }

    await clearAuthCookies(cookieStore);
    return { success: true };
  } catch (error) {
    console.error("Logout error:", error);
    return { success: false, error: "حدث خطأ أثناء تسجيل الخروج" };
  }
}