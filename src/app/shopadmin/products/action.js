'use server';

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import { revalidatePath, unstable_cache, revalidateTag } from 'next/cache';

// ─── مساعد: حذف صورة من Uploadcare ──────────────────────
async function deleteFromUploadcare(uuid) {
  if (!uuid) return;
  try {
    await fetch(`https://api.uploadcare.com/files/${uuid}/`, {
      method: 'DELETE',
      headers: {
        Authorization: `Uploadcare.Simple ${process.env.NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY}:${process.env.UPLOADCARE_SECRET_KEY}`,
        Accept: 'application/vnd.uploadcare-v0.7+json',
      },
    });
  } catch (e) {
    console.error('[deleteFromUploadcare]', e);
  }
}

// استخراج UUID من رابط Uploadcare
function extractUuid(url) {
  const match = url?.match(
    /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i
  );
  return match ? match[1] : null;
}

// ── Helper: يحوّل Decimal → Number و Date → string ────────────
function serializeProduct(p) {
  return {
    ...p,
    price:     Number(p.price),
    endPrice:  Number(p.endPrice),
    createdAt: p.createdAt?.toISOString?.() ?? String(p.createdAt),
    updatedAt: p.updatedAt?.toISOString?.() ?? String(p.updatedAt),
    deleteAt:  p.deleteAt ? (p.deleteAt?.toISOString?.() ?? String(p.deleteAt)) : null,
  };
}

// ─────────────────────────────────────────────
//  GET — جلب جميع المنتجات مع باجنيشن
// ─────────────────────────────────────────────
export async function getProducts(search = "", categoryId = "ALL", page = null, limit = null) {
  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const getCachedProducts = unstable_cache(
      async (gId, searchStr, catId, p, l) => {
        const where = { deleteAt: null, gymId: gId };

        if (catId && catId !== 'ALL') {
          where.categoryId = Number(catId);
        }

        if (searchStr && searchStr.trim() !== '') {
          const searchTrimmed = searchStr.trim();
          where.OR = [
            { name: { contains: searchTrimmed, mode: 'insensitive' } },
            { description: { contains: searchTrimmed, mode: 'insensitive' } }
          ];
        }

        const isPaginated = p !== null && p !== undefined && l !== null && l !== undefined;
        const pageNum = isPaginated ? Math.max(1, Number(p)) : 1;
        const limitNum = isPaginated ? Math.max(1, Number(l)) : undefined;
        const skip = isPaginated ? (pageNum - 1) * limitNum : undefined;
        const take = limitNum;

        const [products, totalCount] = await prisma.$transaction([
          prisma.product.findMany({
            where,
            orderBy: [{ priority: 'desc' }, { createdAt: 'desc' }],
            include: {
              category: { select: { id: true, name: true } },
              productImages: { select: { id: true, image: true } },
            },
            ...(skip !== undefined ? { skip } : {}),
            ...(take !== undefined ? { take } : {}),
          }),
          prisma.product.count({ where }),
        ]);

        return { products, totalCount };
      },
      [`shop-products-${admin.id}-${search || ''}-${categoryId || 'ALL'}-${page ?? 'ALL'}-${limit ?? 'ALL'}`],
      {
        tags: [`shop-products-${admin.id}`, "shop-products"],
        revalidate: 3600,
      }
    );

    const { products, totalCount } = await getCachedProducts(gymId, search, categoryId, page, limit);
    return {
      success: true,
      data: products.map(serializeProduct),
      totalCount,
      page: page ? Number(page) : 1,
      limit: limit ? Number(limit) : totalCount,
      totalPages: limit ? Math.ceil(totalCount / Number(limit)) : 1,
    };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[getProducts]', error);
    return { success: false, message: 'حدث خطأ أثناء جلب المنتجات', data: [], totalCount: 0 };
  }
}

