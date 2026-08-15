"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import { unstable_cache, revalidateTag } from "next/cache";

export async function getBranches() {
  try {
    const admin = await verifyAuth();

    const getCachedBranches = unstable_cache(
      async (gymId) => {
        return prisma.branch.findMany({
          where: { gymId },
          orderBy: { createdAt: "desc" },
        });
      },
      [`branches-${admin.id}`],
      {
        tags: [`branches-${admin.id}`, "branches"],
        revalidate: 3600,
      }
    );

    const branches = await getCachedBranches(admin.id);

    return {
      success: true,
      branches: branches.map((b) => ({
        id: b.id,
        name: b.name,
        address: b.address,
        lat: b.lat,
        lng: b.lng,
        link: b.link,
        workTime: b.workTime,
        createdAt: new Date(b.createdAt).toISOString(),
      })),
    };
  } catch (error) {
    console.error("getBranches error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "فشل تحميل قائمة الأفرع" };
  }
}

export async function createBranch(data) {
  try {
    const admin = await verifyAuth();

    if (!data.name || !data.address || !data.lat || !data.lng) {
      return { success: false, error: "يرجى ملء جميع الحقول المطلوبة" };
    }

    const link =
      data.link?.trim() ||
      `https://maps.google.com/?q=${data.lat.trim()},${data.lng.trim()}`;

    const newBranch = await prisma.branch.create({
      data: {
        gymId: admin.id,
        name: data.name.trim(),
        address: data.address.trim(),
        lat: data.lat.trim(),
        lng: data.lng.trim(),
        link: link,
        workTime: data.workTime?.trim() || "6:00 ص - 12:00 م",
      },
    });

    revalidateTag(`branches-${admin.id}`);
    revalidateTag("branches");

    return {
      success: true,
      branch: {
        id: newBranch.id,
        name: newBranch.name,
        address: newBranch.address,
        lat: newBranch.lat,
        lng: newBranch.lng,
        link: newBranch.link,
        workTime: newBranch.workTime,
        createdAt: newBranch.createdAt.toISOString(),
      },
    };
  } catch (error) {
    console.error("createBranch error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "فشل إضافة الفرع" };
  }
}

export async function updateBranch(id, data) {
  try {
    const admin = await verifyAuth();

    const existing = await prisma.branch.findFirst({
      where: { id, gymId: admin.id },
    });

    if (!existing) {
      return { success: false, error: "الفرع غير موجود" };
    }

    const link =
      data.link?.trim() ||
      `https://maps.google.com/?q=${data.lat.trim()},${data.lng.trim()}`;

    const updated = await prisma.branch.update({
      where: { id },
      data: {
        name: data.name.trim(),
        address: data.address.trim(),
        lat: data.lat.trim(),
        lng: data.lng.trim(),
        link: link,
        workTime: data.workTime?.trim() || "6:00 ص - 12:00 م",
      },
    });

    revalidateTag(`branches-${admin.id}`);
    revalidateTag("branches");

    return {
      success: true,
      branch: {
        id: updated.id,
        name: updated.name,
        address: updated.address,
        lat: updated.lat,
        lng: updated.lng,
        link: updated.link,
        workTime: updated.workTime,
        createdAt: updated.createdAt.toISOString(),
      },
    };
  } catch (error) {
    console.error("updateBranch error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "فشل تحديث بيانات الفرع" };
  }
}

export async function deleteBranch(id) {
  try {
    const admin = await verifyAuth();

    const existing = await prisma.branch.findFirst({
      where: { id, gymId: admin.id },
    });

    if (!existing) {
      return { success: false, error: "الفرع غير موجود" };
    }

    await prisma.branch.delete({
      where: { id },
    });

    revalidateTag(`branches-${admin.id}`);
    revalidateTag("branches");

    return { success: true };
  } catch (error) {
    console.error("deleteBranch error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "فشل حذف الفرع" };
  }
}
