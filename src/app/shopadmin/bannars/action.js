'use server';

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import { revalidatePath, unstable_cache, revalidateTag } from 'next/cache';

// ─────────────────────────────────────────────
//  GET — جلب جميع البنرات للجم الحالي
// ─────────────────────────────────────────────
export async function getBanners() {
  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const getCachedBanners = unstable_cache(
      async (gId) => {
        return prisma.banner.findMany({
          where: { gymId: gId },
          orderBy: { createdAt: 'asc' },
        });
      },
      [`shop-banners-${admin.id}`],
      {
        tags: [`shop-banners-${admin.id}`, "shop-banners"],
        revalidate: 3600,
      }
    );

    const banners = await getCachedBanners(gymId);
    return { success: true, data: banners };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[getBanners]', error);
    return { success: false, message: 'حدث خطأ أثناء جلب البنرات' };
  }
}

// ─────────────────────────────────────────────
//  GET ONE — جلب بنر واحد بالنوع للجم الحالي
// ─────────────────────────────────────────────
export async function getBannerByType(type) {
  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const banner = await prisma.banner.findFirst({ where: { type, gymId } });
    return { success: true, data: banner };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[getBannerByType]', error);
    return { success: false, message: 'حدث خطأ أثناء جلب البنر' };
  }
}

// ─────────────────────────────────────────────
//  UPSERT — إنشاء أو تحديث بنر للجم الحالي
// ─────────────────────────────────────────────
export async function upsertBanner({ type, image, items }) {
  const validTypes = ['FIRST', 'SECOND', 'THIRD'];
  if (!type || !validTypes.includes(type)) {
    return { success: false, message: 'نوع البنر غير صحيح' };
  }

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const existing = await prisma.banner.findFirst({ where: { type, gymId } });

    let banner;
    if (existing) {
      banner = await prisma.banner.update({
        where: { id: existing.id },
        data: {
          ...(image !== undefined && { image }),
          ...(items !== undefined && { items }),
        },
      });
    } else {
      banner = await prisma.banner.create({
        data: {
          gymId,
          type,
          image: image || '',
          items: items || [],
        },
      });
    }

    revalidateTag(`shop-banners-${admin.id}`);
    revalidateTag("shop-banners");
    revalidatePath('/shopadmin/bannars');
    revalidatePath('/');
    return { success: true, data: banner, message: 'تم حفظ البنر بنجاح' };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[upsertBanner]', error);
    return { success: false, message: 'حدث خطأ أثناء حفظ البنر' };
  }
}

// ─────────────────────────────────────────────
//  GET Products List — للقائمة المنسدلة
// ─────────────────────────────────────────────
export async function getProductsForBanner() {
  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const products = await prisma.product.findMany({
      where: { deleteAt: null, isAvailable: true, gymId },
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        productImages: { select: { image: true }, take: 1 },
      },
    });
    return { success: true, data: products };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[getProductsForBanner]', error);
    return { success: false, data: [] };
  }
}

// ─────────────────────────────────────────────
//  GET Categories List — للقائمة المنسدلة
// ─────────────────────────────────────────────
export async function getCategoriesForBanner() {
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
    console.error('[getCategoriesForBanner]', error);
    return { success: false, data: [] };
  }
}