// ─────────────────────────────────────────────
//  POST — إنشاء منتج جديد
// ─────────────────────────────────────────────
export async function createProduct(data) {
  const {
    name, description, price, endPrice,
    stock, isAvailable, categoryId,
    sizes, flavors, images,
  } = data;

  if (!name || price == null || endPrice == null) {
    return { success: false, message: 'الاسم والسعران (الأساسي والنهائي) مطلوبان' };
  }

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    // التأكد من أن الفئة تنتمي إلى نفس الجيم
    if (categoryId) {
      const cat = await prisma.category.findFirst({
        where: { id: categoryId, gymId },
      });
      if (!cat) {
        return { success: false, message: 'الفئة المحددة غير صالحة' };
      }
    }

    const product = await prisma.product.create({
      data: {
        gymId,
        name: name.trim(),
        description: description?.trim() || null,
        price,
        endPrice,
        stock: stock ?? 0,
        isAvailable: isAvailable ?? true,
        categoryId: categoryId || null,
        sizes: sizes?.length ? sizes : [],
        flavors: flavors?.length ? flavors : [],
        ...(images?.length && {
          productImages: {
            create: images.map((url) => ({ image: url })),
          },
        }),
      },
    });

    revalidateTag(`shop-products-${admin.id}`);
    revalidateTag("shop-products");
    revalidatePath('/shopadmin/products');
    return { success: true, data: product, message: 'تم إنشاء المنتج بنجاح' };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[createProduct]', error);
    return { success: false, message: 'حدث خطأ أثناء إنشاء المنتج' };
  }
}

// ─────────────────────────────────────────────
//  UPDATE — تعديل منتج
// ─────────────────────────────────────────────
export async function updateProduct(id, data) {
  const {
    name, description, price, endPrice,
    stock, isAvailable, categoryId,
    sizes, flavors, newImages, removedImageIds,
  } = data;

  if (!id || !name || price == null) {
    return { success: false, message: 'البيانات الأساسية مطلوبة' };
  }

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    // التأكد من أن المنتج يخص هذا الجيم
    const existingProduct = await prisma.product.findFirst({
      where: { id, gymId },
    });
    if (!existingProduct) {
      return { success: false, message: 'المنتج غير موجود أو غير مصرح لك بتعديله' };
    }

    // التأكد من أن الفئة تنتمي إلى نفس الجيم
    if (categoryId) {
      const cat = await prisma.category.findFirst({
        where: { id: categoryId, gymId },
      });
      if (!cat) {
        return { success: false, message: 'الفئة المحددة غير صالحة' };
      }
    }

    // حذف الصور المحذوفة من DB + Uploadcare
    if (removedImageIds?.length) {
      const toDelete = await prisma.productImage.findMany({
        where: { id: { in: removedImageIds }, productId: id },
      });
      await prisma.productImage.deleteMany({
        where: { id: { in: removedImageIds }, productId: id },
      });
      for (const img of toDelete) {
        const uuid = extractUuid(img.image);
        if (uuid) await deleteFromUploadcare(uuid);
      }
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        name: name.trim(),
        description: description?.trim() || null,
        price,
        endPrice: endPrice ?? price,
        stock: stock ?? 0,
        isAvailable: isAvailable ?? true,
        categoryId: categoryId || null,
        sizes: sizes?.length ? sizes : [],
        flavors: flavors?.length ? flavors : [],
        ...(newImages?.length && {
          productImages: {
            create: newImages.map((url) => ({ image: url })),
          },
        }),
      },
    });

    revalidateTag(`shop-products-${admin.id}`);
    revalidateTag("shop-products");
    revalidatePath('/shopadmin/products');
    return { success: true, data: product, message: 'تم تحديث المنتج بنجاح' };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[updateProduct]', error);
    return { success: false, message: 'حدث خطأ أثناء تحديث المنتج' };
  }
}

// ─────────────────────────────────────────────
//  DELETE — حذف منتج (soft delete)
// ─────────────────────────────────────────────
export async function deleteProduct(id) {
  if (!id) return { success: false, message: 'المعرف مطلوب' };

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    // التأكد من أن المنتج يخص هذا الجيم
    const existing = await prisma.product.findFirst({
      where: { id, gymId },
    });
    if (!existing) {
      return { success: false, message: 'المنتج غير موجود أو غير مصرح لك بحذفه' };
    }

    await prisma.product.update({
      where: { id },
      data: { deleteAt: new Date() },
    });

    revalidateTag(`shop-products-${admin.id}`);
    revalidateTag("shop-products");
    revalidatePath('/shopadmin/products');
    return { success: true, message: 'تم حذف المنتج بنجاح' };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[deleteProduct]', error);
    return { success: false, message: 'حدث خطأ أثناء حذف المنتج' };
  }
}

// ─────────────────────────────────────────────
//  GET Categories — للقائمة المنسدلة
// ─────────────────────────────────────────────
export async function getCategoriesList() {
  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const categories = await prisma.category.findMany({
      where: { gymId },
      orderBy: { name: 'asc' },
      select: { id: true, name: true },
    });
    return { success: true, data: categories };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[getCategoriesList]', error);
    return { success: false, data: [] };
  }
}

