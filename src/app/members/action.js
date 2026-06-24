"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";

export async function getMembers(page = 1, limit = 10, search = "", statusFilter = "ALL") {
  try {
    const admin = await verifyAuth();

    // Build conditional query filters
    const where = {
      gymId: admin.id,
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { phone: { contains: search, mode: "insensitive" } },
      ];
    }

    if (statusFilter !== "ALL") {
      where.status = statusFilter;
    }

    const skip = (page - 1) * limit;

    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
    const fourteenDaysAhead = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000);

    // Fetch members, total count, recently expired, and expiring soon inside a transaction
    const [members, totalCount, recentlyExpired, expiringSoon] = await prisma.$transaction([
      prisma.member.findMany({
        where,
        include: { package: true },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.member.count({ where }),
      prisma.member.findMany({
        where: {
          gymId: admin.id,
          endDate: {
            gte: thirtyDaysAgo,
            lt: today,
          },
        },
        orderBy: { endDate: "desc" },
        take: 5,
      }),
      prisma.member.findMany({
        where: {
          gymId: admin.id,
          status: "ACTIVE",
          endDate: {
            gte: today,
            lte: fourteenDaysAhead,
          },
        },
        orderBy: { endDate: "asc" },
        take: 5,
      }),
    ]);

    return {
      success: true,
      members: JSON.parse(JSON.stringify(members)),
      totalCount,
      recentlyExpired: JSON.parse(JSON.stringify(recentlyExpired)),
      expiringSoon: JSON.parse(JSON.stringify(expiringSoon)),
    };
  } catch (error) {
    console.error("getMembers error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء جلب المشتركين" };
  }
}

export async function getPackages() {
  try {
    const admin = await verifyAuth();
    const packages = await prisma.package.findMany({
      where: { gymId: admin.id },
    });
    return { success: true, packages: JSON.parse(JSON.stringify(packages)) };
  } catch (error) {
    console.error("getPackages error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء جلب الباقات" };
  }
}

export async function createMember(data) {
  try {
    const admin = await verifyAuth();
    
    const packageId = data.packageId || data.package?.id;

    // Find the package to check duration
    const pkg = await prisma.package.findUnique({
      where: { id: packageId },
    });
    if (!pkg) {
      return { success: false, error: "الباقة المختارة غير موجودة" };
    }

    const startDate = new Date();
    const endDate = new Date(startDate.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000);

    const newMember = await prisma.member.create({
      data: {
        gymId: admin.id,
        name: data.name,
        phone: data.phone,
        packageId: packageId,
        startDate,
        endDate,
        status: data.status || "ACTIVE",
      },
      include: { package: true },
    });

    return { success: true, member: JSON.parse(JSON.stringify(newMember)) };
  } catch (error) {
    console.error("createMember error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء إضافة المشترك" };
  }
}

export async function updateMember(memberId, data) {
  try {
    const admin = await verifyAuth();
    
    const currentMember = await prisma.member.findUnique({
      where: { id: memberId },
    });
    
    if (!currentMember || currentMember.gymId !== admin.id) {
      return { success: false, error: "المشترك غير موجود" };
    }

    const updateData = {
      name: data.name,
      phone: data.phone,
      status: data.status,
    };

    const packageId = data.packageId || data.package?.id;

    // If packageId is changing, recalculate dates
    if (packageId && packageId !== currentMember.packageId) {
      const pkg = await prisma.package.findUnique({
        where: { id: packageId },
      });
      if (pkg) {
        updateData.packageId = packageId;
        const start = new Date();
        updateData.startDate = start;
        updateData.endDate = new Date(start.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000);
      }
    }

    const updated = await prisma.member.update({
      where: { id: memberId },
      data: updateData,
      include: { package: true },
    });

    return { success: true, member: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error("updateMember error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء تعديل بيانات المشترك" };
  }
}

export async function deleteMember(memberId) {
  try {
    const admin = await verifyAuth();
    
    const member = await prisma.member.findUnique({
      where: { id: memberId },
    });

    if (!member || member.gymId !== admin.id) {
      return { success: false, error: "المشترك غير موجود" };
    }

    await prisma.member.delete({
      where: { id: memberId },
    });

    return { success: true };
  } catch (error) {
    console.error("deleteMember error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء حذف المشترك" };
  }
}

export async function renewMember(memberId, packageId) {
  try {
    const admin = await verifyAuth();
    
    const member = await prisma.member.findUnique({
      where: { id: memberId },
    });
    
    if (!member || member.gymId !== admin.id) {
      return { success: false, error: "المشترك غير موجود" };
    }

    const pkg = await prisma.package.findUnique({
      where: { id: packageId },
    });
    if (!pkg) {
      return { success: false, error: "الباقة غير موجودة" };
    }

    const today = new Date();
    const previousEndDate = new Date(member.endDate);
    
    let newStartDate;
    let newEndDate;
    
    // Core calculation logic:
    // potentialEndDate = previousEndDate + durationDays
    const potentialEndDate = new Date(previousEndDate.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000);
    
    if (potentialEndDate <= today) {
      // If the player expired longer than the new package duration, start from today
      newStartDate = today;
      newEndDate = new Date(today.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000);
    } else {
      // Standard renewal: start from previous end date, adding duration days
      newStartDate = previousEndDate;
      newEndDate = potentialEndDate;
    }

    const updated = await prisma.member.update({
      where: { id: memberId },
      data: {
        packageId: packageId,
        startDate: newStartDate,
        endDate: newEndDate,
        status: "ACTIVE",
        lastSuspendedAt: null, // Reset suspend date upon renewal
      },
      include: { package: true },
    });

    return { success: true, member: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error("renewMember error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء تجديد الاشتراك" };
  }
}
