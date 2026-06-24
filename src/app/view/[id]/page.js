import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import ClientWorkoutView from "./ClinentWorkout";

// تفعيل ميزة الـ Dynamic rendering لأننا نقوم بجلب كورس مخصص حسب الـ id من الـ URL
export const dynamic = "force-dynamic";

export default async function ViewWorkoutPlanPage({ params }) {
  // انتظار الـ params لضمان التوافق مع Next.js 15+
  const resolvedParams = await params;
  const { id } = resolvedParams;

  if (!id) {
    notFound();
  }

  // جلب الكورس التدريبي من قاعدة البيانات
  const plan = await prisma.workoutPlan.findUnique({
    where: { id },
    include: {
      gym: true,

      member: true,
      days: {
        orderBy: { id: "asc" },
      },
    },
  });

  if (!plan) {
    notFound();
  }

  // تحويل الكورس التدريبي إلى تنسيق JSON آمن لتمريره للمكون العميل (Client Component)
  const safePlan = JSON.parse(JSON.stringify(plan));

  return (
    <div
      style={{ minHeight: "100vh", background: "#090d16", direction: "rtl" }}
    >
      <ClientWorkoutView plan={safePlan} />
    </div>
  );
}
