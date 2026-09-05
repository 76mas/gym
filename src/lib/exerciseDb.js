// src/lib/exerciseDb.js
// وحدة الربط والبحث في مكتبة ExerciseDB OSS مفتوحة المصدر باللغة الإنجليزية حصراً مع التخزين المؤقت

const LegIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.2em"
    height="1.2em"
    viewBox="0 0 512 512"
  >
    <path d="M0 0h512v512H0z" fill="none" />
    <path
      fill="currentColor"
      d="M122.7 21.11c17.4 39.04 44.6 77.48 75.7 113.69c24.1-31 63.7-52.84 107-72.49c-8.9-14.35-18.4-28.29-28.2-41.2zm192 56.8c-30.8 13.97-59 28.89-80.2 46.19c12.6-3.1 26.6-5.8 40.8-7.8c15.4-2.2 30.8-3.7 44.8-3.5q6.75.15 13.2.9c-5.5-11.9-11.8-23.9-18.6-35.79m.5 53.39c-11.6 0-24.5 1-37.4 2.8c-25.2 3.5-50.8 10-66.4 15.5c4.9 5.4 9.9 10.8 14.9 16.2c31.2-15.2 64.2-29.1 104.1-33.8c-4.7-.4-9.8-.6-15.2-.7m31.9 17.4c-41.4 2-74.9 15-107.7 30.8c3.5 3.5 7 7.1 10.6 10.6c1.7-.4 3.5-.8 5.4-1.1c10.4-1.9 23.5-3.2 37.5-3.9c7-.4 14.2-.6 21.3-.6c14.7 0 29.2.9 41.7 3.2c-1.1-11.6-4.1-24.8-8.8-39m-37.9 53.9c-5.2 0-10.4.2-15.4.4c-13.3.7-25.9 2.1-35.2 3.7c-.3.1-.5.1-.8.2l-3.3 2.4c-5.4 4-10.1 8.8-14.3 14.4c38.8-2.1 78.6-9.2 107.3-19c-11.1-1.5-24.7-2.2-38.3-2.1m32.8 23c-28.3 8.5-62.6 14-96.7 16c28.1 11.2 57.2 10.4 84.8 4.4c3.9-6.8 7.9-13.6 11.9-20.4m-116.3 26.6c-6 16.6-10.1 36-13.8 57c-7.6 43.6-13.5 92.6-36.7 133c-6.7 18.7-10.5 34.3-9.1 40.4c.7 3.1 1.4 4.2 5.1 5.8c3.7 1.5 11 2.6 22.2 1.7h163.1c2.7-5.3 5.1-9.2 5.2-9.7c0-.4.4 0-1.1-1.7c-1.4-1.7-5.1-4.7-11.8-8.3c-17.2-9.3-30.5-13.4-46.2-17.7s-33.7-8.7-58.5-18.6l-9.5-3.8l4.9-9c25.2-45.1 50.2-100.8 79.5-155c-30.1 4.3-62.5 2.1-93.3-14.1"
    />
  </svg>
);

export const BODY_PARTS_LIST = [
  { id: "all", labelAr: "الكل", labelEn: "All", icon: "🔥" },
  { id: "chest", labelAr: "الصدر", labelEn: "Chest", icon: "🛡️" },
  { id: "back", labelAr: "الظهر", labelEn: "Back", icon: "🧗" },
  { id: "shoulders", labelAr: "الأكتاف", labelEn: "Shoulders", icon: "🏋️" },
  { id: "upper arms", labelAr: "الذراعين", labelEn: "Arms", icon: "💪" },
  { id: "upper legs", labelAr: "الأرجل", labelEn: "Legs", icon: LegIcon },
  { id: "waist", labelAr: "البطن والخصر", labelEn: "Abs & Core", icon: "⚡" },
  { id: "cardio", labelAr: "كارديو", labelEn: "Cardio", icon: "🏃" },
  { id: "lower legs", labelAr: "السمانة", labelEn: "Calves", icon: "🦶" },
];

/**
 * فحص إن كان النص يحتوي على أحرف عربية
 */
export function isArabicText(text) {
  return /[\u0600-\u06FF]/.test(text || "");
}

// ذاكرة تخزين مؤقت بسيطة (In-memory Cache) لمدة 1 ساعة
const cache = new Map();
const CACHE_TTL_MS = 60 * 60 * 1000;

function getCached(key) {
  const item = cache.get(key);
  if (!item) return null;
  if (Date.now() - item.time > CACHE_TTL_MS) {
    cache.delete(key);
    return null;
  }
  return item.data;
}

function setCache(key, data) {
  if (cache.size > 200) {
    const oldestKey = cache.keys().next().value;
    cache.delete(oldestKey);
  }
  cache.set(key, { data, time: Date.now() });
}

