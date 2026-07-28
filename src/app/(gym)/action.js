"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import { autoExpireMembers } from "./members/action";

export async function getDashboard() {
  try {
    const admin = await verifyAuth();

    // Automatically check and update expired members
    await autoExpireMembers(admin.id);

    // 1. Fetch total counts by status
    const totalMembers = await prisma.member.count({
      where: { gymId: admin.id, deletedAt: null },
    });

    const totalActiveMembers = await prisma.member.count({
      where: { gymId: admin.id, status: "ACTIVE", deletedAt: null },
    });

    const totalSuspendedMembers = await prisma.member.count({
      where: { gymId: admin.id, status: "SUSPENDED", deletedAt: null },
    });

    const totalExpiredMembers = await prisma.member.count({
      where: {
        gymId: admin.id,
        status: "EXPIRED",
        deletedAt: null,
        // نعرض فقط المنتهيين خلال آخر 30 يوم — ما قبلها قديم وليس عاجلاً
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
        member: {
          gymId: admin.id,
          deletedAt: null,
        },
      },
    });

    const revenue = revenueSum._sum.pricePaid || 0;

    // 3. Get the latest 6 members
    const latestMembers = await prisma.member.findMany({
      where: { gymId: admin.id, deletedAt: null },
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
    // If auth verification failed and redirected, Next.js redirect errors are thrown as special errors.
    // We must rethrow redirect errors so Next.js handles them.
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    return {
      success: false,
      error: "حدث خطأ أثناء تحميل بيانات لوحة التحكم",
    };
  }
}
