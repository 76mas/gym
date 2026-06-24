"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";

export async function getDashboard() {
  try {
    const admin = await verifyAuth();

    // 1. Fetch total counts by status
    const totalMembers = await prisma.member.count({
      where: { gymId: admin.id },
    });

    const totalActiveMembers = await prisma.member.count({
      where: { gymId: admin.id, status: "ACTIVE" },
    });

    const totalSuspendedMembers = await prisma.member.count({
      where: { gymId: admin.id, status: "SUSPENDED" },
    });

    const totalExpiredMembers = await prisma.member.count({
      where: { gymId: admin.id, status: "EXPIRED" },
    });

    // 2. Calculate revenue from active members with packages
    const activeMembers = await prisma.member.findMany({
      where: {
        gymId: admin.id,
        status: "ACTIVE",
        packageId: { not: null },
      },
      include: {
        package: true,
      },
    });

    const revenue = activeMembers.reduce(
      (sum, m) => sum + (m.package?.price || 0),
      0
    );

    // 3. Get the latest 6 members
    const latestMembers = await prisma.member.findMany({
      where: { gymId: admin.id },
      orderBy: { createdAt: "desc" },
      take: 6,
      include: {
        package: true,
      },
    });

    // 4. Get total packages count & packages list
    const totalPackages = await prisma.package.count({
      where: { gymId: admin.id },
    });

    const dbPackages = await prisma.package.findMany({
      where: { gymId: admin.id },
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
