"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import { autoExpireMembers } from "../members/action";

export async function getAnalysisData(branchFilter = "ALL") {
  try {
    const admin = await verifyAuth();
    if (!admin) {
      return { success: false, error: "غير مصرح بالدخول" };
    }

    const gymId = admin.gymId || admin.id;

    // تحديد ما إذا كان الفلتر المختار هو "كل الفروع" (قيمة 0 أو ALL أو null)
    const isAllBranches =
      !branchFilter ||
      branchFilter === "ALL" ||
      branchFilter === "0" ||
      branchFilter === 0;

    // تحديد الفرع الفعلي للفلترة
    const effectiveBranchId =
      admin.role === "BRANCH_ADMIN"
        ? admin.branchId
        : isAllBranches
        ? null
        : String(branchFilter);

    // جلب معلومات الفرع المحدد في حال وُجد
    let branchInfo = null;
    if (effectiveBranchId) {
      const branch = await prisma.branch.findUnique({
        where: { id: effectiveBranchId },
        select: { id: true, name: true },
      });
      if (branch) {
        branchInfo = branch;
      }
    }

    // تحديث الأعضاء المنتهية اشتراكاتهم تلقائياً للتأكد من دقة البيانات
    await autoExpireMembers(gymId);

    const today = new Date();

    // 1. حساب حدود الشهر الحالي
    const startOfCurrentMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      1,
      0,
      0,
      0,
      0
    );
    const endOfCurrentMonth = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      0,
      23,
      59,
      59,
      999
    );

    // بناء شرط الفرع للعضو
    const memberBranchCondition = effectiveBranchId
      ? { branchId: effectiveBranchId }
      : {};

    // 2. الإيرادات المحصلة بالفعل هذا الشهر
    const actualSubPaid = await prisma.subscription.aggregate({
      _sum: {
        pricePaid: true,
      },
      where: {
        startDate: {
          gte: startOfCurrentMonth,
          lte: endOfCurrentMonth,
        },
        member: {
          gymId: gymId,
          deletedAt: null,
          ...memberBranchCondition,
        },
      },
    });
    const actualRevenue = actualSubPaid._sum.pricePaid || 0;

    // 3. الإيرادات المتوقعة من الاشتراكات التي تنتهي هذا الشهر ولم تُجدد بعد
    const expectedMembers = await prisma.member.findMany({
      where: {
        gymId: gymId,
        deletedAt: null,
        status: { in: ["ACTIVE", "EXPIRED"] },
        endDate: {
          gte: startOfCurrentMonth,
          lte: endOfCurrentMonth,
        },
        ...memberBranchCondition,
      },
      include: {
        package: true,
      },
    });

    // نحسب قيمة تجديد باقاتهم الحالية
    const expectedRevenue = expectedMembers.reduce((sum, member) => {
      return sum + (member.package?.price || 0);
    }, 0);

    const totalProjectedRevenue = actualRevenue + expectedRevenue;

    // 4. أعداد المشتركين حسب الحالات
    const activeCount = await prisma.member.count({
      where: {
        gymId: gymId,
        status: "ACTIVE",
        deletedAt: null,
        ...memberBranchCondition,
      },
    });
    const suspendedCount = await prisma.member.count({
      where: {
        gymId: gymId,
        status: "SUSPENDED",
        deletedAt: null,
        ...memberBranchCondition,
      },
    });
    const expiredCount = await prisma.member.count({
      where: {
        gymId: gymId,
        status: "EXPIRED",
        deletedAt: null,
        ...memberBranchCondition,
      },
    });
    const totalMembers = activeCount + suspendedCount + expiredCount;

    // 5. عدد اللاعبين الجدد هذا الشهر
    const newMembersThisMonth = await prisma.member.count({
      where: {
        gymId: gymId,
        createdAt: {
          gte: startOfCurrentMonth,
          lte: endOfCurrentMonth,
        },
        deletedAt: null,
        ...memberBranchCondition,
      },
    });

    // 6. بيانات آخر 6 أشهر
    const monthlyStats = [];
    for (let i = 5; i >= 0; i--) {
      const targetMonthDate = new Date(
        today.getFullYear(),
        today.getMonth() - i,
        1
      );
      const startOfMonth = new Date(
        targetMonthDate.getFullYear(),
        targetMonthDate.getMonth(),
        1,
        0,
        0,
        0,
        0
      );
      const endOfMonth = new Date(
        targetMonthDate.getFullYear(),
        targetMonthDate.getMonth() + 1,
        0,
        23,
        59,
        59,
        999
      );

      // مجموع إيرادات هذا الشهر
      const revSum = await prisma.subscription.aggregate({
        _sum: { pricePaid: true },
        where: {
          startDate: { gte: startOfMonth, lte: endOfMonth },
          member: {
            gymId: gymId,
            deletedAt: null,
            ...memberBranchCondition,
          },
        },
      });

      // عدد المشتركين الجدد في هذا الشهر
      const membersAdded = await prisma.member.count({
        where: {
          gymId: gymId,
          createdAt: { gte: startOfMonth, lte: endOfMonth },
          deletedAt: null,
          ...memberBranchCondition,
        },
      });

      const monthName = startOfMonth.toLocaleDateString("ar-IQ", {
        month: "long",
      });

      monthlyStats.push({
        month: monthName,
        year: startOfMonth.getFullYear(),
        revenue: revSum._sum.pricePaid || 0,
        newMembers: membersAdded,
      });
    }

    // 7. الباقات الأكثر مبيعاً بين المشتركين الحاليين
    const membersWithPackages = await prisma.member.findMany({
      where: {
        gymId: gymId,
        deletedAt: null,
        packageId: { not: null },
        status: "ACTIVE",
        ...memberBranchCondition,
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
      .slice(0, 5);

    // 8. آخر 10 معاملات مالية أو اشتراكات تم إضافتها
    const latestSubscriptions = await prisma.subscription.findMany({
      where: {
        member: {
          gymId: gymId,
          deletedAt: null,
          ...memberBranchCondition,
        },
      },
      include: {
        member: {
          include: {
            branch: true,
          },
        },
        package: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 10,
    });

    // 9. اللاعبون الأكثر تجديداً للاشتراك
    const topRenewingMembersRaw = await prisma.subscription.groupBy({
      by: ["memberId"],
      _count: {
        id: true,
      },
      _sum: {
        pricePaid: true,
      },
      where: {
        member: {
          gymId: gymId,
          deletedAt: null,
          ...memberBranchCondition,
        },
      },
      orderBy: {
        _count: {
          id: "desc",
        },
      },
      take: 10,
    });

    const topRenewingMembers = await Promise.all(
      topRenewingMembersRaw.map(async (item) => {
        const member = await prisma.member.findUnique({
          where: { id: item.memberId },
          select: {
            name: true,
            phone: true,
            status: true,
            branch: {
              select: { name: true },
            },
            package: {
              select: { name: true },
            },
          },
        });
        return {
          memberId: item.memberId,
          name: member?.name || "لاعب غير معروف",
          phone: member?.phone || "",
          status: member?.status || "EXPIRED",
          branchName: member?.branch?.name || null,
          packageName: member?.package?.name || "باقة غير معروفة",
          renewCount: item._count.id,
          totalPaid: item._sum.pricePaid || 0,
        };
      })
    );

    const isSuperAdmin = admin.role === "SUPER_ADMIN" || !admin.adminId;

    // 10. إيرادات وإحصائيات الفروع (متاحة للسوبر أدمن فقط)
    let branchesRevenue = [];
    if (isSuperAdmin) {
      const branches = await prisma.branch.findMany({
        where: {
          gymId: gymId,
        },
        select: {
          id: true,
          name: true,
          address: true,
        },
        orderBy: {
          createdAt: "asc",
        },
      });

      if (branches.length > 0) {
        const numBranches = branches.length;

        // فحص مبالغ واشتراكات الأعضاء المشتركين بكافة الفروع (الذين ليس لديهم branchId مخصص)
        const unassignedMonthSub = await prisma.subscription.aggregate({
          _sum: { pricePaid: true },
          where: {
            startDate: { gte: startOfCurrentMonth, lte: endOfCurrentMonth },
            member: {
              gymId: gymId,
              branchId: null,
              deletedAt: null,
            },
          },
        });

        const unassignedTotalSub = await prisma.subscription.aggregate({
          _sum: { pricePaid: true },
          where: {
            member: {
              gymId: gymId,
              branchId: null,
              deletedAt: null,
            },
          },
        });

        const unassignedActiveCount = await prisma.member.count({
          where: {
            gymId: gymId,
            branchId: null,
            status: "ACTIVE",
            deletedAt: null,
          },
        });

        const unassignedNewMembersCount = await prisma.member.count({
          where: {
            gymId: gymId,
            branchId: null,
            createdAt: { gte: startOfCurrentMonth, lte: endOfCurrentMonth },
            deletedAt: null,
          },
        });

        // توزيع المشتركين والإيرادات المشتركة بالتساوي على الفروع
        const sharedMonthRevPerBranch = (unassignedMonthSub._sum.pricePaid || 0) / numBranches;
        const sharedTotalRevPerBranch = (unassignedTotalSub._sum.pricePaid || 0) / numBranches;
        const sharedActiveMembersPerBranch = Math.round(unassignedActiveCount / numBranches);
        const sharedNewMembersPerBranch = Math.round(unassignedNewMembersCount / numBranches);

        branchesRevenue = await Promise.all(
          branches.map(async (branch) => {
            // إيرادات هذا الشهر المباشرة للفرع
            const directMonthSub = await prisma.subscription.aggregate({
              _sum: { pricePaid: true },
              where: {
                startDate: { gte: startOfCurrentMonth, lte: endOfCurrentMonth },
                member: {
                  gymId: gymId,
                  branchId: branch.id,
                  deletedAt: null,
                },
              },
            });

            // إجمالي الإيرادات الكلية المباشرة للفرع
            const directTotalSub = await prisma.subscription.aggregate({
              _sum: { pricePaid: true },
              where: {
                member: {
                  gymId: gymId,
                  branchId: branch.id,
                  deletedAt: null,
                },
              },
            });

            // عدد الأعضاء النشطين المباشرين في الفرع
            const directActiveMembers = await prisma.member.count({
              where: {
                gymId: gymId,
                branchId: branch.id,
                status: "ACTIVE",
                deletedAt: null,
              },
            });

            // عدد المشتركين الجدد المباشرين هذا الشهر في الفرع
            const directNewMembers = await prisma.member.count({
              where: {
                gymId: gymId,
                branchId: branch.id,
                createdAt: { gte: startOfCurrentMonth, lte: endOfCurrentMonth },
                deletedAt: null,
              },
            });

            const directMonthRevenue = directMonthSub._sum.pricePaid || 0;
            const directTotalRevenue = directTotalSub._sum.pricePaid || 0;

            return {
              branchId: branch.id,
              name: branch.name,
              // دمج الإيرادات المباشرة + الحصة الموزعة بالتساوي من المشتركين العامين
              monthRevenue: directMonthRevenue + sharedMonthRevPerBranch,
              totalRevenue: directTotalRevenue + sharedTotalRevPerBranch,
              activeMembers: directActiveMembers + sharedActiveMembersPerBranch,
              newMembers: directNewMembers + sharedNewMembersPerBranch,
              directMonthRevenue,
              sharedMonthRevenue: sharedMonthRevPerBranch,
            };
          })
        );
      }
    }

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
          branchName: s.member.branch?.name || null,
          packageName: s.package.name,
          pricePaid: s.pricePaid,
          startDate: s.startDate.toISOString(),
          endDate: s.endDate.toISOString(),
          createdAt: s.createdAt.toISOString(),
        })),
        topRenewingMembers,
        branchInfo,
        branchesRevenue: isSuperAdmin ? branchesRevenue : [],
        currentUser: {
          role: admin.role || "SUPER_ADMIN",
          isSuperAdmin: isSuperAdmin,
          isBranchAdmin: admin.role === "BRANCH_ADMIN",
          branchId: admin.branchId || null,
        },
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
