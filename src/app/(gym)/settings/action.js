"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import bcrypt from "bcrypt";
import { unstable_cache, revalidateTag } from "next/cache";

export async function getSettings() {
  try {
    const authUser = await verifyAuth();
    const gymId = authUser.gymId || authUser.id;
    const isAdmin = !!authUser.adminId;

    const getCachedSettings = unstable_cache(
      async (targetGymId) => {
        const gym = await prisma.gym.findUnique({
          where: { id: targetGymId },
        });
        if (!gym) return null;
        return {
          name: gym.name,
          managerName: gym.managerName,
          uniqueName: gym.uniqueName,
          address: gym.address,
          phone: gym.phone,
          logoUrl: gym.logoUrl,
          courseCoverUrl: gym.courseCoverUrl,
          expiresAt: gym.expiresAt ? gym.expiresAt.toISOString() : null,
        };
      },
      [`gym-settings-${gymId}`],
      {
        tags: [`gym-settings-${gymId}`, "gym-settings"],
        revalidate: 3600,
      }
    );

    const settings = (await getCachedSettings(gymId)) || {
      name: authUser.name,
      managerName: authUser.managerName,
      uniqueName: authUser.uniqueName,
      address: authUser.address,
      phone: authUser.phone,
      logoUrl: authUser.logoUrl,
      courseCoverUrl: authUser.courseCoverUrl,
      expiresAt: authUser.expiresAt ? authUser.expiresAt.toISOString() : null,
    };

    return {
      success: true,
      settings,
      currentUser: {
        adminId: authUser.adminId || null,
        role: authUser.role || "SUPER_ADMIN",
        isAdmin: isAdmin,
        name: authUser.adminName || authUser.name,
        branchName: authUser.branchName || null,
      },
    };
  } catch (error) {
    console.error("getSettings error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء تحميل الإعدادات" };
  }
}

export async function saveSettings(data) {
  try {
    const authUser = await verifyAuth();
    const isAdmin = !!authUser.adminId;

    // 1. إذا كان الحساب هو حساب أدمن (Admin Table)
    if (isAdmin) {
      if (!data.currentPassword || !data.newPassword) {
        return {
          success: false,
          error: "يرجى إدخال كلمة المرور الحالية وكلمة المرور الجديدة",
        };
      }

      if (data.newPassword.length < 6) {
        return {
          success: false,
          error: "يجب أن تكون كلمة المرور الجديدة مكونة من 6 أحرف على الأقل",
        };
      }

      const adminRecord = await prisma.admin.findUnique({
        where: { id: authUser.adminId },
      });

      if (!adminRecord) {
        return { success: false, error: "حساب الأدمن غير موجود" };
      }

      const isPasswordValid = await bcrypt.compare(
        data.currentPassword,
        adminRecord.password
      );

      if (!isPasswordValid) {
        return { success: false, error: "كلمة المرور الحالية غير صحيحة" };
      }

      const hashedPassword = await bcrypt.hash(data.newPassword, 10);

      await prisma.admin.update({
        where: { id: authUser.adminId },
        data: { password: hashedPassword },
      });

      return {
        success: true,
        message: "تم تحديث كلمة مرور حسابك بنجاح",
      };
    }

    // 2. إذا كان الحساب هو حساب الجيم الرئيسي (Gym Table)
    const gymId = authUser.id;
    const gymRecord = await prisma.gym.findUnique({
      where: { id: gymId },
    });

    if (!gymRecord) {
      return { success: false, error: "حساب النادي غير موجود" };
    }

    const updateData = {
      name: data.name,
      managerName: data.managerName,
      uniqueName: data.uniqueName,
      address: data.address,
      phone: data.phone,
      logoUrl: data.logoUrl,
      courseCoverUrl: data.courseCoverUrl,
    };

    // في حال تم طلب تغيير كلمة المرور
    if (data.currentPassword && data.newPassword) {
      const isPasswordValid = await bcrypt.compare(
        data.currentPassword,
        gymRecord.password
      );
      if (!isPasswordValid) {
        return { success: false, error: "كلمة المرور الحالية غير صحيحة" };
      }
      if (data.newPassword.length < 6) {
        return {
          success: false,
          error: "يجب أن تكون كلمة المرور الجديدة مكونة من 6 أحرف على الأقل",
        };
      }
      const hashedPassword = await bcrypt.hash(data.newPassword, 10);
      updateData.password = hashedPassword;
    }

    const updatedGym = await prisma.gym.update({
      where: { id: gymId },
      data: updateData,
    });

    revalidateTag(`gym-settings-${gymId}`);
    revalidateTag("gym-settings");

    return {
      success: true,
      settings: {
        name: updatedGym.name,
        managerName: updatedGym.managerName,
        uniqueName: updatedGym.uniqueName,
        address: updatedGym.address,
        phone: updatedGym.phone,
        logoUrl: updatedGym.logoUrl,
        courseCoverUrl: updatedGym.courseCoverUrl,
        expiresAt: updatedGym.expiresAt ? updatedGym.expiresAt.toISOString() : null,
      },
    };
  } catch (error) {
    console.error("saveSettings error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء حفظ الإعدادات" };
  }
}

export async function saveGymImage(field, url) {
  try {
    const authUser = await verifyAuth();
    if (authUser.adminId) {
      return { success: false, error: "غير مصرح للمشرفين بتعديل صور النادي العامة" };
    }

    const gymId = authUser.id;

    if (field !== "logoUrl" && field !== "courseCoverUrl") {
      return { success: false, error: "الحقل غير صالح" };
    }

    const updatedGym = await prisma.gym.update({
      where: { id: gymId },
      data: {
        [field]: url,
      },
    });

    revalidateTag(`gym-settings-${gymId}`);
    revalidateTag("gym-settings");

    return {
      success: true,
      settings: {
        logoUrl: updatedGym.logoUrl,
        courseCoverUrl: updatedGym.courseCoverUrl,
      },
    };
  } catch (error) {
    console.error("saveGymImage error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء حفظ الصورة" };
  }
}
