'use server';

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import { revalidatePath } from 'next/cache';

// ─────────────────────────────────────────────
//  HELPER — يحوّل Decimal إلى Number و Date إلى string
//  لتجنب "Only plain objects" و "Objects not valid as React child"
// ─────────────────────────────────────────────
function serializeOrder(order) {
  return {
    ...order,
    totalPrice:  Number(order.totalPrice),
    createdAt:   order.createdAt?.toISOString?.() ?? String(order.createdAt),
    updatedAt:   order.updatedAt?.toISOString?.() ?? String(order.updatedAt),
    items: order.items.map((item) => ({
      ...item,
      price:     Number(item.price),
      createdAt: undefined,
      updatedAt: undefined,
    })),
  };
}

// ─────────────────────────────────────────────
//  GET — جلب جميع الطلبات مع العناصر للجم الحالي
// ─────────────────────────────────────────────
export async function getOrders(search, status, page = 1, limit = 10) {
  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    // Build the query where clause
    const where = { gymId };

    if (status && status !== 'ALL') {
      where.status = status;
    }

    if (search && search.trim() !== '') {
      const searchTrimmed = search.trim();
      const isNumeric = /^\d+$/.test(searchTrimmed);
      
      where.OR = [
        { name: { contains: searchTrimmed, mode: 'insensitive' } },
        { phoneNumber: { contains: searchTrimmed } },
      ];

      if (isNumeric) {
        where.OR.push({ id: Number(searchTrimmed) });
      }
    }

    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const [orders, totalCount] = await Promise.all([
      prisma.order.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take,
        include: {
          items: {
            include: {
              product: {
                select: {
                  id: true,
                  name: true,
                  flavors: true,
                  sizes: true,
                  productImages: { select: { image: true }, take: 1 },
                },
              },
            },
          },
        },
      }),
      prisma.order.count({ where }),
    ]);

    return {
      success: true,
      data: orders.map(serializeOrder),
      totalCount,
    };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[getOrders]', error);
    return { success: false, message: 'حدث خطأ أثناء جلب الطلبات' };
  }
}

// ─────────────────────────────────────────────
//  GET ONE — جلب طلب واحد بالتفصيل
// ─────────────────────────────────────────────
export async function getOrderById(id) {
  if (!id) return { success: false, message: 'المعرف مطلوب' };

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const order = await prisma.order.findFirst({
      where: { id: Number(id), gymId },
      include: {
        gym: {
          select: {
            name: true,
          },
        },
        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                flavors: true,
                sizes: true,
                productImages: { select: { image: true }, take: 1 },
              },
            },
          },
        },
      },
    });

    if (!order) return { success: false, message: 'الطلب غير موجود' };
    return { success: true, data: serializeOrder(order) };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[getOrderById]', error);
    return { success: false, message: 'حدث خطأ أثناء جلب الطلب' };
  }
}


// ─────────────────────────────────────────────
//  UPDATE STATUS — تحديث حالة الطلب
// ─────────────────────────────────────────────
export async function updateOrderStatus(id, status) {
  const validStatuses = ['PENDING', 'ACCEPTED', 'DELIVERED', 'COMPLETED', 'CANCELLED'];
  if (!id || !validStatuses.includes(status)) {
    return { success: false, message: 'المعرف أو الحالة غير صحيحة' };
  }

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const existing = await prisma.order.findFirst({
      where: { id: Number(id), gymId },
    });
    if (!existing) {
      return { success: false, message: 'الطلب غير موجود أو غير مصرح لك بتعديله' };
    }

    const updated = await prisma.order.update({
      where: { id: Number(id) },
      data: { status },
    });

    revalidatePath('/shopadmin/ordders');
    revalidatePath(`/shopadmin/ordders/${id}`);
    return { success: true, data: updated, message: 'تم تحديث حالة الطلب بنجاح' };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[updateOrderStatus]', error);
    return { success: false, message: 'حدث خطأ أثناء تحديث حالة الطلب' };
  }
}

// ─────────────────────────────────────────────
//  UPDATE ORDER — تعديل بيانات الطلب
// ─────────────────────────────────────────────
export async function updateOrder(id, formData) {
  const { name, phoneNumber, address } = formData ?? {};

  if (!id || !name?.trim() || !phoneNumber?.trim() || !address?.trim()) {
    return { success: false, message: 'جميع حقول بيانات الزبون مطلوبة' };
  }

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const existing = await prisma.order.findFirst({
      where: { id: Number(id), gymId },
    });
    if (!existing) {
      return { success: false, message: 'الطلب غير موجود أو غير مصرح لك بتعديله' };
    }

    const updated = await prisma.order.update({
      where: { id: Number(id) },
      data: {
        name: name.trim(),
        phoneNumber: phoneNumber.trim(),
        address: address.trim(),
      },
    });

    revalidatePath('/shopadmin/ordders');
    revalidatePath(`/shopadmin/ordders/${id}`);
    return { success: true, data: updated, message: 'تم تحديث بيانات الطلب بنجاح' };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[updateOrder]', error);
    return { success: false, message: 'حدث خطأ أثناء تحديث الطلب' };
  }
}

