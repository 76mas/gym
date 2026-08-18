import { headers } from "next/headers";

/**
 * نظام حماية ضد هجمات التخمين (Rate Limiting) في الذاكرة (In-Memory Sliding Window)
 */
const tracker = new Map();

// تنظيف السجلات القديمة تلقائياً كل 10 دقائق
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, record] of tracker.entries()) {
      if (now > record.resetTime) {
        tracker.delete(key);
      }
    }
  }, 10 * 60 * 1000);
}

/**
 * استخراج عنوان IP الحقيقي للعميل
 */
export async function getClientIp() {
  try {
    const headersList = await headers();
    const forwardedFor = headersList.get("x-forwarded-for");
    if (forwardedFor) {
      return forwardedFor.split(",")[0].trim();
    }
    return headersList.get("x-real-ip") || "127.0.0.1";
  } catch {
    return "127.0.0.1";
  }
}

/**
 * فحص وتطبيق قيود معدل المحاولات
 * @param {string} identifier - معرف العميل (مثل رقم الهاتف أو IP)
 * @param {number} maxAttempts - الحد الأقصى للمحاولات المسموحة
 * @param {number} windowMs - نافذة التقييد بالمللي ثانية
 * @param {number} blockDurationMs - مدة الحظر عند التجاوز
 * @param {string} customErrorMessage - رسالة مخصصة عند الحظر
 */
export function checkRateLimit(
  identifier,
  maxAttempts = 5,
  windowMs = 60 * 1000,
  blockDurationMs = 5 * 60 * 1000,
  customErrorMessage = null
) {
  const key = `ratelimit_${identifier}`;
  const now = Date.now();
  let record = tracker.get(key);

  if (!record || now > record.resetTime) {
    record = {
      attempts: 0,
      resetTime: now + windowMs,
      blockedUntil: 0,
    };
    tracker.set(key, record);
  }

  // فحص هل العميل محظور حالياً
  if (record.blockedUntil > now) {
    const remainingSeconds = Math.ceil((record.blockedUntil - now) / 1000);
    return {
      allowed: false,
      blocked: true,
      remainingSeconds,
      error:
        customErrorMessage ||
        `تم تجاوز الحد المسموح من المحاولات. يرجى المحاولة بعد ${remainingSeconds} ثانية.`,
    };
  }

  record.attempts += 1;

  if (record.attempts > maxAttempts) {
    record.blockedUntil = now + blockDurationMs;
    const remainingSeconds = Math.ceil(blockDurationMs / 1000);
    return {
      allowed: false,
      blocked: true,
      remainingSeconds,
      error:
        customErrorMessage ||
        `محاولات تسجيل دخول كثيرة جداً. يرجى المحاولة بعد ${Math.ceil(
          remainingSeconds / 60
        )} دقيقة.`,
    };
  }

  return {
    allowed: true,
    remainingAttempts: maxAttempts - record.attempts,
  };
}

/**
 * إعادة تصفير المحاولات عند نجاح تسجيل الدخول
 */
export function resetRateLimit(identifier) {
  const key = `ratelimit_${identifier}`;
  tracker.delete(key);
}
