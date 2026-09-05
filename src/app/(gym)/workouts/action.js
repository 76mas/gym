"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import { autoExpireMembers } from "../members/action";
import { sendWhatsAppMessage } from "@/lib/whatsapp";
import { unstable_cache, revalidateTag } from "next/cache";
import { fetchExercisesFromDb } from "@/lib/exerciseDb";

/**
 * جلب تفاصيل الصالة الرياضية وقائمة جميع اللاعبين لعرضهم في فورم المناهج
 */
export async function getGymAndMembers(branchFilter = "ALL") {
  try {
    const admin = await verifyAuth();

    // Automatically check and update expired members
    await autoExpireMembers(admin.id);

    const effectiveBranchId =
      admin.role === "BRANCH_ADMIN"
        ? admin.branchId
        : branchFilter &&
          branchFilter !== "ALL" &&
          branchFilter !== 0 &&
          branchFilter !== "0"
        ? branchFilter
        : null;

    const members = await prisma.member.findMany({
      where: {
        gymId: admin.id,
        deletedAt: null,
        ...(effectiveBranchId ? { branchId: effectiveBranchId } : {}),
      },
      orderBy: { name: "asc" },
      include: {
        branch: { select: { id: true, name: true } },
      },
    });

    return {
      success: true,
      currentUser: {
        role: admin.role,
        isSuperAdmin: admin.isSuperAdmin,
        branchId: admin.branchId,
        branchName: admin.branchName,
      },
      gym: {
        id: admin.id,
        name: admin.name,
        phone: admin.phone,
        logoUrl: admin.logoUrl,
        courseCoverUrl: admin.courseCoverUrl,
        uniqueName: admin.uniqueName,
        managerName: admin.managerName,
        address: admin.address,
      },
      members: JSON.parse(JSON.stringify(members)),
    };
  } catch (error) {
    console.error("getGymAndMembers error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return {
      success: false,
      error: "حدث خطأ أثناء تحميل بيانات الصالة واللاعبين",
    };
  }
}

/**
 * البحث عن اللاعبين من الباك إند (يدعم الفلترة باسم اللاعب ورقم الهاتف والفرع) - يستثني المحذوفين
 */
export async function searchMembers(query = "", branchFilter = "ALL") {
  try {
    const admin = await verifyAuth();

    const effectiveBranchId =
      admin.role === "BRANCH_ADMIN"
        ? admin.branchId
        : branchFilter &&
          branchFilter !== "ALL" &&
          branchFilter !== 0 &&
          branchFilter !== "0"
        ? branchFilter
        : null;

    const where = {
      gymId: admin.id,
      deletedAt: null, // استثناء اللاعبين المحذوفين
      ...(effectiveBranchId ? { branchId: effectiveBranchId } : {}),
    };

    if (query) {
      where.OR = [
        { name: { contains: query, mode: "insensitive" } },
        { phone: { contains: query, mode: "insensitive" } },
      ];
    }

    const members = await prisma.member.findMany({
      where,
      take: 20, // جلب 20 لاعب كحد أقصى عشان السرعة
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        phone: true,
        branchId: true,
        branch: { select: { id: true, name: true } },
      },
    });

    return {
      success: true,
      members: JSON.parse(JSON.stringify(members)),
    };
  } catch (error) {
    console.error("searchMembers error:", error);
    return {
      success: false,
      error: "حدث خطأ أثناء البحث عن المشتركين",
      members: [],
    };
  }
}

/**
 * جلب جميع المناهج التدريبية للجم الحالي مع دعم البحث والفلترة بالفرع
 */