// ─────────────────────────────────────────────
//  DELETE — حذف طلب
// ─────────────────────────────────────────────
export async function deleteOrder(id) {
  if (!id) return { success: false, message: 'المعرف مطلوب' };

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const existing = await prisma.order.findFirst({
      where: { id: Number(id), gymId },
    });
    if (!existing) {
      return { success: false, message: 'الطلب غير موجود أو غير مصرح لك بحذفه' };
    }

    await prisma.orderItem.deleteMany({ where: { orderId: Number(id) } });
    await prisma.order.delete({ where: { id: Number(id) } });

    revalidatePath('/shopadmin/ordders');
    return { success: true, message: 'تم حذف الطلب بنجاح' };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[deleteOrder]', error);
    return { success: false, message: 'حدث خطأ أثناء حذف الطلب' };
  }
}

// ─────────────────────────────────────────────
//  ADD ITEM — إضافة منتج لطلب موجود
// ─────────────────────────────────────────────
export async function addOrderItem(orderId, { productId, quantity, flavor, size }) {
  if (!orderId || !productId || !quantity) {
    return { success: false, message: 'البيانات غير مكتملة' };
  }

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    // التأكد من أن الطلب ينتمي إلى هذا الجيم
    const orderBefore = await prisma.order.findFirst({
      where: { id: Number(orderId), gymId },
      include: { items: true },
    });
    if (!orderBefore) {
      return { success: false, message: 'الطلب غير موجود أو غير مصرح لك بتعديله' };
    }

    // التأكد من أن المنتج ينتمي إلى هذا الجيم
    const product = await prisma.product.findFirst({
      where: { id: Number(productId), deleteAt: null, gymId },
      select: { id: true, name: true, endPrice: true, isAvailable: true, sizes: true },
    });

    if (!product)          return { success: false, message: 'المنتج غير موجود أو غير تابع لهذا الجيم' };
    if (!product.isAvailable) return { success: false, message: 'المنتج غير متوفر' };

    // ── احسب التوصيل من القيمة الحالية (قبل الإضافة) ──
    const prevSubtotal = orderBefore.items.reduce((s, i) => s + Number(i.price) * i.quantity, 0);
    const shipping     = Number(orderBefore.totalPrice) - prevSubtotal; // ← نحافظ على التوصيل

    // ── حساب السعر شاملاً الزيادة الخاصة بالحجم ──
    let addon = 0;
    if (size && Array.isArray(product.sizes)) {
      const sizeObj = product.sizes.find(s => s.name === size);
      addon = Number(sizeObj?.price || 0);
    }
    const price = Number(product.endPrice) + addon;

    // أضف العنصر
    const item = await prisma.orderItem.create({
      data: {
        orderId:   Number(orderId),
        productId: Number(productId),
        quantity:  Number(quantity),
        price,
        flavor:    flavor || null,
        size:      size || null,
      },
      include: {
        product: {
          select: {
            id: true, name: true, flavors: true, sizes: true,
            productImages: { select: { image: true }, take: 1 },
          },
        },
      },
    });

    // الإجمالي الجديد = المجموع الفرعي الجديد + التوصيل المحفوظ
    const newSubtotal = prevSubtotal + price * Number(quantity);
    const newTotal    = newSubtotal + shipping;
    await prisma.order.update({
      where: { id: Number(orderId) },
      data: { totalPrice: newTotal },
    });

    revalidatePath(`/shopadmin/ordders/${orderId}`);
    return {
      success: true,
      message: 'تم إضافة المنتج للطلب بنجاح',
      item: {
        ...item,
        price:     Number(item.price),
        createdAt: undefined,
        updatedAt: undefined,
      },
    };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[addOrderItem]', error);
    return { success: false, message: 'حدث خطأ أثناء إضافة المنتج' };
  }
}

