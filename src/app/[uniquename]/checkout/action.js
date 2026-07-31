"use server";

import { prisma } from "@/lib/db";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

// ── التحقق من رقم الهاتف العراقي ──────────────────────────
function isValidIraqiPhone(phone) {
  // يقبل: 07XXXXXXXX أو +9647XXXXXXXX أو 009647XXXXXXXX
  return /^(\+964|00964|0)7[3-9]\d{8}$/.test(phone.replace(/\s/g, ""));
}

// ── تطبيع الرقم إلى صيغة 07XXXXXXXX ──────────────────────
function normalizePhone(phone) {
  const clean = phone.replace(/\s/g, "");
  if (clean.startsWith("+964")) return "0" + clean.slice(4);
  if (clean.startsWith("00964")) return "0" + clean.slice(5);
  return clean;
}

// ─────────────────────────────────────────────────────────────
//  SEND OTP CODE — إرسال رمز التحقق عبر الواتساب للزبون
// ─────────────────────────────────────────────────────────────
export async function sendOTPCode(phoneNumber, uniquename) {
  if (!phoneNumber?.trim()) {
    return { success: false, message: "يرجى إدخال رقم الهاتف" };
  }
  if (!isValidIraqiPhone(phoneNumber)) {
    return {
      success: false,
      message: "رقم الهاتف غير صحيح (مثال: 07XXXXXXXX)",
    };
  }

  const phone = normalizePhone(phoneNumber);

  try {
    const gym = await prisma.gym.findUnique({
      where: { uniquename },
    });
    if (!gym) return { success: false, message: "المتجر غير موجود" };

    // توليد رمز مكون من 6 أرقام
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 دقائق

    // البحث عن المستخدم إذا كان موجوداً مسبقاً
    const user = await prisma.user.findUnique({
      where: { phone_gymId: { phone, gymId: gym.id } },
    });

    // حفظ رمز التحقق في قاعدة البيانات
    await prisma.otp.create({
      data: {
        phone,
        code,
        expiresAt,
        userId: user?.id || null,
      },
    });

    // إرسال الرمز عبر الواتساب
    const messageText = `رمز التحقق الخاص بك لمتجر ${gym.name} هو: *${code}*\nصالح لمدة 5 دقائق.`;
    const waRes = await sendWhatsAppMessage(phone, messageText);

    if (!waRes.success) {
      console.error("Failed to send OTP via WhatsApp:", waRes.error);
      return {
        success: false,
        message:
          "فشل إرسال رمز التحقق بالواتساب. يرجى التحقق من الرقم والمحاولة مرة أخرى.",
      };
    }

    return {
      success: true,
      message: "تم إرسال رمز التحقق بنجاح إلى رقم الواتساب الخاص بك",
    };
  } catch (error) {
    console.error("[sendOTPCode]", error);
    return { success: false, message: "حدث خطأ أثناء إرسال رمز التحقق" };
  }
}

