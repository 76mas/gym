"use server";

import { prisma } from "@/lib/db";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";
import { generateTokens, setAuthCookies, clearAuthCookies, hashToken } from "@/lib/auth";
import { checkRateLimit, resetRateLimit, getClientIp } from "@/lib/rateLimit";

export async function Login(phone, password) {
  try {
    const trimmedPhone = phone?.trim();
    if (!trimmedPhone || !password) {
      return { success: false, error: "يرجى إدخال رقم الهاتف وكلمة المرور" };
    }

    // 1. حماية مزدوجة ضد هجمات التخمين (IP Rate Limiting + Account Rate Limiting)
    const clientIp = await getClientIp();

    const ipRateCheck = checkRateLimit(
      `ip_${clientIp}`,
      20,
      60 * 1000,
      10 * 60 * 1000,
      "تم تجاوز عدد محاولات الدخول من عنوان الشبكة هذا. يرجى المحاولة لاحقاً."
    );
    if (!ipRateCheck.allowed) {
      return { success: false, error: ipRateCheck.error };
    }

    const phoneRateCheck = checkRateLimit(
      `phone_${trimmedPhone}`,
      5,
      60 * 1000,
      5 * 60 * 1000
    );
    if (!phoneRateCheck.allowed) {
      return { success: false, error: phoneRateCheck.error };
    }

    // 2. فحص جدول الأدمنز
    const admin = await prisma.admin.findUnique({
      where: { phone: trimmedPhone },
      include: {
        gym: true,
        branch: true,
      },
    });

    // 3. فحص جدول الجيم (في حال لم يكن أدمن)
    const gym = !admin
      ? await prisma.gym.findUnique({
          where: { phone: trimmedPhone },
        })
      : null;

    const userAccount = admin || gym;

    // توحيد رسالة الخطأ لمنع استكشاف الحسابات (Account Enumeration)
    if (!userAccount) {
      return { success: false, error: "رقم الهاتف أو كلمة المرور غير صحيحة" };
    }

    // 4. مطابقة كلمة المرور أولاً قبل التحقق من حالة الحساب (Security Best Practice)
    const isPasswordValid = await bcrypt.compare(password, userAccount.password);
    if (!isPasswordValid) {
      return { success: false, error: "رقم الهاتف أو كلمة المرور غير صحيحة" };
    }

    // 5. بعد التأكد من صحة بيانات الدخول، التحقق من حالة تفعيل الحساب
    if (admin) {
      if (!admin.isActive) {
        return { success: false, error: "تم تعطيل هذا الحساب، يرجى مراجعة إدارة النادي" };
      }
      if (admin.gym?.deletedAt) {
        return { success: false, error: "تم تعطيل حساب هذا النادي" };
      }
    } else if (gym) {
      if (gym.deletedAt) {
        return { success: false, error: "تم تعطيل حساب هذا النادي، يرجى التواصل مع الدعم" };
      }
      if (gym.expiresAt && gym.expiresAt < new Date()) {
        return { success: false, error: "انتهت صلاحية اشتراك هذا النادي، يرجى تجديد الاشتراك للمتابعة" };
      }
    }

    // نجاح تسجيل الدخول - تصفير عدادات المحاولات
    resetRateLimit(`phone_${trimmedPhone}`);
    resetRateLimit(`ip_${clientIp}`);

    // تجهيز Payload التوكن مع Claims صريحة ومحمية
    const payload = admin
      ? {
          sub: admin.id,
          type: "ADMIN",
          gymId: admin.gymId,
          branchId: admin.branchId,
        }
      : {
          sub: gym.id,
          type: "GYM",
          gymId: gym.id,
          branchId: null,
        };

    const { accessToken, refreshToken } = generateTokens(payload);

    // حفظ التوكن مشفراً بـ SHA-256 في قاعدة البيانات (صلاحية 7 أيام)
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await prisma.refreshToken.create({
      data: {
        token: hashToken(refreshToken),
        gymId: payload.gymId,
        expiresAt,
      },
    });

    const cookieStore = await cookies();
    await setAuthCookies(cookieStore, accessToken, refreshToken);

    return {
      success: true,
      gym: admin
        ? {
            id: admin.gym?.id,
            name: admin.gym?.name,
            managerName: admin.gym?.managerName,
            uniqueName: admin.gym?.uniquename,
            phone: admin.gym?.phone,
            logoUrl: admin.gym?.logoUrl || "/images/logo.png",
            role: admin.role,
            branchId: admin.branchId,
            branchName: admin.branch?.name || null,
          }
        : {
            id: gym.id,
            name: gym.name,
            managerName: gym.managerName,
            uniqueName: gym.uniquename,
            phone: gym.phone,
            logoUrl: gym.logoUrl,
            role: "SUPER_ADMIN",
            branchId: null,
            branchName: null,
          },
      user: admin
        ? {
            id: admin.id,
            name: admin.name,
            phone: admin.phone,
            role: admin.role,
            branchId: admin.branchId,
            branchName: admin.branch?.name || null,
            gymId: admin.gymId,
            gymName: admin.gym?.name,
          }
        : {
            id: gym.id,
            name: gym.name,
            phone: gym.phone,
            role: "SUPER_ADMIN",
            branchId: null,
            branchName: null,
            gymId: gym.id,
            gymName: gym.name,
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
      const hashedToken = hashToken(refreshToken);
      await prisma.refreshToken.deleteMany({
        where: { token: hashedToken },
      }).catch(() => {});
    }

    await clearAuthCookies(cookieStore);
    return { success: true };
  } catch (error) {
    console.error("Logout error:", error);
    return { success: false, error: "حدث خطأ أثناء تسجيل الخروج" };
  }
}