// ─────────────────────────────────────────────
//  REMOVE ITEM — حذف عنصر من الطلب
// ─────────────────────────────────────────────
export async function removeOrderItem(orderId, itemId) {
  if (!orderId || !itemId) return { success: false, message: 'البيانات غير مكتملة' };

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    // التأكد من أن الطلب ينتمي إلى هذا الجيم
    const orderBefore = await prisma.order.findFirst({
      where: { id: Number(orderId), gymId },
      include: { items: true },
    });
    if (!orderBefore) {
      return { success: false, message: 'الطلب غير موجود أو غير مصرح لك بتعديله' };
    }

    // احصل على العنصر المطلوب حذفه وتأكد من انتمائه للطلب
    const removedItem = orderBefore.items.find((i) => i.id === Number(itemId));
    if (!removedItem) {
      return { success: false, message: 'هذا العنصر غير موجود في الطلب المحدد' };
    }

    // ── احفظ التوصيل قبل الحذف ────────────────────────
    const prevSubtotal = orderBefore.items.reduce((s, i) => s + Number(i.price) * i.quantity, 0);
    const shipping     = Number(orderBefore.totalPrice) - prevSubtotal;

    // احذف العنصر
    await prisma.orderItem.delete({ where: { id: Number(itemId) } });

    // الإجمالي الجديد = المجموع الفرعي - سعر العنصر المحذوف + التوصيل
    const removedCost = Number(removedItem.price) * removedItem.quantity;
    const newTotal    = prevSubtotal - removedCost + shipping;
    await prisma.order.update({
      where: { id: Number(orderId) },
      data: { totalPrice: Math.max(0, newTotal) },
    });

    revalidatePath(`/shopadmin/ordders/${orderId}`);
    return { success: true, message: 'تم حذف المنتج من الطلب' };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[removeOrderItem]', error);
    return { success: false, message: 'حدث خطأ أثناء حذف المنتج' };
  }
}

// ─────────────────────────────────────────────
//  UPDATE ITEMS — تحديث كميات العناصر للطلب
// ─────────────────────────────────────────────
export async function updateOrderItems(orderId, itemsToUpdate) {
  // itemsToUpdate: [{ id: number, quantity: number }]
  if (!orderId || !Array.isArray(itemsToUpdate)) {
    return { success: false, message: 'البيانات غير مكتملة' };
  }

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const orderBefore = await prisma.order.findFirst({
      where: { id: Number(orderId), gymId },
      include: { items: true },
    });
    if (!orderBefore) {
      return { success: false, message: 'الطلب غير موجود أو غير مصرح لك بتعديله' };
    }

    const prevSubtotal = orderBefore.items.reduce((s, i) => s + Number(i.price) * i.quantity, 0);
    const shipping = Number(orderBefore.totalPrice) - prevSubtotal;

    // تحديث كل عنصر في قاعدة البيانات
    let newSubtotal = 0;
    for (const item of orderBefore.items) {
      const updateData = itemsToUpdate.find(x => x.id === item.id);
      const qty = updateData ? Number(updateData.quantity) : item.quantity;
      if (updateData && updateData.quantity !== item.quantity) {
        await prisma.orderItem.update({
          where: { id: item.id },
          data: { quantity: qty }
        });
      }
      newSubtotal += Number(item.price) * qty;
    }

    await prisma.order.update({
      where: { id: Number(orderId) },
      data: { totalPrice: newSubtotal + shipping }
    });

    revalidatePath(`/shopadmin/ordders/${orderId}`);
    return { success: true, message: 'تم تحديث كميات المنتجات بنجاح' };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[updateOrderItems]', error);
    return { success: false, message: 'حدث خطأ أثناء تحديث الكميات' };
  }
}

// ─────────────────────────────────────────────
//  MARK AS READ — تحديث حالة قراءة الطلب
// ─────────────────────────────────────────────
export async function markOrderAsRead(id) {
  if (!id) return { success: false, message: 'المعرف مطلوب' };

  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const existing = await prisma.order.findFirst({
      where: { id: Number(id), gymId },
    });
    if (!existing) {
      return { success: false, message: 'الطلب غير موجود أو غير مصرح لك بتعديله' };
    }

    if (existing.isRead) {
      return { success: true, message: 'الطلب مقروء بالفعل' };
    }

    const updated = await prisma.order.update({
      where: { id: Number(id) },
      data: { isRead: true },
    });

    revalidatePath('/shopadmin/ordders');
    revalidatePath(`/shopadmin/ordders/${id}`);
    return { success: true, data: updated, message: 'تم تحديث حالة القراءة بنجاح' };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[markOrderAsRead]', error);
    return { success: false, message: 'حدث خطأ أثناء تحديث حالة القراءة' };
  }
}

