"use client";

import { useState, useMemo, useEffect } from "react";
import { demoMembers, demoGym } from "@/lib/demoData";
import WorkoutForm from "./WorkoutForm";
import ConfirmModal from "@/components/ConfirmModal";

// ─── Initial Workout Plans with Sample Days ─────────────────────────────────
const initialWorkoutPlans = [
  {
    id: "plan-1",
    title: "منهاج التضخيم وزيادة الكتلة العضلية",
    notes: "شرب 4 لتر ماء يومياً، النوم 8 ساعات، الالتزام بالوجبات قبل التمرين بـ ساعتين",
    member: demoMembers[0], // علي أحمد السعدي
    createdAt: new Date("2026-06-15T00:00:00Z"),
    days: [
      {
        id: "d1",
        dayName: "السبت (صدر وباي)",
        exercises: [
          { id: "e1", name: "بنش بريس مستوي بالبار (Flat Barbell Press)", sets: "4", reps: "12, 10, 8, 6" },
          { id: "e2", name: "بنش مائل بالدمبلز (Incline DB Press)", sets: "4", reps: "10, 10, 8, 8" },
          { id: "e3", name: "تفتيح صدر دمبلز (Dumbbell Flys)", sets: "3", reps: "12, 12, 10" },
          { id: "e4", name: "تبادل دمبلز واقف باي (DB Bicep Curls)", sets: "4", reps: "12, 10, 10, 8" },
          { id: "e5", name: "باي سيبس لاري بالبار (Preacher Curls)", sets: "3", reps: "10, 10, 8" },
        ],
      },
      {
        id: "d2",
        dayName: "الأحد (ظهر وتراي)",
        exercises: [
          { id: "e6", name: "سحب عالي للظهر (Wide Lat Pulldown)", sets: "4", reps: "12, 10, 10, 8",notes: "hdhdhdhddhh" },
          { id: "e7", name: "سحب ظهر دمبل منشار (Dumbbell Row)", sets: "4", reps: "10, 10, 8, 8" },
          { id: "e8", name: "سحب أرضي ضيق (Seated Cable Row)", sets: "3", reps: "12, 12, 10" },
          { id: "e9", name: "دفع تراي سيبس حبل (Cable Pushdowns)", sets: "4", reps: "12, 12, 10, 10" },
          { id: "e10", name: "تراي سيبس فوق الرأس دمبل (Overhead Extension)", sets: "3", reps: "10, 10, 8" },
        ],
      },
      {
        id: "d3",
        dayName: "الثلاثاء (أكتاف ومعدة)",
        exercises: [
          { id: "e11", name: "ضغط أكتاف بالدمبلز (Dumbbell Shoulder Press)", sets: "4", reps: "10, 10, 8, 8" },
          { id: "e12", name: "نشر جانبي دمبلز (Lateral Raises)", sets: "4", reps: "12" },
          { id: "e13", name: "سحب رفرفة خلفي هامر (Rear Delt Fly)", sets: "3", reps: "12, 10, 10" },
          { id: "e14", name: "طحن معدة (Abdominal Crunches)", sets: "4", reps: "25" },
        ],
      },
    ],
  },
  {
    id: "plan-2",
    title: "منهاج التنشيف وحرق الدهون (كارديو مكثف)",
    notes: "تجنب الكربوهيدرات البسيطة بعد الساعة 6 مساءً، كارديو 30 دقيقة بعد كل تمرين",
    member: demoMembers[1], // محمد جاسم الدفاعي
    createdAt: new Date("2026-06-20T00:00:00Z"),
    days: [
      {
        id: "d4",
        dayName: "السبت (أرجل وكارديو)",
        exercises: [
          { id: "e15", name: "سكوات بالبار (Barbell Squat)", sets: "4", reps: "15, 12, 12, 10" },
          { id: "e16", name: "دفع رجلين جهاز (Leg Press)", sets: "4", reps: "15, 15, 12, 12" },
          { id: "e17", name: "رفرفة رجلين أمامي (Leg Extension)", sets: "3", reps: "20, 18, 15" },
          { id: "e18", name: "ركض على جهاز Treadmill (سرعة متوسطة)", sets: "1", reps: "25 دقيقة" },
        ],
      },
      {
        id: "d5",
        dayName: "الأحد (كارديو سويدي وجسم كامل)",
        exercises: [
          { id: "e19", name: "تمارين ضغط (Pushups)", sets: "4", reps: "أقصى تكرار" },
          { id: "e20", name: "عقلة (Pullups)", sets: "3", reps: "أقصى تكرار" },
          { id: "e21", name: "تمارين نط الحبل (Jump Rope)", sets: "3", reps: "2 دقيقة" },
          { id: "e22", name: "الاوربتراك جهاز Elliptical", sets: "1", reps: "20 دقيقة" },
        ],
      },
    ],
  },
];

