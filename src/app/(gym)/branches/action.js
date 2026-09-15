"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";

export async function getBranches() {
  try {
    const admin = await verifyAuth();

    const branches = await prisma.branch.findMany({
      where: { gymId: admin.id },
      include: {
        _count: {
          select: {
            members: {
              where: { deletedAt: null },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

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
        memberCount: b._count?.members ?? 0,
        createdAt: b.createdAt.toISOString(),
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
        memberCount: 0,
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
      include: {
        _count: {
          select: {
            members: {
              where: { deletedAt: null },
            },
          },
        },
      },
    });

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
        memberCount: updated._count?.members ?? 0,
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

    const memberCount = await prisma.member.count({
      where: {
        branchId: id,
        deletedAt: null,
      },
    });

    if (memberCount > 0) {
      return {
        success: false,
        error: `لا يمكن حذف الفرع لأنه يحتوي على ${memberCount} من اللاعبين. يجب عليك نقل اللاعبين لغير فرع وتفريغه بالبداية`,
      };
    }

    await prisma.branch.delete({
      where: { id },
    });

    return { success: true };
  } catch (error) {
    console.error("deleteBranch error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "فشل حذف الفرع" };
  }
}