// ─────────────────────────────────────────────────────────────
//  CREATE ORDER  — يُستدعى عند اختيار "عبر المتجر" بعد تأكيد الـ OTP
// ─────────────────────────────────────────────────────────────
export async function createOrder(
  { name, phoneNumber, address, items, deliveryPrice, otpCode },
  uniquename
) {
  // ── التحقق من البيانات ─────────────────────────────────
  if (!name?.trim())
    return { success: false, message: "يرجى إدخال الاسم الكامل" };
  if (!address?.trim())
    return { success: false, message: "يرجى إدخال العنوان" };
  if (!phoneNumber?.trim())
    return { success: false, message: "يرجى إدخال رقم الهاتف" };
  if (!isValidIraqiPhone(phoneNumber))
    return {
      success: false,
      message: "رقم الهاتف غير صحيح (مثال: 07XXXXXXXX)",
    };
  if (!otpCode?.trim())
    return { success: false, message: "يرجى إدخال رمز التحقق (OTP)" };
  if (!items?.length) return { success: false, message: "سلة الشراء فارغة" };

  const phone = normalizePhone(phoneNumber);

  try {
    // ── جلب الجم ─────────────────────────────────────────
    const gym = await prisma.gym.findUnique({
      where: { uniquename },
    });
    if (!gym) return { success: false, message: "الجم غير موجود" };

    // ── التحقق من الـ OTP ─────────────────────────────────
    const activeOtp = await prisma.otp.findFirst({
      where: {
        phone,
        code: otpCode.trim(),
        isUsed: false,
        expiresAt: { gte: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!activeOtp) {
      return {
        success: false,
        message: "رمز التحقق غير صحيح أو منتهي الصلاحية",
      };
    }

    // ── وسم الـ OTP كمستخدم ──────────────────────────────
    await prisma.otp.update({
      where: { id: activeOtp.id },
      data: { isUsed: true },
    });

    // ── إنشاء أو تحديث حساب المستخدم (الزبون) ──────────────
    let user = await prisma.user.findUnique({
      where: { phone_gymId: { phone, gymId: gym.id } },
    });

    if (user) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: {
          name: name.trim(),
          address: address.trim(),
        },
      });
    } else {
      user = await prisma.user.create({
        data: {
          gymId: gym.id,
          phone,
          name: name.trim(),
          address: address.trim(),
        },
      });
    }

    // ── جلب المنتجات للتحقق من التوفر والسعر ────────────
    const productIds = [...new Set(items.map((i) => Number(i.id)))];
    const dbProducts = await prisma.product.findMany({
      where: { id: { in: productIds }, deleteAt: null, gymId: gym.id },
      select: {
        id: true,
        name: true,
        endPrice: true,
        isAvailable: true,
        stock: true,
      },
    });

    const productMap = Object.fromEntries(dbProducts.map((p) => [p.id, p]));

    for (const item of items) {
      const p = productMap[Number(item.id)];
      if (!p)
        return { success: false, message: `المنتج "${item.name}" غير موجود` };
      if (!p.isAvailable)
        return {
          success: false,
          message: `المنتج "${item.name}" غير متوفر حالياً`,
        };
    }

    // ── حساب الإجمالي من أسعار DB ──────────────────────
    const subtotal = items.reduce((acc, item) => {
      const p = productMap[Number(item.id)];
      const basePrice = Number(p?.endPrice ?? item.price);

      let addon = 0;
      if (item.size && Array.isArray(p?.sizes)) {
        const sizeObj = p.sizes.find((s) => s.name === item.size);
        addon = Number(sizeObj?.price || 0);
      }

      const finalPrice = basePrice + addon;
      return acc + finalPrice * item.quantity;
    }, 0);

    const shipping = Number(deliveryPrice ?? 5000);
    const totalPrice = subtotal + shipping;

    // ── إنشاء الطلب في قاعدة البيانات ──────────────────
    const order = await prisma.order.create({
      data: {
        gymId: gym.id,
        userId: user.id,
        name: name.trim(),
        phoneNumber: phone,
        address: address.trim(),
        totalPrice,
        items: {
          create: items.map((item) => {
            const p = productMap[Number(item.id)];
            const basePrice = Number(p?.endPrice ?? item.price);
            let addon = 0;
            if (item.size && Array.isArray(p?.sizes)) {
              const sizeObj = p.sizes.find((s) => s.name === item.size);
              addon = Number(sizeObj?.price || 0);
            }
            return {
              productId: Number(item.id),
              quantity: item.quantity,
              price: basePrice + addon,
              flavor: item.flavor,
              size: item.size,
            };
          }),
        },
      },
      include: { items: true },
    });

    // ── إرسال رسالة إشعار لصاحب المتجر ───────────────────
    try {
      let storeWhatsApp = null;
      const shopInfo = await prisma.shopInfo.findUnique({
        where: { gymId: gym.id },
        select: { phoneNumbers: true },
      });
      if (shopInfo?.phoneNumbers) {
        const cleanPhone = shopInfo.phoneNumbers.replace(/\s/g, "");
        if (cleanPhone.startsWith("0")) {
          storeWhatsApp = "964" + cleanPhone.slice(1);
        } else if (cleanPhone.startsWith("+964")) {
          storeWhatsApp = cleanPhone.slice(1);
        } else if (cleanPhone.startsWith("964")) {
          storeWhatsApp = cleanPhone;
        }
      }
      if (!storeWhatsApp) {
        storeWhatsApp = gym.phone;
      }

      const itemsText = items
        .map(
          (item, i) =>
            `${i + 1}. ${item.name}` +
            (item.flavor ? ` — النكهة: ${item.flavor}` : "") +
            (item.size ? ` — الحجم: ${item.size}` : "") +
            ` × ${item.quantity} = ${(Number(item.price) * item.quantity).toLocaleString()} د.ع`
        )
        .join("\n");

      const ownerMessage = [
        "🔔 *طلب جديد بالمتجر* 🔔",
        "",
        `👤 اسم الزبون: ${name.trim()}`,
        `📞 رقم الهاتف: ${phone}`,
        `📍 العنوان: ${address.trim()}`,
        "",
        "━━━━━━━━━━━━━━━━━━━━",
        "🧾 *المنتجات:*",
        itemsText,
        "━━━━━━━━━━━━━━━━━━━━",
        `🚚 سعر التوصيل: ${shipping.toLocaleString()} د.ع`,
        `✅ *الإجمالي: ${totalPrice.toLocaleString()} د.ع*`,
        "",
        "يرجى مراجعة الطلب من لوحة التحكم.",
      ].join("\n");

      await sendWhatsAppMessage(storeWhatsApp, ownerMessage);
    } catch (err) {
      console.error("Failed to send WhatsApp notification to owner:", err);
    }

    return {
      success: true,
      message: "تم إنشاء طلبك بنجاح! سنتواصل معك قريباً.",
      orderId: order.id,
    };
  } catch (error) {
    console.error("[createOrder]", error);
    return {
      success: false,
      message: "حدث خطأ أثناء إنشاء الطلب، يرجى المحاولة مجدداً",
    };
  }
}

