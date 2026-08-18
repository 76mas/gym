"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import { autoExpireMembers } from "./members/action";

export async function getSessionUser() {
  try {
    const user = await verifyAuth();
    return {
      success: true,
      user: {
        id: user.adminId || user.id,
        name: user.adminName || user.name,
        role: user.role || "SUPER_ADMIN",
        isSuperAdmin: Boolean(user.isSuperAdmin),
        branchId: user.branchId || null,
        branchName: user.branchName || null,
        gymId: user.gymId || user.id,
        gymName: user.name,
        logoUrl: user.logoUrl,
      },
    };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "Unauthorized" };
  }
}

export async function getDashboard(branchIdFilter = null) {
  try {
    const admin = await verifyAuth();

    // Automatically check and update expired members
    await autoExpireMembers(admin.id);

    // تحديد الفرع المطلوب للفلترة (أدمن الفرع محكوم بفرعه دائماً، والسوبر أدمن يمكنه الفلترة)
    const effectiveBranchId =
      admin.role === "BRANCH_ADMIN"
        ? admin.branchId
        : branchIdFilter && branchIdFilter !== 0 && branchIdFilter !== "0"
        ? branchIdFilter
        : null;

    const baseWhere = {
      gymId: admin.id,
      deletedAt: null,
      ...(effectiveBranchId ? { branchId: effectiveBranchId } : {}),
    };

    // 1. Fetch total counts by status
    const totalMembers = await prisma.member.count({
      where: baseWhere,
    });

    const totalActiveMembers = await prisma.member.count({
      where: { ...baseWhere, status: "ACTIVE" },
    });

    const totalSuspendedMembers = await prisma.member.count({
      where: { ...baseWhere, status: "SUSPENDED" },
    });

    const totalExpiredMembers = await prisma.member.count({
      where: {
        ...baseWhere,
        status: "EXPIRED",
        endDate: {
          gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          lte: new Date(),
        },
      },
    });

    // 2. Calculate revenue from all historical subscriptions and payments
    const revenueSum = await prisma.subscription.aggregate({
      _sum: {
        pricePaid: true,
      },
      where: {
        member: baseWhere,
      },
    });

    const revenue = revenueSum._sum.pricePaid || 0;

    // 3. Get the latest 6 members
    const latestMembers = await prisma.member.findMany({
      where: baseWhere,
      orderBy: { createdAt: "desc" },
      take: 6,
      include: {
        package: true,
      },
    });

    // 4. Get total packages count & packages list
    const totalPackages = await prisma.package.count({
      where: { gymId: admin.id, deletedAt: null },
    });

    const dbPackages = await prisma.package.findMany({
      where: { gymId: admin.id, deletedAt: null },
      orderBy: { price: "asc" },
    });

    return {
      success: true,
      user: {
        name: admin.adminName || admin.name,
        role: admin.role,
        isSuperAdmin: admin.isSuperAdmin,
        branchId: admin.branchId,
        branchName: admin.branchName,
      },
      gym: {
        id: admin.id,
        name: admin.name,
        address: admin.address,
        managerName: admin.managerName,
        phone: admin.phone,
        logoUrl: admin.logoUrl,
      },
      stats: {
        total: totalMembers,
        active: totalActiveMembers,
        suspended: totalSuspendedMembers,
        expired: totalExpiredMembers,
        revenue: revenue,
        packages: totalPackages,
      },
      packages: dbPackages.map((pkg) => ({
        id: pkg.id,
        name: pkg.name,
        price: pkg.price,
        durationDays: pkg.durationDays,
      })),
      latestMembers: latestMembers.map((m) => ({
        id: m.id,
        name: m.name,
        phone: m.phone,
        gender: m.gender,
        status: m.status,
        startDate: m.startDate.toISOString(),
        endDate: m.endDate.toISOString(),
        createdAt: m.createdAt.toISOString(),
        package: m.package
          ? {
              id: m.package.id,
              name: m.package.name,
              price: m.package.price,
              durationDays: m.package.durationDays,
            }
          : null,
      })),
    };
  } catch (error) {
    console.error("getDashboard error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    return {
      success: false,
      error: "حدث خطأ أثناء تحميل بيانات لوحة التحكم",
    };
  }
}
