"use server";

import { prisma } from "@/lib/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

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

    const token = jwt.sign(
      { id: gym.id, uniqueName: gym.uniqueName },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    const cookieStore = await cookies();
    cookieStore.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day
    });

    return {
      success: true,
      gym: {
        id: gym.id,
        name: gym.name,
        uniqueName: gym.uniqueName,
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
    cookieStore.delete("token");
    return { success: true };
  } catch (error) {
    console.error("Logout error:", error);
    return { success: false, error: "حدث خطأ أثناء تسجيل الخروج" };
  }
}