// ─────────────────────────────────────────────────────────────
//  BUILD WHATSAPP MESSAGE
// ─────────────────────────────────────────────────────────────
export async function buildWhatsAppUrl(
  { name, phoneNumber, address, items, deliveryPrice },
  uniquename
) {
  // ── التحقق ──────────────────────────────────────────────
  if (!name?.trim())
    return { success: false, message: "يرجى إدخال الاسم الكامل" };
  if (!address?.trim())
    return { success: false, message: "يرجى إدخال العنوان" };
  if (!phoneNumber?.trim())
    return { success: false, message: "يرجى إدخال رقم الهاتف" };
  if (!isValidIraqiPhone(phoneNumber))
    return {
      success: false,
      message: "رقم الهاتف غير صحيح (مثال: 07XXXXXXXX)",
    };
  if (!items?.length) return { success: false, message: "سلة الشراء فارغة" };

  const phone = normalizePhone(phoneNumber);

  // ── جلب الجم ─────────────────────────────────────────
  const gym = await prisma.gym.findUnique({
    where: { uniquename },
  });
  if (!gym) return { success: false, message: "الجم غير موجود" };

  // ── بناء نص الرسالة ────────────────────────────────────
  const itemsText = items
    .map(
      (item, i) =>
        `${i + 1}. ${item.name}` +
        (item.flavor ? ` — النكهة: ${item.flavor}` : "") +
        (item.size ? ` — الحجم: ${item.size}` : "") +
        ` × ${item.quantity} = ${(Number(item.price) * item.quantity).toLocaleString()} د.ع`
    )
    .join("\n");

  const subtotal = items.reduce((s, i) => s + Number(i.price) * i.quantity, 0);
  const shipping = Number(deliveryPrice ?? 5000);
  const total = subtotal + shipping;

  const message = [
    "🛒 *طلب جديد من المتجر*",
    "",
    `👤 الاسم: ${name.trim()}`,
    `📞 رقم الهاتف: ${phone}`,
    `📍 العنوان: ${address.trim()}`,
    "",
    "━━━━━━━━━━━━━━━━━━━━",
    "🧾 *تفاصيل الطلب:*",
    itemsText,
    "━━━━━━━━━━━━━━━━━━━━",
    `💰 المجموع الفرعي: ${subtotal.toLocaleString()} د.ع`,
    `🚚 سعر التوصيل: ${shipping.toLocaleString()} د.ع`,
    `✅ *الإجمالي: ${total.toLocaleString()} د.ع*`,
  ].join("\n");

  // ── جلب رقم واتساب المتجر من قاعدة البيانات ──────────────────
  let storeWhatsApp = "9647727488537"; // رقم افتراضي
  try {
    const shopInfo = await prisma.shopInfo.findUnique({
      where: { gymId: gym.id },
      select: { phoneNumbers: true },
    });
    if (shopInfo?.phoneNumbers) {
      // تنظيف الرقم وتحويله لصيغة واتساب الدولية
      const cleanPhone = shopInfo.phoneNumbers.replace(/\s/g, "");
      if (cleanPhone.startsWith("0")) {
        storeWhatsApp = "964" + cleanPhone.slice(1);
      } else if (cleanPhone.startsWith("+964")) {
        storeWhatsApp = cleanPhone.slice(1);
      } else if (cleanPhone.startsWith("964")) {
        storeWhatsApp = cleanPhone;
      }
    }
  } catch (error) {
    console.error("[buildWhatsAppUrl] Error fetching ShopInfo:", error);
  }

  const url = `https://wa.me/${storeWhatsApp}?text=${encodeURIComponent(message)}`;

  return { success: true, url };
}

// ─────────────────────────────────────────────────────────────
//  GET SHOP DELIVERY PRICE (اختياري — من ShopInfo)
// ─────────────────────────────────────────────────────────────
export async function getDeliveryPrice(uniquename) {
  try {
    const gym = await prisma.gym.findUnique({
      where: { uniquename },
    });
    if (!gym) return { success: true, price: 5000 };

    const info = await prisma.shopInfo.findUnique({
      where: { gymId: gym.id },
    });
    return { success: true, price: Number(info?.deliveryPrice ?? 5000) };
  } catch {
    return { success: true, price: 5000 };
  }
}
