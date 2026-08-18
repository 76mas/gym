"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import bcrypt from "bcrypt";

// ─── 1. جلب قائمة الأدمنز مع الفروع ─────────────────────────────────────────
export async function getAdmins() {
  try {
    const auth = await verifyAuth();
    if (!auth) {
      return {
        success: false,
        error: "غير مصرح بالدخول",
        unauthorized: true,
        isBlocked: true,
      };
    }

    // التحقق من أن المستخدم سوبر أدمن
    if (!auth.isSuperAdmin) {
      const gym = await prisma.gym.findUnique({
        where: { id: auth.gymId || auth.id },
        select: { name: true, logoUrl: true },
      });

      return {
        success: false,
        error: "غير مصرح لك بالوصول إلى إدارة المسؤولين",
        unauthorized: true,
        isBlocked: true,
        gymInfo: {
          name: gym?.name || auth.name || "النادي الرياضي",
          logoUrl: gym?.logoUrl || auth.logoUrl || null,
        },
      };
    }

    const [admins, branches] = await Promise.all([
      prisma.admin.findMany({
        where: { gymId: auth.id },
        include: {
          branch: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.branch.findMany({
        where: { gymId: auth.id },
        select: {
          id: true,
          name: true,
        },
        orderBy: { name: "asc" },
      }),
    ]);

    return {
      success: true,
      currentUser: {
        isPrimaryOwner: !auth.adminId,
        adminId: auth.adminId || null,
      },
      admins: admins.map((a) => ({
        id: a.id,
        name: a.name,
        phone: a.phone,
        role: a.role,
        isActive: a.isActive,
        branchId: a.branchId,
        branchName: a.branch?.name || null,
        createdAt: a.createdAt.toISOString(),
      })),
      branches: branches.map((b) => ({
        id: b.id,
        name: b.name,
      })),
    };
  } catch (error) {
    console.error("getAdmins error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "فشل تحميل بيانات المسؤولين" };
  }
}

// ─── 2. إضافة أدمن جديد ───────────────────────────────────────────────────────
export async function createAdmin(data) {
  try {
    const auth = await verifyAuth();

    if (!auth.isSuperAdmin) {
      return { success: false, error: "غير مصرح لك بإضافة مسؤول جديد" };
    }

    const { name, phone, password, role = "BRANCH_ADMIN", branchId } = data;

    if (!name?.trim() || !phone?.trim() || !password?.trim()) {
      return { success: false, error: "يرجى ملء جميع الحقول المطلوبة" };
    }

    const trimmedPhone = phone.trim();

    // التحقق من صيغة رقم الهاتف
    if (!trimmedPhone.startsWith("07")) {
      return { success: false, error: "رقم الهاتف يجب أن يبدأ بـ 07" };
    }
    if (trimmedPhone.length !== 11) {
      return { success: false, error: "رقم الهاتف يجب أن يكون 11 رقماً بالضبط" };
    }

    // التحقق من طول كلمة المرور
    if (password.trim().length < 6) {
      return { success: false, error: "كلمة المرور يجب أن تكون 6 رموز على الأقل" };
    }

    // التحقق من عدم تكرار رقم الهاتف في الأدمنز أو الجيم
    const [existingAdmin, existingGym] = await Promise.all([
      prisma.admin.findUnique({ where: { phone: trimmedPhone } }),
      prisma.gym.findUnique({ where: { phone: trimmedPhone } }),
    ]);

    if (existingAdmin || existingGym) {
      return { success: false, error: "رقم الهاتف مسجل مسبقاً لمستخدم آخر" };
    }

    // إذا كان أدمن فرع، يجب تحديد فرع موجود وتابع لنفس الجيم
    let validBranchId = null;
    if (role === "BRANCH_ADMIN") {
      if (!branchId) {
        return { success: false, error: "يرجى تحديد الفرع التابع له هذا المسؤول" };
      }
      const branch = await prisma.branch.findFirst({
        where: { id: branchId, gymId: auth.id },
      });
      if (!branch) {
        return { success: false, error: "الفرع المحدد غير موجود" };
      }
      validBranchId = branch.id;
    }

    const hashedPassword = await bcrypt.hash(password.trim(), 10);

    const newAdmin = await prisma.admin.create({
      data: {
        gymId: auth.id,
        name: name.trim(),
        phone: trimmedPhone,
        password: hashedPassword,
        role: role,
        branchId: validBranchId,
        isActive: true,
      },
      include: {
        branch: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return {
      success: true,
      admin: {
        id: newAdmin.id,
        name: newAdmin.name,
        phone: newAdmin.phone,
        role: newAdmin.role,
        isActive: newAdmin.isActive,
        branchId: newAdmin.branchId,
        branchName: newAdmin.branch?.name || null,
        createdAt: newAdmin.createdAt.toISOString(),
      },
    };
  } catch (error) {
    console.error("createAdmin error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "فشل إضافة المسؤول" };
  }
}

// ─── 3. تعديل بيانات الأدمن ──────────────────────────────────────────────────
export async function updateAdmin(id, data) {
  try {
    const auth = await verifyAuth();

    if (!auth.isSuperAdmin) {
      return { success: false, error: "غير مصرح لك بتعديل بيانات المسؤول" };
    }

    const existing = await prisma.admin.findFirst({
      where: { id, gymId: auth.id },
    });

    if (!existing) {
      return { success: false, error: "المسؤول غير موجود" };
    }

    // لا يمكن للمسؤول تعديل حسابه الحالي من صفحة المسؤولين
    if (auth.adminId && auth.adminId === id) {
      return { success: false, error: "لا يمكنك تعديل بيانات حسابك الحالي من هنا" };
    }

    const { name, phone, password, role, branchId, isActive } = data;
    const trimmedPhone = phone?.trim();

    if (trimmedPhone && trimmedPhone !== existing.phone) {
      // التحقق من صيغة رقم الهاتف عند التعديل
      if (!trimmedPhone.startsWith("07")) {
        return { success: false, error: "رقم الهاتف يجب أن يبدأ بـ 07" };
      }
      if (trimmedPhone.length !== 11) {
        return { success: false, error: "رقم الهاتف يجب أن يكون 11 رقماً بالضبط" };
      }
      const [existingAdmin, existingGym] = await Promise.all([
        prisma.admin.findUnique({ where: { phone: trimmedPhone } }),
        prisma.gym.findUnique({ where: { phone: trimmedPhone } }),
      ]);
      if (existingAdmin || existingGym) {
        return { success: false, error: "رقم الهاتف مسجل مسبقاً لمستخدم آخر" };
      }
    }

    let validBranchId = existing.branchId;
    const targetRole = role || existing.role;

    if (targetRole === "BRANCH_ADMIN") {
      const targetBranchId = branchId !== undefined ? branchId : existing.branchId;
      if (!targetBranchId) {
        return { success: false, error: "يرجى تحديد الفرع التابع له هذا المسؤول" };
      }
      const branch = await prisma.branch.findFirst({
        where: { id: targetBranchId, gymId: auth.id },
      });
      if (!branch) {
        return { success: false, error: "الفرع المحدد غير موجود" };
      }
      validBranchId = branch.id;
    } else {
      validBranchId = null;
    }

    const updateData = {
      name: name ? name.trim() : existing.name,
      phone: trimmedPhone || existing.phone,
      role: targetRole,
      branchId: validBranchId,
      isActive: isActive !== undefined ? Boolean(isActive) : existing.isActive,
    };

    if (password && password.trim().length > 0) {
      if (password.trim().length < 6) {
        return { success: false, error: "كلمة المرور يجب أن تكون 6 رموز على الأقل" };
      }
      updateData.password = await bcrypt.hash(password.trim(), 10);
    }

    const updated = await prisma.admin.update({
      where: { id },
      data: updateData,
      include: {
        branch: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return {
      success: true,
      admin: {
        id: updated.id,
        name: updated.name,
        phone: updated.phone,
        role: updated.role,
        isActive: updated.isActive,
        branchId: updated.branchId,
        branchName: updated.branch?.name || null,
        createdAt: updated.createdAt.toISOString(),
      },
    };
  } catch (error) {
    console.error("updateAdmin error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "فشل تحديث بيانات المسؤول" };
  }
}

// ─── 4. تبديل حالة التفعيل (تجميد/تفعيل) ──────────────────────────────────────
export async function toggleAdminStatus(id, isActive) {
  try {
    const auth = await verifyAuth();

    if (!auth.isSuperAdmin) {
      return { success: false, error: "غير مصرح لك بتغيير حالة المسؤول" };
    }

    // لا يمكن للمسؤول تعطيل حسابه الحالي
    if (auth.adminId && auth.adminId === id) {
      return { success: false, error: "لا يمكنك تعطيل حسابك الحالي" };
    }

    const existing = await prisma.admin.findFirst({
      where: { id, gymId: auth.id },
    });

    if (!existing) {
      return { success: false, error: "المسؤول غير موجود" };
    }

    // إذا لم يكن المالك الأساسي، لا يمكنه تعطيل سوبر أدمن آخر
    if (auth.adminId && existing.role === "SUPER_ADMIN") {
      return { success: false, error: "فقط مالك النادي الأساسي يمكنه تعطيل حساب السوبر أدمن" };
    }

    const updated = await prisma.admin.update({
      where: { id },
      data: { isActive: Boolean(isActive) },
    });

    return { success: true, isActive: updated.isActive };
  } catch (error) {
    console.error("toggleAdminStatus error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "فشل تغيير حالة المسؤول" };
  }
}

// ─── 5. حذف الأدمن ──────────────────────────────────────────────────────────
export async function deleteAdmin(id) {
  try {
    const auth = await verifyAuth();

    if (!auth.isSuperAdmin) {
      return { success: false, error: "غير مصرح لك بحذف المسؤول" };
    }

    // لا يمكن للمسؤول حذف حسابه الحالي
    if (auth.adminId && auth.adminId === id) {
      return { success: false, error: "لا يمكنك حذف حسابك الحالي" };
    }

    const existing = await prisma.admin.findFirst({
      where: { id, gymId: auth.id },
    });

    if (!existing) {
      return { success: false, error: "المسؤول غير موجود" };
    }

    // إذا لم يكن المالك الأساسي، لا يمكنه حذف سوبر أدمن آخر
    if (auth.adminId && existing.role === "SUPER_ADMIN") {
      return { success: false, error: "فقط مالك النادي الأساسي يمكنه حذف حساب السوبر أدمن" };
    }

    await prisma.admin.delete({
      where: { id },
    });

    return { success: true };
  } catch (error) {
    console.error("deleteAdmin error:", error);
    if (error.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return { success: false, error: "فشل حذف المسؤول" };
  }
}
