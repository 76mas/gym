"use server";

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import { revalidatePath, unstable_cache, revalidateTag } from "next/cache";

// ─────────────────────────────────────────────
//  GET — جلب جميع الفئات مع عدد منتجاتها للجم الحالي
// ─────────────────────────────────────────────
export async function getCategories() {
  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const getCachedCategories = unstable_cache(
      async (gId) => {
        return prisma.category.findMany({
          where: { gymId: gId },
          orderBy: { createdAt: "desc" },
          include: {
            _count: {
              select: { products: { where: { deleteAt: null, gymId: gId } } },
            },
          },
        });
      },
      [`shop-categories-${admin.id}`],
      {
        tags: [`shop-categories-${admin.id}`, "shop-categories"],
        revalidate: 3600,
      }
    );

    const categories = await getCachedCategories(gymId);

    return { success: true, data: categories };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("[getCategories]", error);
    return { success: false, message: "حدث خطأ أثناء جلب الفئات" };
  }
}

// ─────────────────────────────────────────────
//  POST — إنشاء فئة جديدة
// ─────────────────────────────────────────────
export async function createCategory(formData) {
  const name = formData?.name?.trim();

  if (!name) {
    return { success: false, message: "اسم الفئة مطلوب" };
  }

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    // تحقق من عدم تكرار الاسم للجم نفسه
    const existing = await prisma.category.findFirst({
      where: { name: { equals: name, mode: "insensitive" }, gymId },
    });

    if (existing) {
      return { success: false, message: "هذه الفئة موجودة مسبقاً" };
    }

    const category = await prisma.category.create({
      data: { name, gymId },
    });

    revalidateTag(`shop-categories-${admin.id}`);
    revalidateTag("shop-categories");
    revalidatePath("/shopadmin/categories");
    return { success: true, data: category, message: "تم إنشاء الفئة بنجاح" };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("[createCategory]", error);
    return { success: false, message: "حدث خطأ أثناء إنشاء الفئة" };
  }
}

// ─────────────────────────────────────────────
//  UPDATE — تعديل اسم فئة موجودة
// ─────────────────────────────────────────────
export async function updateCategory(id, formData) {
  const name = formData?.name?.trim();

  if (!id || !name) {
    return { success: false, message: "المعرف واسم الفئة مطلوبان" };
  }

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    // تحقق من وجود الفئة وتطابقها مع الجم
    const existing = await prisma.category.findFirst({ where: { id, gymId } });
    if (!existing) {
      return { success: false, message: "الفئة غير موجودة أو غير مصرح لك بتعديلها" };
    }

    // تحقق من عدم تكرار الاسم مع فئة أخرى لنفس الجم
    const duplicate = await prisma.category.findFirst({
      where: {
        name: { equals: name, mode: "insensitive" },
        gymId,
        NOT: { id },
      },
    });

    if (duplicate) {
      return { success: false, message: "هذا الاسم مستخدم من قِبل فئة أخرى" };
    }

    const updated = await prisma.category.update({
      where: { id },
      data: { name },
    });

    revalidateTag(`shop-categories-${admin.id}`);
    revalidateTag("shop-categories");
    revalidatePath("/shopadmin/categories");
    return { success: true, data: updated, message: "تم تحديث الفئة بنجاح" };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("[updateCategory]", error);
    return { success: false, message: "حدث خطأ أثناء تحديث الفئة" };
  }
}

// ─────────────────────────────────────────────
//  DELETE — حذف فئة
// ─────────────────────────────────────────────
export async function deleteCategory(id) {
  if (!id) {
    return { success: false, message: "المعرف مطلوب" };
  }

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const existing = await prisma.category.findFirst({ where: { id, gymId } });
    if (!existing) {
      return { success: false, message: "الفئة غير موجودة أو غير مصرح لك بحذفها" };
    }

    // فك ربط المنتجات أولاً الخاصة بهذا الجم
    await prisma.product.updateMany({
      where: { categoryId: id, gymId },
      data: { categoryId: null },
    });

    await prisma.category.delete({ where: { id } });

    revalidateTag(`shop-categories-${admin.id}`);
    revalidateTag("shop-categories");
    revalidatePath("/shopadmin/categories");
    return { success: true, message: "تم حذف الفئة بنجاح" };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("[deleteCategory]", error);
    return { success: false, message: "حدث خطأ أثناء حذف الفئة" };
  }
}

