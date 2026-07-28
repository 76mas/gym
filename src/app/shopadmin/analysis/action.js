"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";

export async function getShopAnalysisData() {
  try {
    const admin = await verifyAuth();
    if (!admin) {
      return { success: false, error: "غير مصرح بالدخول" };
    }

    const gymId = admin.id;
    const today = new Date();

    // ─── جلب سعر التوصيل من إعدادات المتجر ──────────────────────────────────
    // سعر التوصيل يعود لشركة التوصيل وليس للمتجر، فيُخصم من الإيرادات
    const shopInfo = await prisma.shopInfo.findUnique({
      where: { gymId },
      select: { deliveryPrice: true },
    });
    const deliveryPrice = Number(shopInfo?.deliveryPrice || 0);

    // ─── حدود الشهر الحالي ────────────────────────────────────────────────────
    const startOfCurrentMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      1,
      0, 0, 0, 0
    );
    const endOfCurrentMonth = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      0,
      23, 59, 59, 999
    );

    // ─── 1. إيرادات الشهر الحالي (بعد خصم التوصيل من كل طلب) ───────────────
    // نجلب الطلبات المكتملة هذا الشهر ونطرح سعر التوصيل من كل طلب
    const completedOrdersThisMonth = await prisma.order.findMany({
      where: {
        gymId,
        status: "COMPLETED",
        createdAt: { gte: startOfCurrentMonth, lte: endOfCurrentMonth },
      },
      select: { totalPrice: true },
    });
    const revenueThisMonth = completedOrdersThisMonth.reduce(
      (sum, o) => sum + Math.max(0, Number(o.totalPrice) - deliveryPrice),
      0
    );

    // ─── 2. إجمالي عدد الطلبات (هذا الشهر) ───────────────────────────────────
    const totalOrdersThisMonth = await prisma.order.count({
      where: {
        gymId,
        createdAt: { gte: startOfCurrentMonth, lte: endOfCurrentMonth },
      },
    });

    // ─── 3. الطلبات حسب الحالة (كلي — لحساب التوزيع للدوناتس) ───────────────
    const [pendingCount, acceptedCount, deliveredCount, completedCount, cancelledCount] = await Promise.all([
      prisma.order.count({ where: { gymId, status: "PENDING" } }),
      prisma.order.count({ where: { gymId, status: "ACCEPTED" } }),
      prisma.order.count({ where: { gymId, status: "DELIVERED" } }),
      prisma.order.count({ where: { gymId, status: "COMPLETED" } }),
      prisma.order.count({ where: { gymId, status: "CANCELLED" } }),
    ]);
    const totalOrdersAll = pendingCount + acceptedCount + deliveredCount + completedCount + cancelledCount;

    // ─── 4. متوسط قيمة الطلب الصافي (بعد خصم التوصيل) ──────────────────────
    const allCompletedOrders = await prisma.order.findMany({
      where: { gymId, status: "COMPLETED" },
      select: { totalPrice: true },
    });
    const totalNetRevenue = allCompletedOrders.reduce(
      (sum, o) => sum + Math.max(0, Number(o.totalPrice) - deliveryPrice),
      0
    );
    const avgOrderValue =
      allCompletedOrders.length > 0
        ? totalNetRevenue / allCompletedOrders.length
        : 0;

    // ─── 5. عدد الزبائن المسجلين (Users) ─────────────────────────────────────
    const totalCustomers = await prisma.user.count({ where: { gymId } });

    // ─── 6. بيانات آخر 6 أشهر (إيرادات صافية + عدد طلبات) ──────────────────
    const monthlyStats = [];
    for (let i = 5; i >= 0; i--) {
      const targetDate = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const startOfMonth = new Date(
        targetDate.getFullYear(),
        targetDate.getMonth(),
        1, 0, 0, 0, 0
      );
      const endOfMonth = new Date(
        targetDate.getFullYear(),
        targetDate.getMonth() + 1,
        0, 23, 59, 59, 999
      );

      // جلب الطلبات المكتملة لهذا الشهر وحساب الإيراد الصافي
      const monthCompletedOrders = await prisma.order.findMany({
        where: {
          gymId,
          status: "COMPLETED",
          createdAt: { gte: startOfMonth, lte: endOfMonth },
        },
        select: { totalPrice: true },
      });
      const monthRevenue = monthCompletedOrders.reduce(
        (sum, o) => sum + Math.max(0, Number(o.totalPrice) - deliveryPrice),
        0
      );

      const ordersCount = await prisma.order.count({
        where: {
          gymId,
          createdAt: { gte: startOfMonth, lte: endOfMonth },
        },
      });

      const monthName = startOfMonth.toLocaleDateString("ar-IQ", {
        month: "long",
      });

      monthlyStats.push({
        month: monthName,
        year: startOfMonth.getFullYear(),
        revenue: monthRevenue,
        ordersCount,
      });
    }

    // ─── 7. أكثر 5 منتجات مبيعاً (بناءً على مجموع الكميات المباعة) ───────────
    const topProductsRaw = await prisma.orderItem.groupBy({
      by: ["productId"],
      _sum: { quantity: true },
      where: {
        order: { gymId },
      },
      orderBy: { _sum: { quantity: "desc" } },
      take: 5,
    });

    const topProducts = await Promise.all(
      topProductsRaw.map(async (item) => {
        const product = await prisma.product.findUnique({
          where: { id: item.productId },
          select: {
            name: true,
            price: true,
            endPrice: true,
            productImages: { select: { image: true }, take: 1 },
          },
        });
        return {
          productId: item.productId,
          name: product?.name || "منتج غير معروف",
          price: Number(product?.endPrice || product?.price || 0),
          soldQty: item._sum.quantity || 0,
          image: product?.productImages?.[0]?.image || null,
        };
      })
    );

    // ─── 8. آخر 10 طلبات ──────────────────────────────────────────────────────
    const latestOrders = await prisma.order.findMany({
      where: { gymId },
      orderBy: { createdAt: "desc" },
      take: 10,
      select: {
        id: true,
        name: true,
        phoneNumber: true,
        status: true,
        totalPrice: true,
        createdAt: true,
        _count: { select: { items: true } },
      },
    });

    // ─── 9. أكثر الزبائن شراءً ────────────────────────────────────────────────
    const topCustomersRaw = await prisma.order.groupBy({
      by: ["userId"],
      _count: { id: true },
      _sum: { totalPrice: true },
      where: {
        gymId,
        userId: { not: null },
      },
      orderBy: { _count: { id: "desc" } },
      take: 10,
    });

    const topCustomers = await Promise.all(
      topCustomersRaw.map(async (item) => {
        const user = await prisma.user.findUnique({
          where: { id: item.userId },
          select: { name: true, phone: true },
        });
        // خصم التوصيل من إجمالي مدفوعات كل زبون
        const grossPaid = Number(item._sum.totalPrice || 0);
        const netPaid = Math.max(0, grossPaid - deliveryPrice * item._count.id);
        return {
          userId: item.userId,
          name: user?.name || "زبون غير مسجل",
          phone: user?.phone || "",
          orderCount: item._count.id,
          totalPaid: netPaid,
        };
      })
    );

    return {
      success: true,
      data: {
        summary: {
          revenueThisMonth,
          totalOrdersThisMonth,
          avgOrderValue,
          totalCustomers,
          totalOrdersAll,
        },
        orderStatusDistribution: {
          pendingCount,
          acceptedCount,
          deliveredCount,
          completedCount,
          cancelledCount,
          totalOrdersAll,
        },
        monthlyStats,
        topProducts,
        latestOrders: latestOrders.map((o) => ({
          id: o.id,
          name: o.name,
          phoneNumber: o.phoneNumber,
          status: o.status,
          // نعرض المبلغ الصافي للمتجر (بدون التوصيل) في حالة الطلبات المكتملة
          totalPrice:
            o.status === "COMPLETED"
              ? Math.max(0, Number(o.totalPrice) - deliveryPrice)
              : Number(o.totalPrice),
          createdAt: o.createdAt.toISOString(),
          itemsCount: o._count.items,
        })),
        topCustomers,
      },
    };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    console.error("getShopAnalysisData error:", error);
    return {
      success: false,
      error: "حدث خطأ غير متوقع أثناء تحميل تقارير المتجر",
    };
  }
}
