"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import bcrypt from "bcrypt";
import { unstable_cache, revalidateTag } from "next/cache";

export async function getSettings() {
  try {
    const admin = await verifyAuth();

    const getCachedSettings = unstable_cache(
      async (gymId) => {
        const gym = await prisma.gym.findUnique({
          where: { id: gymId },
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
      [`gym-settings-${admin.id}`],
      {
        tags: [`gym-settings-${admin.id}`, "gym-settings"],
        revalidate: 3600,
      }
    );

    const settings = (await getCachedSettings(admin.id)) || {
      name: admin.name,
      managerName: admin.managerName,
      uniqueName: admin.uniqueName,
      address: admin.address,
      phone: admin.phone,
      logoUrl: admin.logoUrl,
      courseCoverUrl: admin.courseCoverUrl,
      expiresAt: admin.expiresAt ? admin.expiresAt.toISOString() : null,
    };

    return {
      success: true,
      settings,
    };
  } catch (error) {
    console.error("getSettings error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء تحميل الإعدادات" };
  }
}

export async function saveSettings(data) {
  try {
    const admin = await verifyAuth();

    const updateData = {
      name: data.name,
      managerName: data.managerName,
      uniqueName: data.uniqueName,
      address: data.address,
      phone: data.phone,
      logoUrl: data.logoUrl,
      courseCoverUrl: data.courseCoverUrl,
    };

    // If changing password, verify first
    if (data.currentPassword && data.newPassword) {
      const isPasswordValid = await bcrypt.compare(
        data.currentPassword,
        admin.password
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
      where: { id: admin.id },
      data: updateData,
    });

    revalidateTag(`gym-settings-${admin.id}`);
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
    const admin = await verifyAuth();

    if (field !== "logoUrl" && field !== "courseCoverUrl") {
      return { success: false, error: "الحقل غير صالح" };
    }

    const updatedGym = await prisma.gym.update({
      where: { id: admin.id },
      data: {
        [field]: url,
      },
    });

    revalidateTag(`gym-settings-${admin.id}`);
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
