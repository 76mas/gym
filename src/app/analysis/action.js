"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import { autoExpireMembers } from "@/app/members/action";

export async function getAnalysisData() {
  try {
    const admin = await verifyAuth();
    if (!admin) {
      return { success: false, error: "غير مصرح بالدخول" };
    }

    // تحديث الأعضاء المنتهية اشتراكاتهم تلقائياً للتأكد من دقة البيانات
    await autoExpireMembers(admin.id);

    const today = new Date();
    
    // 1. حساب حدود الشهر الحالي (بالتوقيت المحلي للمخدم أو التقريبي)
    const startOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1, 0, 0, 0, 0);
    const endOfCurrentMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59, 999);

    // 2. الإيرادات المحصلة بالفعل هذا الشهر
    const actualSubPaid = await prisma.subscription.aggregate({
      _sum: {
        pricePaid: true,
      },
      where: {
        createdAt: {
          gte: startOfCurrentMonth,
          lte: endOfCurrentMonth,
        },
        member: {
          gymId: admin.id,
          deletedAt: null,
        },
      },
    });
    const actualRevenue = actualSubPaid._sum.pricePaid || 0;

    // 3. الإيرادات المتوقعة من الاشتراكات التي تنتهي هذا الشهر ولم تُجدد بعد
    // العضو منتهي اشتراكه هذا الشهر أو سينتهي هذا الشهر وحالته نشطة أو منتهية
    const expectedMembers = await prisma.member.findMany({
      where: {
        gymId: admin.id,
        deletedAt: null,
        status: { in: ["ACTIVE", "EXPIRED"] },
        endDate: {
          gte: startOfCurrentMonth,
          lte: endOfCurrentMonth,
        },
      },
      include: {
        package: true,
      },
    });

    // نحسب قيمة تجديد باقاتهم الحالية
    const expectedRevenue = expectedMembers.reduce((sum, member) => {
      // إذا كان العضو قد قام بالتجديد مسبقاً (تاريخ الانتهاء الجديد أبعد من هذا الشهر)، فلن يظهر في القائمة.
      // لذلك نجمع أسعار باقات الأعضاء المتبقين الذين تنتهي فتراتهم هذا الشهر.
      return sum + (member.package?.price || 0);
    }, 0);

    const totalProjectedRevenue = actualRevenue + expectedRevenue;

    // 4. أعداد المشتركين حسب الحالات
    const activeCount = await prisma.member.count({
      where: { gymId: admin.id, status: "ACTIVE", deletedAt: null },
    });
    const suspendedCount = await prisma.member.count({
      where: { gymId: admin.id, status: "SUSPENDED", deletedAt: null },
    });
    const expiredCount = await prisma.member.count({
      where: { gymId: admin.id, status: "EXPIRED", deletedAt: null },
    });
    const totalMembers = activeCount + suspendedCount + expiredCount;

    // 5. عدد اللاعبين الجدد هذا الشهر
    const newMembersThisMonth = await prisma.member.count({
      where: {
        gymId: admin.id,
        createdAt: {
          gte: startOfCurrentMonth,
          lte: endOfCurrentMonth,
        },
        deletedAt: null,
      },
    });

    // 6. بيانات آخر 6 أشهر (تضم الشهر الحالي والخمسة أشهر السابقة)
    const monthlyStats = [];
    for (let i = 5; i >= 0; i--) {
      const targetMonthDate = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const startOfMonth = new Date(targetMonthDate.getFullYear(), targetMonthDate.getMonth(), 1, 0, 0, 0, 0);
      const endOfMonth = new Date(targetMonthDate.getFullYear(), targetMonthDate.getMonth() + 1, 0, 23, 59, 59, 999);

      // مجموع إيرادات هذا الشهر المحدود
      const revSum = await prisma.subscription.aggregate({
        _sum: { pricePaid: true },
        where: {
          createdAt: { gte: startOfMonth, lte: endOfMonth },
          member: { gymId: admin.id, deletedAt: null },
        },
      });

      // عدد المشتركين الجدد في هذا الشهر المحدود
      const membersAdded = await prisma.member.count({
        where: {
          gymId: admin.id,
          createdAt: { gte: startOfMonth, lte: endOfMonth },
          deletedAt: null,
        },
      });

      const monthName = startOfMonth.toLocaleDateString("ar-IQ", { month: "long" });

      monthlyStats.push({
        month: monthName,
        year: startOfMonth.getFullYear(),
        revenue: revSum._sum.pricePaid || 0,
        newMembers: membersAdded,
      });
    }

    // 7. الباقات الأكثر مبيعاً (شعبية الباقات) بين المشتركين الحاليين
    const membersWithPackages = await prisma.member.findMany({
      where: {
        gymId: admin.id,
        deletedAt: null,
        packageId: { not: null },
        status: "ACTIVE", // نركز على المشتركين النشطين حالياً
      },
      include: {
        package: true,
      },
    });

    const packageCounts = {};
    membersWithPackages.forEach((m) => {
      const name = m.package?.name || "باقة غير معروفة";
      packageCounts[name] = (packageCounts[name] || 0) + 1;
    });

    const popularPackages = Object.entries(packageCounts)
      .map(([name, count]) => ({
        name,
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // أفضل 5 باقات

    // 8. آخر 10 معاملات مالية أو اشتراكات تم إضافتها
    const latestSubscriptions = await prisma.subscription.findMany({
      where: {
        member: {
          gymId: admin.id,
          deletedAt: null,
        },
      },
      include: {
        member: true,
        package: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 10,
    });

    return {
      success: true,
      data: {
        summary: {
          actualRevenue,
          expectedRevenue,
          totalProjectedRevenue,
          newMembersThisMonth,
          activeCount,
          suspendedCount,
          expiredCount,
          totalMembers,
        },
        monthlyStats,
        popularPackages,
        latestTransactions: latestSubscriptions.map((s) => ({
          id: s.id,
          memberName: s.member.name,
          packageName: s.package.name,
          pricePaid: s.pricePaid,
          startDate: s.startDate.toISOString(),
          endDate: s.endDate.toISOString(),
          createdAt: s.createdAt.toISOString(),
        })),
      },
    };
  } catch (error) {
    console.error("getAnalysisData error:", error);
    return {
      success: false,
      error: "حدث خطأ غير متوقع أثناء تحميل تقارير الجيم",
    };
  }
}