export async function getWorkoutPlans(search = "", branchFilter = "ALL") {
  try {
    const admin = await verifyAuth();

    const effectiveBranchId =
      admin.role === "BRANCH_ADMIN"
        ? admin.branchId
        : branchFilter &&
          branchFilter !== "ALL" &&
          branchFilter !== 0 &&
          branchFilter !== "0"
        ? branchFilter
        : null;

    const getCachedPlans = unstable_cache(
      async (gymId, searchStr, branchId) => {
        const where = {
          gymId,
          deletedAt: null,
          ...(branchId ? { branchId } : {}),
        };
        if (searchStr) {
          where.OR = [
            { title: { contains: searchStr, mode: "insensitive" } },
            {
              member: {
                OR: [
                  { name: { contains: searchStr, mode: "insensitive" } },
                  { phone: { contains: searchStr, mode: "insensitive" } },
                ],
              },
            },
          ];
        }
        return prisma.workoutPlan.findMany({
          where,
          include: {
            member: {
              include: {
                branch: { select: { id: true, name: true } },
              },
            },
            branch: {
              select: { id: true, name: true },
            },
            days: {
              orderBy: { id: "asc" },
            },
          },
          orderBy: { createdAt: "desc" },
        });
      },
      [`workouts-${admin.id}-${search}-${effectiveBranchId || "all"}`],
      {
        tags: [`workouts-${admin.id}`, "workouts"],
        revalidate: 3600,
      }
    );

    const plans = await getCachedPlans(admin.id, search, effectiveBranchId);

    return {
      success: true,
      currentUser: {
        role: admin.role,
        isSuperAdmin: admin.isSuperAdmin,
        branchId: admin.branchId,
        branchName: admin.branchName,
      },
      plans: JSON.parse(JSON.stringify(plans)),
    };
  } catch (error) {
    console.error("getWorkoutPlans error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء جلب مناهج التدريب" };
  }
}

/**
 * إنشاء منهج تدريبي جديد
 */
export async function createWorkoutPlan(data) {
  try {
    const admin = await verifyAuth();

    if (!data.memberId) {
      return { success: false, error: "يرجى اختيار اللاعب المستهدف" };
    }

    if (!data.title) {
      return { success: false, error: "يرجى إدخال عنوان المنهج" };
    }

    // تحديد الفرع الخاص بالمنهاج
    let assignedBranchId = null;
    if (admin.role === "BRANCH_ADMIN") {
      assignedBranchId = admin.branchId;
    } else if (data.branchId) {
      assignedBranchId = data.branchId;
    } else if (data.memberId) {
      const member = await prisma.member.findUnique({
        where: { id: data.memberId },
        select: { branchId: true },
      });
      assignedBranchId = member?.branchId || null;
    }

    if (!assignedBranchId) {
      const gymBranches = await prisma.branch.findMany({
        where: { gymId: admin.id },
        select: { id: true },
      });
      if (gymBranches.length === 1) {
        assignedBranchId = gymBranches[0].id;
      }
    }

    const newPlan = await prisma.workoutPlan.create({
      data: {
        gymId: admin.id,
        memberId: data.memberId,
        branchId: assignedBranchId,
        title: data.title,
        notes: data.notes || "",
        days: {
          create: (data.days || []).map((d) => ({
            dayName: d.dayName,
            exercises: d.exercises || [], // يتم تخزين التمارين كـ JSON
          })),
        },
      },
      include: {
        member: {
          include: {
            branch: { select: { id: true, name: true } },
          },
        },
        branch: { select: { id: true, name: true } },
        days: true,
      },
    });

    revalidateTag(`workouts-${admin.id}`);
    revalidateTag("workouts");

    return {
      success: true,
      plan: JSON.parse(JSON.stringify(newPlan)),
    };
  } catch (error) {
    console.error("createWorkoutPlan error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء إنشاء المنهج التدريبي" };
  }
}

/**
 * تحديث منهج تدريبي موجود
 */