// ─── Icons ───────────────────────────────────────────────────────────────────
const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
    />
  </svg>
);

const PlusIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-4 h-4"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const EditIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125"
    />
  </svg>
);

const TrashIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
    />
  </svg>
);

const PrintIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.72 13.897l-2.18-2.18a.75.75 0 010-1.06l4.24-4.24a.75.75 0 011.06 0l2.18 2.18m0 5.3l3.535 3.536m-3.535-3.536l3.536-3.535m0 0l2.18 2.18a.75.75 0 010 1.06l-4.24 4.24a.75.75 0 01-1.06 0l-2.18-2.18"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.75 12h10.5M9 9h6M9 15h3"
    />
  </svg>
);

const UserIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

export default function WorkoutsPage() {
  const [plans, setPlans] = useState(initialWorkoutPlans);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("list"); // "list" | "form"
  const [planToEdit, setPlanToEdit] = useState(null);

  // Delete Confirm State
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [planToDelete, setPlanToDelete] = useState(null);

  // Print state
  const [printPlan, setPrintPlan] = useState(null);

  // Filter plans
  const filteredPlans = useMemo(() => {
    return plans.filter((p) => {
      const matchSearch =
        p.member?.name?.includes(search) ||
        p.title?.includes(search) ||
        p.member?.phone?.includes(search);
      return matchSearch;
    });
  }, [plans, search]);

  const handleSavePlan = (data) => {
    if (planToEdit) {
      // Edit mode
      setPlans((prev) =>
        prev.map((p) => (p.id === planToEdit.id ? { ...p, ...data } : p))
      );
      setPlanToEdit(null);
    } else {
      // Add mode
      setPlans((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          ...data,
          createdAt: new Date(),
        },
      ]);
    }
    setView("list");
  };

  const handleEditClick = (plan) => {
    setPlanToEdit(plan);
    setView("form");
  };

  const handleDeleteClick = (plan) => {
    setPlanToDelete(plan);
    setDeleteOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (planToDelete) {
      setPlans((prev) => prev.filter((p) => p.id !== planToDelete.id));
      setPlanToDelete(null);
      setDeleteOpen(false);
    }
  };

  const handlePrintClick = (plan) => {
    setPrintPlan(plan);
    // Wait for the browser to draw the print elements, then open the print dialog
    setTimeout(() => {
      window.print();
    }, 150);
  };

  // Cleanup print state after dialog closes
  useEffect(() => {
    const handleAfterPrint = () => {
      setPrintPlan(null);
    };
    window.addEventListener("afterprint", handleAfterPrint);
    return () => window.removeEventListener("afterprint", handleAfterPrint);
  }, []);

  if (view === "form") {
    return (
      <WorkoutForm
        onCancel={() => {
          setView("list");
          setPlanToEdit(null);
        }}
        onSave={handleSavePlan}
        planToEdit={planToEdit}
        members={demoMembers}
      />
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto pb-16">
      {/* Print stylesheet injected to head */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          @page {
            margin: 0; /* Hides browser default header (title, date) and footer (URL, page numbers) */
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          /* Hide sidebar, headers, and standard layout */
          aside, header, nav, button, .no-print {
            display: none !important;
          }
          
          /* Reset container spaces */
          main {
            margin-right: 0 !important;
            margin-left: 0 !important;
            padding: 0 !important;
          }

          /* Force body background to be white and text to be black */
          body, main {
            background: white !important;
            color: black !important;
            margin: 0 !important;
          }

          /* Reset outer container styling */
          .w-full.max-w-7xl {
            max-width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          /* Show print area and align properly with custom margins inside the A4 sheet */
          #print-area {
            display: block !important;
            width: 100% !important;
            direction: rtl !important;
            background: white !important;
            color: black !important;
            padding: 8mm 15mm 12mm 15mm !important; /* Custom A4 sheet margins - reduced top padding to 8mm */
            box-sizing: border-box !important;
          }
        }
        @media screen {
          #print-area {
            display: none !important;
          }
        }
      ` }} />

      {/* Screen contents wrapped in no-print */}
      <div className="flex flex-col gap-7 no-print">
        {/* ── Page Header ─────────────────────────────────────────────── */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 style={{ color: "var(--text-primary)" }} className="text-2xl font-black">
              مناهج التدريب للّاعبين
            </h1>
            <p style={{ color: "var(--text-secondary)" }} className="text-sm mt-0.5">
              إجمالي {plans.length} كورسات تدريبية نشطة وموثقة
            </p>
          </div>

          <button
            onClick={() => {
              setPlanToEdit(null);
              setView("form");
            }}
            style={{
              background: "linear-gradient(135deg, #7c3aed, #a855f7)",
              color: "white",
              border: "none",
              boxShadow: "0 4px 20px rgba(124,58,237,0.4)",
              padding: "10px 20px",
              borderRadius: "14px",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <PlusIcon />
            إنشاء منهاج جديد
          </button>
        </div>

        {/* ── Filters Row ──────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span
              style={{
                color: "var(--text-muted)",
                position: "absolute",
                top: "50%",
                right: "14px",
                transform: "translateY(-50%)",
                pointerEvents: "none",
              }}
            >
              <SearchIcon />
            </span>
            <input
              type="text"
              placeholder="البحث باسم اللاعب، عنوان الكورس..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                color: "var(--text-primary)",
                width: "100%",
                padding: "11px 42px 11px 16px",
                borderRadius: "14px",
                fontSize: "13px",
                outline: "none",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "var(--border-bright)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")}
            />
          </div>
        </div>

        {/* ── Plans Grid List ────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPlans.length === 0 ? (
            <div
              style={{
                gridColumn: "1 / -1",
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                borderRadius: "22px",
                padding: "48px",
                textAlign: "center",
              }}
            >
              <p style={{ color: "var(--text-secondary)", fontSize: "14px", margin: 0 }}>
                لا توجد مناهج تدريبية تطابق بحثك.
              </p>
            </div>
          ) : (
            filteredPlans.map((plan) => (
              <div
                key={plan.id}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "22px",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  position: "relative",
                }}
              >
                {/* Member & Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      style={{
                        background: "var(--avatar-bg)",
                        border: "1px solid var(--avatar-border)",
                        color: "var(--avatar-text)",
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <UserIcon />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-black text-[var(--text-primary)] m-0">
                        {plan.member?.name}
                      </h3>
                      <p className="text-[13px] text-[var(--text-secondary)] m-0 mt-0.5">
                        هاتف اللاعب: {plan.member?.phone}
                      </p>
                    </div>
                  </div>

                  <span
                    style={{
                      background: "rgba(139,92,246,0.08)",
                      border: "1px solid rgba(139,92,246,0.15)",
                      color: "#a78bfa",
                      padding: "4px 10px",
                      borderRadius: "8px",
                      fontSize: "11px",
                      fontWeight: "700",
                    }}
                  >
                    {plan.days?.length || 0} أيام تمرين
                  </span>
                </div>

                {/* Title & Notes */}
                <div>
                  <h4 className="text-[14.5px] font-extrabold text-[var(--text-primary)] mb-1">
                    {plan.title}
                  </h4>
                  {plan.notes && (
                    <p
                      className="text-[13px] text-[var(--text-secondary)] leading-relaxed m-0"
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {plan.notes}
                    </p>
                  )}
                </div>

                {/* Training Days quick summary */}
                {plan.days && plan.days.length > 0 && (
                  <div
                    style={{
                      background: "var(--bg-elevated)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "14px",
                      padding: "10px 14px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                    }}
                  >
                    {plan.days.slice(0, 2).map((d, index) => (
                      <div key={d.id || index} className="flex justify-between items-center text-[12.5px]">
                        <span className="text-[var(--text-primary)] font-bold">{d.dayName}</span>
                        <span className="text-[var(--text-secondary)]">
                          {d.exercises?.length || 0} تمارين
                        </span>
                      </div>
                    ))}
                    {plan.days.length > 2 && (
                      <div className="text-[11.5px] text-[var(--text-muted)] font-semibold text-center border-t border-[var(--border-color)] pt-1.5 mt-0.5">
                        وغيرها من الأيام (+ {plan.days.length - 2} أيام أخرى)
                      </div>
                    )}
                  </div>
                )}

                {/* Actions Footer */}
                <div
                  className="flex items-center justify-between border-t border-[var(--border-color)] pt-4 mt-1"
                >
                  <span className="text-[11.5px] text-[var(--text-muted)] font-semibold">
                    تاريخ الإنشاء: {new Date(plan.createdAt || Date.now()).toLocaleDateString("ar-IQ")}
                  </span>

                  <div className="flex gap-2">
                    {/* Print Button */}
                    <button
                      onClick={() => handlePrintClick(plan)}
                      title="طباعة المنهاج"
                      style={{
                        background: "rgba(16,185,129,0.08)",
                        border: "1px solid rgba(16,185,129,0.15)",
                        color: "var(--accent-emerald)",
                        padding: "6px 12px",
                        borderRadius: "10px",
                        fontSize: "12px",
                        fontWeight: "700",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "rgba(16,185,129,0.15)";
                        e.currentTarget.style.borderColor = "rgba(16,185,129,0.3)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "rgba(16,185,129,0.08)";
                        e.currentTarget.style.borderColor = "rgba(16,185,129,0.15)";
                      }}
                    >
                      <PrintIcon />
                      طباعة
                    </button>

                    {/* Edit Button */}
                    <button
                      onClick={() => handleEditClick(plan)}
                      title="تعديل المنهاج"
                      style={{
                        background: "rgba(124,58,237,0.1)",
                        border: "1px solid rgba(124,58,237,0.2)",
                        color: "#a78bfa",
                        padding: "6px 12px",
                        borderRadius: "10px",
                        fontSize: "12px",
                        fontWeight: "700",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "rgba(124,58,237,0.2)";
                        e.currentTarget.style.borderColor = "rgba(124,58,237,0.4)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "rgba(124,58,237,0.1)";
                        e.currentTarget.style.borderColor = "rgba(124,58,237,0.2)";
                      }}
                    >
                      <EditIcon />
                      تعديل
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={() => handleDeleteClick(plan)}
                      title="حذف المنهاج"
                      style={{
                        background: "rgba(239,68,68,0.08)",
                        border: "1px solid rgba(239,68,68,0.15)",
                        color: "#f87171",
                        width: "32px",
                        height: "32px",
                        borderRadius: "10px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "rgba(239,68,68,0.15)";
                        e.currentTarget.style.borderColor = "rgba(239,68,68,0.3)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "rgba(239,68,68,0.08)";
                        e.currentTarget.style.borderColor = "rgba(239,68,68,0.15)";
                      }}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          open={deleteOpen}
          onClose={() => {
            setDeleteOpen(false);
            setPlanToDelete(null);
          }}
          onConfirm={handleDeleteConfirm}
          title="حذف منهاج تدريبي"
          description={
            planToDelete
              ? `هل أنت متأكد من رغبتك في حذف المنهاج "${planToDelete.title}" الخاص باللاعب "${planToDelete.member?.name}"؟ لا يمكن التراجع عن هذا الإجراء.`
              : ""
          }
        />
      </div>

      {/* ── A4 Print Container ─────────────────────────────────────── */}
      {printPlan && (
        <div id="print-area" className="print-container -mt-40" style={{ direction: "rtl", fontFamily: "Cairo, sans-serif", padding: "0", margin: "0", background: "white", color: "#111827" }}>
          {/* Cover Header Section */}
          <div style={{
            position: "relative",
            height: "110px", /* reduced from 150px to make it compact */
            width: "100%",
            borderRadius: "12px",
            overflow: "hidden",
            marginBottom: "16px"
          }}>
            {/* Real img tag to guarantee background printing on all browsers */}
            <img 
              src="/workout-cover.png" 
              style={{ 
                width: "100%", 
                height: "100%", 
                objectFit: "cover",
                position: "absolute",
                top: 0,
                left: 0,
                zIndex: 1
              }} 
            />
            {/* Dark/purple overlay gradient */}
            <div style={{
              position: "absolute",
              top: 0, right: 0, left: 0, bottom: 0,
              background: "linear-gradient(135deg, rgba(17, 24, 39, 0.94) 0%, rgba(124, 58, 237, 0.45) 100%)",
              zIndex: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 24px"
            }}>
              {/* Gym Name & VIP Badge */}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <h1 style={{ color: "white", fontSize: "22px", fontWeight: "900", margin: 0, fontFamily: "Cairo" }}>
                  {demoGym.name}
                </h1>
                <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                  <span style={{
                    background: "rgba(255, 215, 0, 0.15)",
                    border: "1px solid rgba(255, 215, 0, 0.4)",
                    color: "#ffd700",
                    padding: "2px 7px",
                    borderRadius: "5px",
                    fontSize: "10px",
                    fontWeight: "800",
                    letterSpacing: "0.05em"
                  }}>
                    PERSONAL TRAINING
                  </span>
                  <span style={{
                    background: "rgba(168, 85, 247, 0.2)",
                    border: "1px solid rgba(168, 85, 247, 0.4)",
                    color: "#c084fc",
                    padding: "2px 7px",
                    borderRadius: "5px",
                    fontSize: "10px",
                    fontWeight: "800"
                  }}>
                    VIP PROGRAM
                  </span>
                </div>
              </div>

              {/* Coach details */}
              <div style={{ color: "white", textAlign: "left", fontSize: "11.5px", lineHeight: "1.5" }}>
                <p style={{ margin: 0, fontWeight: "800" }}>المدرب المسؤول</p>
                <p style={{ margin: 0, color: "#d1d5db" }}>الكابتن سعدون</p>
                <p style={{ margin: 0, color: "#9ca3af", direction: "ltr" }}>{demoGym.phone}</p>
              </div>
            </div>
          </div>

          {/* Member Profile Card */}
          <div style={{
            background: "#f9fafb",
            border: "1px solid #e5e7eb",
            borderRadius: "14px",
            padding: "16px",
            marginBottom: "16px"
          }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr 1fr",
              gap: "16px",
              paddingBottom: "12px",
              borderBottom: "1px solid #e5e7eb"
            }}>
              <div>
                <span style={{ fontSize: "10px", color: "#6b7280", fontWeight: "700", display: "block", marginBottom: "3px" }}>اللاعب المستفيد</span>
                <span style={{ fontSize: "14.5px", color: "#111827", fontWeight: "900" }}>{printPlan.member?.name}</span>
                <span style={{ fontSize: "11.5px", color: "#4b5563", display: "block", marginTop: "1px" }}>هاتف: {printPlan.member?.phone}</span>
              </div>
              <div>
                <span style={{ fontSize: "10px", color: "#6b7280", fontWeight: "700", display: "block", marginBottom: "3px" }}>عنوان المنهاج</span>
                <span style={{ fontSize: "14.5px", color: "#7c3aed", fontWeight: "900" }}>{printPlan.title}</span>
              </div>
              <div style={{ textAlign: "left" }}>
                <span style={{ fontSize: "10px", color: "#6b7280", fontWeight: "700", display: "block", marginBottom: "3px" }}>تاريخ الإصدار</span>
                <span style={{ fontSize: "13.5px", color: "#111827", fontWeight: "800" }}>
                  {new Date(printPlan.createdAt || Date.now()).toLocaleDateString("ar-IQ", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                  })}
                </span>
              </div>
            </div>

            {/* Recommendations / Notes */}
            {printPlan.notes && (
              <div style={{ marginTop: "12px" }}>
                <span style={{ fontSize: "10.5px", color: "#6b7280", fontWeight: "800", display: "block", marginBottom: "3px" }}>توصيات وملاحظات كابتن الصالة:</span>
                <p style={{ margin: 0, fontSize: "12.5px", color: "#374151", lineHeight: "1.5", fontWeight: "500" }}>
                  {printPlan.notes}
                </p>
              </div>
            )}
          </div>

          {/* Training Days */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {printPlan.days?.map((day, idx) => (
              <div key={day.id || idx} style={{
                border: "1px solid #e5e7eb",
                borderRadius: "14px",
                padding: "16px",
                pageBreakInside: "avoid",
                breakInside: "avoid-page",
                background: "white"
              }}>
                {/* Day Header */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "2px solid #7c3aed",
                  paddingBottom: "6px",
                  marginBottom: "12px"
                }}>
                  <h3 style={{
                    color: "#111827",
                    fontSize: "15px",
                    fontWeight: "900",
                    margin: 0,
                    display: "flex",
                    alignItems: "center",
                    gap: "6px"
                  }}>
                    <span style={{
                      background: "#7c3aed",
                      width: "4px",
                      height: "14px",
                      borderRadius: "2px",
                      display: "inline-block"
                    }}></span>
                    {day.dayName}
                  </h3>
                  <span style={{
                    background: "#f3f4f6",
                    color: "#4b5563",
                    padding: "2px 7px",
                    borderRadius: "5px",
                    fontSize: "11px",
                    fontWeight: "700"
                  }}>
                    {day.exercises?.length || 0} تمارين مخصصة
                  </span>
                </div>

                {/* Exercises Table */}
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "right" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
                      <th style={{ padding: "8px 6px", fontSize: "11px", color: "#6b7280", fontWeight: "800", width: "35px" }}>#</th>
                      <th style={{ padding: "8px 6px", fontSize: "11px", color: "#6b7280", fontWeight: "800" }}>التمرين</th>
                      <th style={{ padding: "8px 6px", fontSize: "11px", color: "#6b7280", fontWeight: "800", width: "70px", textAlign: "center" }}>الجولات</th>
                      <th style={{ padding: "8px 6px", fontSize: "11px", color: "#6b7280", fontWeight: "800", width: "130px", textAlign: "center" }}>التكرار والوزن</th>
                      {/* <th style={{ padding: "8px 6px", fontSize: "11px", color: "#6b7280", fontWeight: "800", width: "110px", textAlign: "center" }}>ملاحظات الأداء</th> */}
                    </tr>
                  </thead>
                  <tbody>
                    {day.exercises?.map((ex, exIdx) => (
                      <tr key={ex.id || exIdx} style={{
                        borderBottom: "1px solid #f3f4f6",
                        background: exIdx % 2 === 0 ? "transparent" : "#fafafa"
                      }}>
                        <td style={{ padding: "10px 6px", fontSize: "12.5px", color: "#9ca3af", fontWeight: "700" }}>
                          {String(exIdx + 1).padStart(2, '0')}
                        </td>
                        <td style={{ padding: "10px 6px", fontSize: "13px", color: "#111827", fontWeight: "700" }}>
                          {ex.name}
                        </td>
                        <td style={{ padding: "10px 6px", fontSize: "12px", color: "#111827", fontWeight: "800", textAlign: "center" }}>
                          <span style={{
                            background: "rgba(124, 58, 237, 0.08)",
                            color: "#7c3aed",
                            padding: "2px 6px",
                            borderRadius: "4px",
                            fontSize: "11.5px",
                            fontWeight: "800"
                          }}>
                            {ex.sets}
                          </span>
                        </td>
                        <td style={{ padding: "10px 6px", fontSize: "12px", color: "#111827", fontWeight: "700", textAlign: "center", direction: "ltr" }}>
                          {ex.reps}
                        </td>
                        {/* <td style={{ padding: "10px 6px", fontSize: "11px", color: "#9ca3af", textAlign: "center" }}>
                          <span style={{
                            borderBottom: "1px dashed #ddd",
                            display: "block",
                            height: "16px",
                            width: "70px",
                            margin: "0 auto"
                          }}></span>
                        </td> */}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>

          {/* Premium Footer */}
          <div style={{
            borderTop: "1px solid #e5e7eb",
            padding: "16px 0 0 0",
            marginTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "10.5px",
            color: "#9ca3af",
            fontWeight: "600"
          }}>
            <span>برنامج تدريب شخصي - {demoGym.name}</span>
            <span style={{ fontSize: "11.5px", color: "#4b5563", fontWeight: "700" }}>البطولة تحتاج إلى التزام! 💪</span>
            <span>GymOS للصالات الرياضية</span>
          </div>
        </div>
      )}
    </div>
  );
}