/**
 * جلب التمارين من مكتبة ExerciseDB OSS (البحث باللغة الإنجليزية حصراً)
 * @param {Object} params
 * @param {string} params.search - نص البحث (إنجليزي فقط)
 * @param {string} params.bodyPart - فئة العضلة (chest, back, etc.)
 * @param {number} params.limit - الحد الأقصى للنتائج
 * @param {string} params.after - مؤشر التصفح للصفحة التالية
 */
export async function fetchExercisesFromDb({
  search = "",
  bodyPart = "all",
  limit = 24,
  after = "",
} = {}) {
  try {
    const rawSearch = (search || "").trim();
    // إلغاء البحث بالعربي: إذا وجد أي حرف عربي يتم تجاهل البحث النصي تماماً
    const hasArabic = isArabicText(rawSearch);
    const englishSearch = hasArabic ? "" : rawSearch.toLowerCase();

    const cacheKey = `ex-${englishSearch}-${bodyPart}-${limit}-${after}`;
    const cachedData = getCached(cacheKey);
    if (cachedData) {
      return { success: true, ...cachedData, cached: true };
    }

    let url = "";
    const isFilteredBodyPart = bodyPart && bodyPart !== "all";

    if (englishSearch) {
      // بحث بالاسم باللغة الإنجليزية
      const params = new URLSearchParams();
      params.append("name", englishSearch);
      params.append("limit", String(limit));
      if (after) params.append("after", after);
      if (isFilteredBodyPart) params.append("bodyParts", bodyPart);

      url = `https://oss.exercisedb.dev/api/v1/exercises?${params.toString()}`;
    } else if (isFilteredBodyPart) {
      // بحث حسب جزء الجسم
      const params = new URLSearchParams();
      params.append("bodyParts", bodyPart);
      params.append("limit", String(limit));
      if (after) params.append("after", after);

      url = `https://oss.exercisedb.dev/api/v1/exercises/bodyparts?${params.toString()}`;
    } else {
      // العرض العام للتمارين
      const params = new URLSearchParams();
      params.append("limit", String(limit));
      if (after) params.append("after", after);

      url = `https://oss.exercisedb.dev/api/v1/exercises?${params.toString()}`;
    }

    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      if (englishSearch && res.status !== 404) {
        const fuzzyUrl = `https://oss.exercisedb.dev/api/v1/exercises/search?search=${encodeURIComponent(
          englishSearch
        )}`;
        const fuzzyRes = await fetch(fuzzyUrl);
        if (fuzzyRes.ok) {
          const fuzzyJson = await fuzzyRes.json();
          const list = (fuzzyJson.data || []).map((e) => ({
            exerciseId: e.exerciseId,
            name: e.name,
            gifUrl: e.gifUrl,
            bodyParts: [],
            equipments: [],
            targetMuscles: [],
            secondaryMuscles: [],
            instructions: [],
          }));
          const result = {
            exercises: list,
            total: list.length,
            hasNextPage: false,
            nextCursor: null,
          };
          setCache(cacheKey, result);
          return { success: true, ...result };
        }
      }
      throw new Error(`ExerciseDB HTTP error ${res.status}`);
    }

    const json = await res.json();
    let exercises = json.data || [];

    // إذا تم استخدام البحث بالاسم ولم نجد نتائج، نجرب البحث الضبابي Fuzzy Search
    if (englishSearch && exercises.length === 0) {
      try {
        const fuzzyUrl = `https://oss.exercisedb.dev/api/v1/exercises/search?search=${encodeURIComponent(
          englishSearch
        )}`;
        const fuzzyRes = await fetch(fuzzyUrl);
        if (fuzzyRes.ok) {
          const fuzzyJson = await fuzzyRes.json();
          exercises = (fuzzyJson.data || []).map((e) => ({
            exerciseId: e.exerciseId,
            name: e.name,
            gifUrl: e.gifUrl,
            bodyParts: [],
            equipments: [],
            targetMuscles: [],
            secondaryMuscles: [],
            instructions: [],
          }));
        }
      } catch (fErr) {
        console.warn("Fuzzy search fallback error:", fErr);
      }
    }

    // تصفية التمارين التي لا تحتوي على رابط GIF صالح
    exercises = exercises.filter(
      (e) =>
        e &&
        e.gifUrl &&
        typeof e.gifUrl === "string" &&
        e.gifUrl.trim().length > 0 &&
        e.gifUrl.startsWith("http")
    );

    const result = {
      exercises,
      total: json.meta?.total || exercises.length,
      hasNextPage: !!json.meta?.hasNextPage,
      nextCursor: json.meta?.nextCursor || null,
    };

    setCache(cacheKey, result);
    return { success: true, ...result };
  } catch (error) {
    console.error("fetchExercisesFromDb error:", error);
    return {
      success: false,
      error: "تعذر جلب التمارين من المكتبة حالياً، يرجى المحاولة مرة أخرى.",
      exercises: [],
    };
  }
}
