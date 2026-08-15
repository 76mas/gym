"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import { unstable_cache, revalidateTag } from "next/cache";

export async function getPackages() {
  try {
    const admin = await verifyAuth();

    const getCachedPackages = unstable_cache(
      async (gymId) => {
        return prisma.package.findMany({
          where: { gymId },
          include: {
            _count: {
              select: { members: true },
            },
          },
          orderBy: { createdAt: "desc" },
        });
      },
      [`packages-${admin.id}`],
      {
        tags: [`packages-${admin.id}`, "packages"],
        revalidate: 3600,
      }
    );

    const packages = await getCachedPackages(admin.id);

    return {
      success: true,
      packages: packages.map((pkg) => ({
        id: pkg.id,
        name: pkg.name,
        price: pkg.price,
        durationDays: pkg.durationDays,
        createdAt: new Date(pkg.createdAt).toISOString(),
        memberCount: pkg._count?.members ?? 0,
      })),
    };
  } catch (error) {
    console.error("getPackages error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء تحميل الباقات" };
  }
}

export async function createPackage(data) {
  try {
    const admin = await verifyAuth();

    const newPkg = await prisma.package.create({
      data: {
        gymId: admin.id,
        name: data.name,
        price: parseFloat(data.price),
        durationDays: parseInt(data.durationDays),
      },
    });

    revalidateTag(`packages-${admin.id}`);
    revalidateTag("packages");

    return {
      success: true,
      package: {
        id: newPkg.id,
        name: newPkg.name,
        price: newPkg.price,
        durationDays: newPkg.durationDays,
        createdAt: newPkg.createdAt.toISOString(),
        memberCount: 0,
      },
    };
  } catch (error) {
    console.error("createPackage error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء إضافة الباقة" };
  }
}

export async function updatePackage(packageId, data) {
  try {
    const admin = await verifyAuth();

    const currentPkg = await prisma.package.findUnique({
      where: { id: packageId },
    });

    if (!currentPkg || currentPkg.gymId !== admin.id) {
      return { success: false, error: "الباقة غير موجودة" };
    }

    const updated = await prisma.package.update({
      where: { id: packageId },
      data: {
        name: data.name,
        price: parseFloat(data.price),
        durationDays: parseInt(data.durationDays),
      },
      include: {
        _count: {
          select: { members: true },
        },
      },
    });

    revalidateTag(`packages-${admin.id}`);
    revalidateTag("packages");

    return {
      success: true,
      package: {
        id: updated.id,
        name: updated.name,
        price: updated.price,
        durationDays: updated.durationDays,
        createdAt: updated.createdAt.toISOString(),
        memberCount: updated._count?.members ?? 0,
      },
    };
  } catch (error) {
    console.error("updatePackage error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء تعديل الباقة" };
  }
}

export async function deletePackage(packageId) {
  try {
    const admin = await verifyAuth();

    const currentPkg = await prisma.package.findUnique({
      where: { id: packageId },
    });

    if (!currentPkg || currentPkg.gymId !== admin.id) {
      return { success: false, error: "الباقة غير موجودة" };
    }

    // Check if there are active members associated with this package
    const associatedMembers = await prisma.member.count({
      where: { packageId: packageId },
    });
    if (associatedMembers > 0) {
      return {
        success: false,
        error: `لا يمكن حذف الباقة لأنها تحتوي على ${associatedMembers} لاعبين مشتركين حالياً. قم بتحويلهم أولاً.`,
      };
    }

    await prisma.package.delete({
      where: { id: packageId },
    });

    revalidateTag(`packages-${admin.id}`);
    revalidateTag("packages");

    return { success: true };
  } catch (error) {
    console.error("deletePackage error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء حذف الباقة" };
  }
}
