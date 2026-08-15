'use server';

import { prisma } from "@/lib/db";
import { revalidatePath, unstable_cache, revalidateTag } from 'next/cache';
import bcrypt from 'bcrypt';
import { verifyAuth } from '@/lib/auth';

// ─────────────────────────────────────────────
//  GET — جلب إعدادات المتجر
// ─────────────────────────────────────────────
export async function getShopInfo() {
  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const getCachedShopInfo = unstable_cache(
      async (gId) => {
        let info = await prisma.shopInfo.findUnique({
          where: { gymId: gId },
        });

        // إذا ما في سجل، نبني واحد افتراضي
        if (!info) {
          info = await prisma.shopInfo.create({
            data: {
              gymId: gId,
              name: 'متجر المكملات',
              description: 'أفضل المكملات الغذائية في العراق',
              phoneNumbers: '',
              soicalLinks: [],
              deliveryPrice: 5000,
              acceptOrders: true,
            },
          });
        }
        return info;
      },
      [`shop-settings-${admin.id}`],
      {
        tags: [`shop-settings-${admin.id}`, "shop-settings"],
        revalidate: 3600,
      }
    );

    const info = await getCachedShopInfo(gymId);

    return { success: true, data: JSON.parse(JSON.stringify(info)) };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[getShopInfo]', error);
    return { success: false, message: 'حدث خطأ أثناء جلب إعدادات المتجر' };
  }
}

// ─────────────────────────────────────────────
//  UPDATE — تحديث إعدادات المتجر
// ─────────────────────────────────────────────
export async function updateShopInfo(formData) {
  const {
    name,
    description,
    phoneNumbers,
    logo,
    deliveryPrice,
    acceptOrders,
    soicalLinks,
    countUp,
  } = formData ?? {};

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    let info = await prisma.shopInfo.findUnique({
      where: { gymId },
    });

    const data = {
      ...(name !== undefined && { name: name?.trim() }),
      ...(description !== undefined && { description: description?.trim() }),
      ...(phoneNumbers !== undefined && { phoneNumbers: phoneNumbers?.trim() }),
      ...(logo !== undefined && { logo }),
      ...(deliveryPrice !== undefined && { deliveryPrice: Number(deliveryPrice) }),
      ...(acceptOrders !== undefined && { acceptOrders: Boolean(acceptOrders) }),
      ...(soicalLinks !== undefined && { soicalLinks: Array.isArray(soicalLinks) ? soicalLinks : [] }),
      ...(countUp !== undefined && { countUp }),
    };

    if (info) {
      info = await prisma.shopInfo.update({ where: { gymId }, data });
    } else {
      info = await prisma.shopInfo.create({
        data: {
          gymId,
          name: name?.trim() || 'متجر المكملات',
          description: description?.trim() || '',
          phoneNumbers: phoneNumbers?.trim() || '',
          soicalLinks: soicalLinks || [],
          deliveryPrice: Number(deliveryPrice) || 5000,
          acceptOrders: acceptOrders ?? true,
          logo: logo || '',
          countUp: countUp || null,
        },
      });
    }

    revalidateTag(`shop-settings-${admin.id}`);
    revalidateTag("shop-settings");
    revalidatePath('/shopadmin/settings');
    revalidatePath('/');
    return { success: true, data: JSON.parse(JSON.stringify(info)), message: 'تم حفظ إعدادات المتجر بنجاح' };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[updateShopInfo]', error);
    return { success: false, message: 'حدث خطأ أثناء حفظ الإعدادات' };
  }
}

// ─────────────────────────────────────────────
//  CHANGE PASSWORD — تغيير كلمة مرور المدير الحالي
// ─────────────────────────────────────────────
export async function changeMyPassword(adminId, { currentPassword, newPassword }) {
  if (!currentPassword || !newPassword) {
    return { success: false, message: 'جميع الحقول مطلوبة' };
  }

  if (newPassword.length < 6) {
    return { success: false, message: 'كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل' };
  }

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const gym = await prisma.gym.findUnique({ where: { id: gymId } });
    if (!gym) return { success: false, message: 'المدير غير موجود' };

    const valid = await bcrypt.compare(currentPassword, gym.password);
    if (!valid) return { success: false, message: 'كلمة المرور الحالية غير صحيحة' };

    const hashed = await bcrypt.hash(newPassword, 10);
    await prisma.gym.update({ where: { id: gymId }, data: { password: hashed } });

    return { success: true, message: 'تم تغيير كلمة المرور بنجاح' };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[changeMyPassword]', error);
    return { success: false, message: 'حدث خطأ أثناء تغيير كلمة المرور' };
  }
}