export async function updateWorkoutPlan(id, data) {
  try {
    const admin = await verifyAuth();

    // التحقق من الملكية
    const existing = await prisma.workoutPlan.findFirst({
      where: { id, gymId: admin.id },
    });

    if (!existing) {
      return {
        success: false,
        error: "المنهج التدريبي غير موجود أو لا تملك صلاحية تعديله",
      };
    }

    if (
      admin.role === "BRANCH_ADMIN" &&
      existing.branchId &&
      existing.branchId !== admin.branchId
    ) {
      return {
        success: false,
        error: "غير مصرح لك بتعديل منهج تابع لفرع آخر",
      };
    }

    // تحديد الفرع المحدث
    let updatedBranchId = existing.branchId;
    if (admin.role === "BRANCH_ADMIN") {
      updatedBranchId = admin.branchId;
    } else if (data.branchId !== undefined) {
      updatedBranchId = data.branchId;
    } else if (data.memberId && data.memberId !== existing.memberId) {
      const member = await prisma.member.findUnique({
        where: { id: data.memberId },
        select: { branchId: true },
      });
      updatedBranchId = member?.branchId || null;
    }

    // نستخدم transaction لحذف الأيام القديمة وإضافة الأيام الجديدة وتعديل تفاصيل الكورس
    await prisma.$transaction([
      prisma.workoutDay.deleteMany({
        where: { workoutPlanId: id },
      }),
      prisma.workoutPlan.update({
        where: { id },
        data: {
          title: data.title,
          notes: data.notes || "",
          memberId: data.memberId,
          branchId: updatedBranchId,
          days: {
            create: (data.days || []).map((d) => ({
              dayName: d.dayName,
              exercises: d.exercises || [],
            })),
          },
        },
      }),
    ]);

    // جلب الكورس المحدث بالكامل لإرجاعه للفرونت
    const updatedPlan = await prisma.workoutPlan.findUnique({
      where: { id },
      include: {
        member: {
          include: {
            branch: { select: { id: true, name: true } },
          },
        },
        branch: { select: { id: true, name: true } },
        days: {
          orderBy: { id: "asc" },
        },
      },
    });

    revalidateTag(`workouts-${admin.id}`);
    revalidateTag("workouts");

    return {
      success: true,
      plan: JSON.parse(JSON.stringify(updatedPlan)),
    };
  } catch (error) {
    console.error("updateWorkoutPlan error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء تعديل المنهج التدريبي" };
  }
}

/**
 * حذف منهج تدريبي
 */
export async function deleteWorkoutPlan(id) {
  try {
    const admin = await verifyAuth();

    // التحقق من الملكية
    const existing = await prisma.workoutPlan.findFirst({
      where: { id, gymId: admin.id },
    });

    if (!existing) {
      return {
        success: false,
        error: "المنهج التدريبي غير موجود أو لا تملك صلاحية حذفه",
      };
    }

    if (
      admin.role === "BRANCH_ADMIN" &&
      existing.branchId &&
      existing.branchId !== admin.branchId
    ) {
      return {
        success: false,
        error: "غير مصرح لك بحذف منهج تابع لفرع آخر",
      };
    }

    await prisma.workoutPlan.delete({
      where: { id },
    });

    revalidateTag(`workouts-${admin.id}`);
    revalidateTag("workouts");

    return { success: true };
  } catch (error) {
    console.error("deleteWorkoutPlan error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "حدث خطأ أثناء حذف المنهج التدريبي" };
  }
}

/**
 * إرسال رابط المنهج التدريبي للاعب عبر الواتساب
 */
export async function sendWorkoutWhatsApp(phone, memberName, planId, origin) {
  try {
    const admin = await verifyAuth(); // التأكد من أن المستخدم مصرح له

    // بناء الرابط
    const appUrl = (origin || process.env.NEXT_PUBLIC_APP_URL || "").replace(/\/$/, "");
    const link = `${appUrl}/view/${planId}`;
    
    // تنسيق نص الرسالة
    const text = `مرحباً ${memberName}! 👋\n\nإليك رابط الكورس التدريبي الخاص بك:\n${link}\n\nبالتوفيق! 💪🔥`;

    const result = await sendWhatsAppMessage(phone, text);
    return result;
  } catch (error) {
    console.error("sendWorkoutWhatsApp error:", error);
    return { success: false, error: error.message || "حدث خطأ أثناء إرسال الرسالة" };
  }
}

/**
 * البحث عن التمارين في مكتبة ExerciseDB OSS مع الترجمة والتخزين المؤقت
 */
export async function searchExerciseLibrary(params) {
  try {
    return await fetchExercisesFromDb(params);
  } catch (error) {
    console.error("searchExerciseLibrary error:", error);
    return {
      success: false,
      error: "حدث خطأ أثناء استعلام مكتبة التمارين",
      exercises: [],
    };
  }
}

