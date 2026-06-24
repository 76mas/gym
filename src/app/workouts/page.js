"use client";

import { useState, useMemo, useEffect } from "react";
import { 
  getWorkoutPlans, 
  createWorkoutPlan, 
  updateWorkoutPlan, 
  deleteWorkoutPlan, 
  getGymAndMembers 
} from "./action";
import WorkoutForm from "./WorkoutForm";
import ConfirmModal from "@/components/ConfirmModal";
import { message } from "antd";

// ─── Icons ───────────────────────────────────────────────────────────────────
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
  </svg>
);

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const EditIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>
);

const PrintIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.897l-2.18-2.18a.75.75 0 010-1.06l4.24-4.24a.75.75 0 011.06 0l2.18 2.18m0 5.3l3.535 3.536m-3.535-3.536l3.536-3.535m0 0l2.18 2.18a.75.75 0 010 1.06l-4.24 4.24a.75.75 0 01-1.06 0l-2.18-2.18" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12h10.5M9 9h6M9 15h3" />
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const PaletteIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-1.247 2.25 2.25 0 0 1 2.25-2.25H16.5a2.25 2.25 0 0 0 2.25-2.25v-.878a2.25 2.25 0 1 0-1.5-2.122v.878a3.75 3.75 0 0 1-3.75 3.75H9.53Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM13.5 6a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM18 10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
  </svg>
);

export default function WorkoutsPage() {
  const [plans, setPlans] = useState([]);
  const [members, setMembers] = useState([]);
  const [gym, setGym] = useState(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [view, setView] = useState("list"); // "list" | "form"
  const [planToEdit, setPlanToEdit] = useState(null);

  // Delete Confirm State
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [planToDelete, setPlanToDelete] = useState(null);

  // Print & Customizer Modal State
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [customizerPlan, setCustomizerPlan] = useState(null);
  const [printPlan, setPrintPlan] = useState(null);

  // Customizer options
  const [themeColor, setThemeColor] = useState("#7c3aed"); // Violet default
  const [coverType, setCoverType] = useState("image"); // "image" | "gradient" | "logo"
  const [showQrCode, setShowQrCode] = useState(true);
  const [showWeightsColumn, setShowWeightsColumn] = useState(true);
  const [showCoachInfo, setShowCoachInfo] = useState(true);
  const [showNotes, setShowNotes] = useState(true);

  // Get active plans based on client search (in case we want client search or trigger fetch)
  useEffect(() => {
    loadData();
  }, [search]);

  const loadData = async () => {
    try {
      const resGym = await getGymAndMembers();
      if (resGym.success) {
        setMembers(resGym.members);
        setGym(resGym.gym);
      }
      const resPlans = await getWorkoutPlans(search);
      if (resPlans.success) {
        setPlans(resPlans.plans);
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ أثناء تحميل البيانات");
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlan = async (data) => {
    try {
      setLoading(true);
      if (planToEdit) {
        // Edit mode
        const res = await updateWorkoutPlan(planToEdit.id, data);
        if (res.success) {
          message.success("تم تحديث المنهج التدريبي بنجاح");
          setPlanToEdit(null);
          setView("list");
          loadData();
        } else {
          message.error(res.error || "حدث خطأ أثناء تعديل المنهج");
        }
      } else {
        // Add mode
        const res = await createWorkoutPlan(data);
        if (res.success) {
          message.success("تم إضافة المنهج التدريبي بنجاح");
          setView("list");
          loadData();
        } else {
          message.error(res.error || "حدث خطأ أثناء إضافة المنهج");
        }
      }
    } catch (e) {
      console.error(e);
      message.error("حدث خطأ أثناء الحفظ");
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (plan) => {
    setPlanToEdit(plan);
    setView("form");
  };

  const handleDeleteClick = (plan) => {
    setPlanToDelete(plan);
    setDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (planToDelete) {
      try {
        setLoading(true);
        const res = await deleteWorkoutPlan(planToDelete.id);
        if (res.success) {
          message.success("تم حذف المنهج التدريبي بنجاح");
          setPlanToDelete(null);
          setDeleteOpen(false);
          loadData();
        } else {
          message.error(res.error || "حدث خطأ أثناء الحذف");
        }
      } catch (err) {
        console.error(err);
        message.error("حدث خطأ أثناء الحذف");
      } finally {
        setLoading(false);
      }
    }
  };

  // Open customizer modal
  const handleOpenCustomizer = (plan) => {
    setCustomizerPlan(plan);
    setCustomizerOpen(true);
  };

  // Trigger Print dialog
  const handlePrintClick = () => {
    setPrintPlan(customizerPlan);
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

  // Helpers for dynamic styling
  const getThemeColorRgb = (hex) => {
    if (hex === "#7c3aed") return "124, 58, 237"; // Violet
    if (hex === "#10b981") return "16, 185, 129"; // Emerald
    if (hex === "#2563eb") return "37, 99, 235"; // Blue
    if (hex === "#dc2626") return "220, 38, 38"; // Red
    if (hex === "#111827") return "17, 24, 39"; // Dark
    return "124, 58, 237";
  };

  const currentGymName = gym?.name || "صالتك الرياضية";
  const currentGymPhone = gym?.phone || "لا يوجد رقم هاتف";

  // URL for QR Code linking to player mobile interactive view
  const publicPlayerViewUrl = typeof window !== "undefined"
    ? `${window.location.origin}/view/${customizerPlan?.id}`
    : `https://gymos.app/view/${customizerPlan?.id}`;

  const qrCodeImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(publicPlayerViewUrl)}`;

  if (view === "form") {
    return (
      <WorkoutForm
        onCancel={() => {
          setView("list");
          setPlanToEdit(null);
        }}
        onSave={handleSavePlan}
        planToEdit={planToEdit}
        members={members}
      />
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto pb-16">
      {/* ─── Media Print CSS overrides ─── */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          @page {
            size: A4 portrait;
            margin: 12mm 15mm 12mm 15mm;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          aside, header, nav, button, .no-print, .ant-modal, .ant-modal-root {
            display: none !important;
          }
          
          main {
            margin: 0 !important;
            padding: 0 !important;
          }

          body, main {
            background: white !important;
            color: #111827 !important;
            margin: 0 !important;
            font-family: 'Cairo', sans-serif !important;
          }

          .w-full.max-w-7xl {
            max-width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          #print-area {
            display: block !important;
            width: 100% !important;
            direction: rtl !important;
            background: white !important;
            color: #111827 !important;
            padding: 0 !important;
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
              إجمالي {plans.length} كورسات تدريبية نشطة وموثقة في الصالة الرياضية
            </p>
          </div>

          <button
            onClick={() => {
              setPlanToEdit(null);
              setView("form");
            }}
            style={{
              background: "var(--accent-violet)",
              color: "white",
              border: "none",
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

        {/* Loading Indicator */}
        {loading && plans.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-[var(--text-secondary)] text-sm">جاري تحميل مناهج التدريب...</p>
          </div>
        ) : (
          /* ── Plans Grid List ────────────────────────────────────────── */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {plans.length === 0 ? (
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
              plans.map((plan) => (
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
                            {d.exercises ? (Array.isArray(d.exercises) ? d.exercises.length : 0) : 0} تمارين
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
                      تاريخ الإنشاء: {new Date(plan.createdAt).toLocaleDateString("ar-IQ")}
                    </span>

                    <div className="flex gap-2">
                      {/* Print PDF Customizer Trigger */}
                      <button
                        onClick={() => handleOpenCustomizer(plan)}
                        title="تصميم وطباعة المنهاج"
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
                        طباعة A4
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
        )}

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

      {/* ─── Print Customizer Modal (A4 Customizer & PDF Builder) ─── */}
      {customizerOpen && customizerPlan && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(9, 13, 22, 0.85)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "20px",
          direction: "rtl"
        }} className="no-print">
          <div style={{
            background: "var(--bg-glass-bright)",
            border: "1px solid var(--border-color)",
            borderRadius: "28px",
            width: "100%",
            maxWidth: "1100px",
            maxHeight: "92vh",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
          }}>
            {/* Modal Header */}
            <div style={{
              padding: "20px 24px",
              borderBottom: "1px solid var(--border-color)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <div>
                <h2 style={{ color: "var(--text-primary)", fontSize: "18px", fontWeight: "900", margin: 0, display: "flex", alignItems: "center", gap: "8px" }}>
                  <PaletteIcon />
                  مصمم ومخصّص كورس الـ A4 PDF الاحترافي
                </h2>
                <p style={{ color: "var(--text-secondary)", fontSize: "12.5px", margin: "4px 0 0 0" }}>
                  قم بتخصيص السمة اللونية للجم، محتويات الطباعة وتفاصيل الورقة بدقة عالية.
                </p>
              </div>
              <button
                onClick={() => {
                  setCustomizerOpen(false);
                  setCustomizerPlan(null);
                }}
                style={{
                  background: "var(--bg-elevated)",
                  border: "none",
                  color: "var(--text-secondary)",
                  borderRadius: "10px",
                  height: "36px",
                  width: "36px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
              overflow: "hidden",
              flex: 1
            }} className="customizer-grid">
              
              {/* Left Side: Live A4 Preview Page */}
              <div style={{
                background: "rgba(0,0,0,0.15)",
                padding: "24px",
                overflowY: "auto",
                display: "flex",
                justifyContent: "center",
                borderLeft: "1px solid var(--border-color)"
              }}>
                {/* Paper sheet */}
                <div style={{
                  background: "#ffffff",
                  width: "100%",
                  maxWidth: "500px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                  borderRadius: "4px",
                  padding: "25px 30px",
                  color: "#111827",
                  fontFamily: "Cairo, sans-serif",
                  fontSize: "12px",
                  lineHeight: "1.5",
                  boxSizing: "border-box"
                }}>
                  {/* Preview Banner Cover */}
                  {coverType === "image" && (
                    <div style={{
                      position: "relative",
                      height: "75px",
                      borderRadius: "6px",
                      overflow: "hidden",
                      marginBottom: "14px"
                    }}>
                      <img src="/workout-cover.png" alt="Cover" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", zIndex: 1 }} />
                      <div style={{
                        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                        background: `linear-gradient(135deg, rgba(17, 24, 39, 0.94) 0%, rgba(${getThemeColorRgb(themeColor)}, 0.45) 100%)`,
                        zIndex: 2, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px"
                      }}>
                        <h3 style={{ color: "white", fontSize: "15px", fontWeight: "900", margin: 0 }}>{currentGymName}</h3>
                        <div style={{ color: "#d1d5db", fontSize: "9.5px", textAlign: "left" }}>
                          <p style={{ margin: 0, fontWeight: "700" }}>المدرب المسؤول</p>
                          <p style={{ margin: 0 }}>{gym?.managerName || "الكابتن"}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {coverType === "gradient" && (
                    <div style={{
                      height: "65px",
                      borderRadius: "6px",
                      background: `linear-gradient(135deg, ${themeColor} 0%, #1f2937 100%)`,
                      marginBottom: "14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 16px",
                      color: "#ffffff"
                    }}>
                      <h3 style={{ fontSize: "15px", fontWeight: "900", margin: 0 }}>{currentGymName}</h3>
                      <span style={{ fontSize: "10px", opacity: 0.8 }}>برنامج تدريب شخصي ⚡</span>
                    </div>
                  )}

                  {coverType === "logo" && (
                    <div style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "10px 0",
                      borderBottom: `2px solid ${themeColor}`,
                      marginBottom: "14px"
                    }}>
                      {gym?.logoUrl ? (
                        <img src={gym.logoUrl} alt="Logo" style={{ height: "45px", marginBottom: "6px", objectFit: "contain" }} />
                      ) : (
                        <div style={{ fontSize: "18px", fontWeight: "900", color: themeColor, marginBottom: "4px" }}>{currentGymName}</div>
                      )}
                      <span style={{ fontSize: "10px", color: "#6b7280", fontWeight: "bold" }}>منهاج تدريبي موثق - A4 SHEET</span>
                    </div>
                  )}

                  {/* Member & Plan Info Card */}
                  <div style={{
                    background: "#f9fafb",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    padding: "10px 12px",
                    marginBottom: "14px",
                    display: "grid",
                    gridTemplateColumns: "1.2fr 1fr",
                    gap: "10px"
                  }}>
                    <div>
                      <span style={{ fontSize: "9px", color: "#6b7280", fontWeight: "bold", display: "block" }}>اللاعب المستفيد</span>
                      <span style={{ fontSize: "12px", fontWeight: "800", color: "#111827" }}>{customizerPlan.member?.name}</span>
                      <span style={{ fontSize: "9.5px", color: "#6b7280", display: "block" }}>هاتف: {customizerPlan.member?.phone}</span>
                    </div>
                    <div>
                      <span style={{ fontSize: "9px", color: "#6b7280", fontWeight: "bold", display: "block" }}>اسم الكورس التدريبي</span>
                      <span style={{ fontSize: "12px", fontWeight: "800", color: themeColor }}>{customizerPlan.title}</span>
                    </div>
                  </div>

                  {/* Recommendations */}
                  {showNotes && customizerPlan.notes && (
                    <div style={{
                      borderRight: `3px solid ${themeColor}`,
                      background: "#fafafa",
                      padding: "8px 12px",
                      borderRadius: "0 6px 6px 0",
                      marginBottom: "14px"
                    }}>
                      <span style={{ fontSize: "9.5px", color: "#6b7280", fontWeight: "bold", display: "block", marginBottom: "2px" }}>توصيات المدرب:</span>
                      <p style={{ margin: 0, fontSize: "11px", color: "#374151" }}>{customizerPlan.notes}</p>
                    </div>
                  )}

                  {/* Preview Training Day */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {customizerPlan.days?.slice(0, 1).map((day, dIdx) => (
                      <div key={day.id || dIdx} style={{
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                        padding: "10px 12px"
                      }}>
                        <div style={{
                          display: "flex", justifyContent: "space-between", alignItems: "center",
                          borderBottom: `2px solid ${themeColor}`, paddingBottom: "4px", marginBottom: "8px"
                        }}>
                          <span style={{ fontWeight: "800", fontSize: "12px", color: "#111827" }}>{day.dayName}</span>
                          <span style={{ fontSize: "10px", color: "#6b7280" }}>{day.exercises?.length || 0} تمارين</span>
                        </div>

                        {/* Exercise Table preview */}
                        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "right" }}>
                          <thead>
                            <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
                              <th style={{ padding: "4px 2px", fontSize: "9.5px", color: "#6b7280", width: "20px" }}>#</th>
                              <th style={{ padding: "4px 2px", fontSize: "9.5px", color: "#6b7280" }}>اسم التمرين</th>
                              <th style={{ padding: "4px 2px", fontSize: "9.5px", color: "#6b7280", width: "45px", textAlign: "center" }}>الجولات</th>
                              <th style={{ padding: "4px 2px", fontSize: "9.5px", color: "#6b7280", width: "70px", textAlign: "center" }}>التكرار والوزن</th>
                              {showWeightsColumn && (
                                <th style={{ padding: "4px 2px", fontSize: "9.5px", color: "#6b7280", width: "75px", textAlign: "center" }}>الأداء الفعلي</th>
                              )}
                            </tr>
                          </thead>
                          <tbody>
                            {day.exercises?.slice(0, 3).map((ex, exIdx) => (
                              <tr key={ex.id || exIdx} style={{ borderBottom: "1px solid #f3f4f6" }}>
                                <td style={{ padding: "6px 2px", color: "#9ca3af", fontSize: "10px", fontWeight: "bold" }}>{exIdx + 1}</td>
                                <td style={{ padding: "6px 2px", color: "#111827", fontWeight: "bold" }}>{ex.name}</td>
                                <td style={{ padding: "6px 2px", textAlign: "center" }}>
                                  <span style={{ background: `rgba(${getThemeColorRgb(themeColor)}, 0.08)`, color: themeColor, padding: "1px 5px", borderRadius: "3px", fontSize: "9.5px", fontWeight: "bold" }}>
                                    {ex.sets}
                                  </span>
                                </td>
                                <td style={{ padding: "6px 2px", color: "#4b5563", fontSize: "9.5px", textAlign: "center", direction: "ltr" }}>{ex.reps}</td>
                                {showWeightsColumn && (
                                  <td style={{ padding: "6px 2px", color: "#9ca3af", fontSize: "9.5px", textAlign: "center" }}>
                                    <span style={{ borderBottom: "1px dashed #d1d5db", display: "inline-block", width: "50px", height: "10px" }}></span>
                                  </td>
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ))}
                  </div>

                  {/* QR Code Callout Block */}
                  {showQrCode && (
                    <div style={{
                      marginTop: "16px",
                      background: "#f3f4f6",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between"
                    }}>
                      <div style={{ flex: 1, paddingLeft: "10px" }}>
                        <span style={{ fontWeight: "800", fontSize: "10.5px", color: "#111827", display: "block" }}>⚡ منهاجك تفاعلي على الهاتف!</span>
                        <p style={{ margin: "2px 0 0 0", fontSize: "9px", color: "#6b7280", lineHeight: "1.3" }}>
                          امسح كود الـ QR بكاميرا الهاتف لمتابعة التمرين، تشغيل مؤقت الراحة الصوتي وتسجيل الجولات بنقرة واحدة!
                        </p>
                      </div>
                      <div style={{ height: "40px", width: "40px", background: "#ffffff", border: "1px solid #ddd", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {/* Mock QR image for preview */}
                        <span style={{ fontSize: "14px" }}>📱</span>
                      </div>
                    </div>
                  )}

                  {/* Footer */}
                  <div style={{
                    borderTop: "1px solid #e5e7eb",
                    paddingTop: "10px",
                    marginTop: "16px",
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "8.5px",
                    color: "#9ca3af"
                  }}>
                    <span>برنامج تدريب شخصي - {currentGymName}</span>
                    <span>GymOS للمشتركين</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Options Panel */}
              <div style={{
                padding: "24px",
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "24px"
              }}>
                
                {/* 1. Theme Color selector */}
                <div>
                  <label style={{ color: "var(--text-primary)", fontWeight: "bold", fontSize: "14px", display: "block", marginBottom: "10px" }}>
                    اختر السمة اللونية للطباعة:
                  </label>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {[
                      { hex: "#7c3aed", name: "بنفسجي" },
                      { hex: "#10b981", name: "أخضر" },
                      { hex: "#2563eb", name: "أزرق" },
                      { hex: "#dc2626", name: "أحمر" },
                      { hex: "#111827", name: "أسود" },
                    ].map((col) => (
                      <button
                        key={col.hex}
                        onClick={() => setThemeColor(col.hex)}
                        style={{
                          background: col.hex,
                          height: "36px",
                          width: "36px",
                          borderRadius: "50%",
                          border: themeColor === col.hex ? "3px solid #ffffff" : "1px solid rgba(255,255,255,0.2)",
                          boxShadow: themeColor === col.hex ? "0 0 10px rgba(255,255,255,0.4)" : "none",
                          cursor: "pointer",
                          position: "relative"
                        }}
                        title={col.name}
                      >
                        {themeColor === col.hex && (
                          <span style={{ color: "white", fontSize: "12px", display: "flex", justifyContent: "center", alignItems: "center" }}>✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Cover image settings */}
                <div>
                  <label style={{ color: "var(--text-primary)", fontWeight: "bold", fontSize: "14px", display: "block", marginBottom: "10px" }}>
                    شكل غلاف المنهج (Header):
                  </label>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {[
                      { id: "image", label: "صورة رياضية متكاملة (مع فلتر ألوان الصالة)" },
                      { id: "gradient", label: "تدرج لوني يعتمد على لون الصالة فقط (كلاسيكي)" },
                      { id: "logo", label: "تنسيق أبيض نظيف مع شعار الصالة" }
                    ].map((opt) => (
                      <label key={opt.id} style={{
                        display: "flex", alignItems: "center", gap: "10px",
                        color: "var(--text-secondary)", fontSize: "13px", cursor: "pointer",
                        padding: "8px 12px", borderRadius: "10px",
                        background: coverType === opt.id ? "var(--bg-elevated)" : "transparent"
                      }}>
                        <input
                          type="radio"
                          name="coverType"
                          checked={coverType === opt.id}
                          onChange={() => setCoverType(opt.id)}
                          style={{ accentColor: "var(--accent-violet)" }}
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>

                {/* 3. Content Toggles */}
                <div>
                  <label style={{ color: "var(--text-primary)", fontWeight: "bold", fontSize: "14px", display: "block", marginBottom: "10px" }}>
                    محتويات ورقة الـ A4:
                  </label>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {/* QR code */}
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontSize: "13px", cursor: "pointer" }}>
                      <input
                        type="checkbox"
                        checked={showQrCode}
                        onChange={(e) => setShowQrCode(e.target.checked)}
                        style={{ height: "16px", width: "16px", accentColor: "var(--accent-violet)" }}
                      />
                      <div>
                        <strong>توليد QR Code تفاعلي للاعب 📱</strong>
                        <span style={{ display: "block", fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                          يتيح للاعب مسح الكود لمتابعة التمارين ومؤقت الراحة من هاتفه بالصالة
                        </span>
                      </div>
                    </label>

                    {/* Weight columns */}
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontSize: "13px", cursor: "pointer" }}>
                      <input
                        type="checkbox"
                        checked={showWeightsColumn}
                        onChange={(e) => setShowWeightsColumn(e.target.checked)}
                        style={{ height: "16px", width: "16px", accentColor: "var(--accent-violet)" }}
                      />
                      <div>
                        <strong>إضافة عمود "الأداء الفعلي" ورقي ✍️</strong>
                        <span style={{ display: "block", fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                          يترك مسافة فارغة بالقرب من كل تمرين ليكتب اللاعب الوزن الفعلي بالقلم
                        </span>
                      </div>
                    </label>

                    {/* Coach Notes */}
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontSize: "13px", cursor: "pointer" }}>
                      <input
                        type="checkbox"
                        checked={showNotes}
                        onChange={(e) => setShowNotes(e.target.checked)}
                        style={{ height: "16px", width: "16px", accentColor: "var(--accent-violet)" }}
                      />
                      <div>
                        <strong>تضمين توصيات وملاحظات الكابتن</strong>
                      </div>
                    </label>

                    {/* Coach info */}
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontSize: "13px", cursor: "pointer" }}>
                      <input
                        type="checkbox"
                        checked={showCoachInfo}
                        onChange={(e) => setShowCoachInfo(e.target.checked)}
                        style={{ height: "16px", width: "16px", accentColor: "var(--accent-violet)" }}
                      />
                      <div>
                        <strong>تضمين معلومات الاتصال والجم في الأعلى والأسفل</strong>
                      </div>
                    </label>
                  </div>
                </div>

              </div>

            </div>

            {/* Modal Footer */}
            <div style={{
              padding: "16px 24px",
              borderTop: "1px solid var(--border-color)",
              display: "flex",
              justifyContent: "flex-end",
              gap: "12px",
              background: "rgba(0,0,0,0.05)"
            }}>
              <button
                onClick={() => {
                  setCustomizerOpen(false);
                  setCustomizerPlan(null);
                }}
                style={{
                  background: "transparent",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-secondary)",
                  padding: "10px 20px",
                  borderRadius: "12px",
                  fontSize: "13px",
                  fontWeight: "700",
                  cursor: "pointer"
                }}
              >
                إلغاء
              </button>
              <button
                onClick={handlePrintClick}
                style={{
                  background: "var(--accent-emerald)",
                  color: "white",
                  border: "none",
                  padding: "10px 24px",
                  borderRadius: "12px",
                  fontSize: "13px",
                  fontWeight: "700",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}
              >
                <PrintIcon />
                طباعة وحفظ كـ PDF
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ─── REAL A4 PRINT OUT CONTAINER (RENDERED OUTSIDE WORKSPACE VIEW ONLY WHEN PRINTING) ─── */}
      {printPlan && (
        <div id="print-area" style={{ direction: "rtl", fontFamily: "Cairo, sans-serif", width: "100%", background: "white", color: "#111827", padding: 0 }}>
          
          {/* Header Cover */}
          {coverType === "image" && (
            <div style={{
              position: "relative",
              height: "120px",
              width: "100%",
              borderRadius: "12px",
              overflow: "hidden",
              marginBottom: "20px"
            }}>
              <img 
                src="/workout-cover.png" 
                style={{ 
                  width: "100%", 
                  height: "100%", 
                  objectFit: "cover",
                  position: "absolute",
                  top: 0, left: 0,
                  zIndex: 1
                }} 
              />
              <div style={{
                position: "absolute",
                top: 0, right: 0, left: 0, bottom: 0,
                background: `linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(${getThemeColorRgb(themeColor)}, 0.5) 100%)`,
                zIndex: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 24px"
              }}>
                <div>
                  <h1 style={{ color: "white", fontSize: "24px", fontWeight: "900", margin: 0 }}>
                    {currentGymName}
                  </h1>
                  <span style={{
                    background: "rgba(255, 255, 255, 0.15)",
                    border: `1px solid ${themeColor}`,
                    color: "white",
                    padding: "2px 8px",
                    borderRadius: "5px",
                    fontSize: "11px",
                    fontWeight: "800",
                    display: "inline-block",
                    marginTop: "6px"
                  }}>
                    برنامج التدريب الشخصي (VIP)
                  </span>
                </div>

                {showCoachInfo && (
                  <div style={{ color: "white", textAlign: "left", fontSize: "12px", lineHeight: "1.6" }}>
                    <p style={{ margin: 0, fontWeight: "800" }}>المدرب المسؤول</p>
                    <p style={{ margin: 0, color: "#e5e7eb" }}>الكابتن: {gym?.managerName || "سعدون"}</p>
                    <p style={{ margin: 0, color: "#d1d5db", direction: "ltr" }}>{currentGymPhone}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {coverType === "gradient" && (
            <div style={{
              height: "100px",
              borderRadius: "12px",
              background: `linear-gradient(135deg, ${themeColor} 0%, #1f2937 100%)`,
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 24px",
              color: "#ffffff"
            }}>
              <div>
                <h1 style={{ fontSize: "24px", fontWeight: "900", margin: 0 }}>{currentGymName}</h1>
                <span style={{ fontSize: "12px", opacity: 0.9 }}>نظام المناهج الرياضية والتمارين المخصصة</span>
              </div>
              {showCoachInfo && (
                <div style={{ textAlign: "left", fontSize: "11.5px" }}>
                  <p style={{ margin: 0, fontWeight: "800" }}>الكابتن المسؤول: {gym?.managerName}</p>
                  <p style={{ margin: 0, opacity: 0.8 }}>الهاتف: {currentGymPhone}</p>
                </div>
              )}
            </div>
          )}

          {coverType === "logo" && (
            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px 0",
              borderBottom: `3px solid ${themeColor}`,
              marginBottom: "20px"
            }}>
              {gym?.logoUrl ? (
                <img src={gym.logoUrl} alt="Logo" style={{ height: "65px", marginBottom: "8px", objectFit: "contain" }} />
              ) : (
                <div style={{ fontSize: "28px", fontWeight: "900", color: themeColor, marginBottom: "4px" }}>{currentGymName}</div>
              )}
              <span style={{ fontSize: "12px", color: "#4b5563", fontWeight: "bold", letterSpacing: "1px" }}>
                برنامج تدريبي متكامل ومخصص للاعبين
              </span>
            </div>
          )}

          {/* Member Info Block */}
          <div style={{
            background: "#f9fafb",
            border: "1px solid #e5e7eb",
            borderRadius: "12px",
            padding: "16px",
            marginBottom: "20px",
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr 1fr",
            gap: "16px"
          }}>
            <div>
              <span style={{ fontSize: "10px", color: "#6b7280", fontWeight: "700", display: "block", marginBottom: "3px" }}>اللاعب المستهدف</span>
              <span style={{ fontSize: "15px", color: "#111827", fontWeight: "900" }}>{printPlan.member?.name}</span>
              <span style={{ fontSize: "12px", color: "#4b5563", display: "block", marginTop: "1px" }}>هاتف: {printPlan.member?.phone}</span>
            </div>
            <div>
              <span style={{ fontSize: "10px", color: "#6b7280", fontWeight: "700", display: "block", marginBottom: "3px" }}>عنوان المنهاج</span>
              <span style={{ fontSize: "15px", color: themeColor, fontWeight: "900" }}>{printPlan.title}</span>
              <span style={{ fontSize: "12px", color: "#4b5563", display: "block", marginTop: "1px" }}>صالة: {currentGymName}</span>
            </div>
            <div style={{ textAlign: "left" }}>
              <span style={{ fontSize: "10px", color: "#6b7280", fontWeight: "700", display: "block", marginBottom: "3px" }}>تاريخ الإصدار</span>
              <span style={{ fontSize: "14px", color: "#111827", fontWeight: "800" }}>
                {new Date(printPlan.createdAt).toLocaleDateString("ar-IQ", {
                  day: "numeric",
                  month: "long",
                  year: "numeric"
                })}
              </span>
            </div>
          </div>

          {/* Recommendations Box */}
          {showNotes && printPlan.notes && (
            <div style={{
              background: "#fdfdfd",
              borderRight: `4px solid ${themeColor}`,
              borderRadius: "0 10px 10px 0",
              padding: "12px 16px",
              marginBottom: "20px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.02)"
            }}>
              <span style={{ fontSize: "11px", color: "#4b5563", fontWeight: "800", display: "block", marginBottom: "4px" }}>
                توصيات وملاحظات كابتن الصالة:
              </span>
              <p style={{ margin: 0, fontSize: "13px", color: "#374151", lineHeight: "1.6", fontWeight: "500" }}>
                {printPlan.notes}
              </p>
            </div>
          )}

          {/* Training Days Render */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {printPlan.days?.map((day, idx) => (
              <div key={day.id || idx} style={{
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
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
                  borderBottom: `2.5px solid ${themeColor}`,
                  paddingBottom: "6px",
                  marginBottom: "12px"
                }}>
                  <h3 style={{
                    color: "#111827",
                    fontSize: "16px",
                    fontWeight: "900",
                    margin: 0,
                    display: "flex",
                    alignItems: "center",
                    gap: "8px"
                  }}>
                    <span style={{
                      background: themeColor,
                      width: "4px",
                      height: "16px",
                      borderRadius: "2px",
                      display: "inline-block"
                    }}></span>
                    {day.dayName}
                  </h3>
                  <span style={{
                    background: "#f3f4f6",
                    color: "#4b5563",
                    padding: "3px 8px",
                    borderRadius: "5px",
                    fontSize: "11px",
                    fontWeight: "700"
                  }}>
                    {day.exercises ? (Array.isArray(day.exercises) ? day.exercises.length : 0) : 0} تمارين
                  </span>
                </div>

                {/* Exercises Table */}
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "right" }}>
                  <thead>
                    <tr style={{ borderBottom: "1.5px solid #e5e7eb" }}>
                      <th style={{ padding: "8px 6px", fontSize: "11px", color: "#4b5563", fontWeight: "800", width: "35px" }}>#</th>
                      <th style={{ padding: "8px 6px", fontSize: "11px", color: "#4b5563", fontWeight: "800" }}>التمرين</th>
                      <th style={{ padding: "8px 6px", fontSize: "11px", color: "#4b5563", fontWeight: "800", width: "70px", textAlign: "center" }}>الجولات</th>
                      <th style={{ padding: "8px 6px", fontSize: "11px", color: "#4b5563", fontWeight: "800", width: "130px", textAlign: "center" }}>التكرار والوزن</th>
                      {showWeightsColumn && (
                        <th style={{ padding: "8px 6px", fontSize: "11px", color: "#4b5563", fontWeight: "800", width: "120px", textAlign: "center" }}>تسجيل الأداء الفعلي</th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {Array.isArray(day.exercises) && day.exercises.map((ex, exIdx) => (
                      <tr key={ex.id || exIdx} style={{
                        borderBottom: "1px solid #f3f4f6",
                        background: exIdx % 2 === 0 ? "transparent" : "#fafafa"
                      }}>
                        <td style={{ padding: "10px 6px", fontSize: "12px", color: "#9ca3af", fontWeight: "700" }}>
                          {String(exIdx + 1).padStart(2, '0')}
                        </td>
                        <td style={{ padding: "10px 6px", fontSize: "13px", color: "#111827", fontWeight: "700" }}>
                          {ex.name}
                        </td>
                        <td style={{ padding: "10px 6px", fontSize: "12.5px", color: "#111827", fontWeight: "800", textAlign: "center" }}>
                          <span style={{
                            background: `rgba(${getThemeColorRgb(themeColor)}, 0.08)`,
                            color: themeColor,
                            padding: "3px 8px",
                            borderRadius: "5px",
                            fontSize: "12px",
                            fontWeight: "800"
                          }}>
                            {ex.sets}
                          </span>
                        </td>
                        <td style={{ padding: "10px 6px", fontSize: "12px", color: "#111827", fontWeight: "700", textAlign: "center", direction: "ltr" }}>
                          {ex.reps}
                        </td>
                        {showWeightsColumn && (
                          <td style={{ padding: "10px 6px", fontSize: "12px", color: "#9ca3af", textAlign: "center" }}>
                            <span style={{
                              borderBottom: "1.5px dashed #ccc",
                              display: "inline-block",
                              height: "12px",
                              width: "80px"
                            }}></span>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>

          {/* Interactive QR code block */}
          {showQrCode && (
            <div style={{
              marginTop: "24px",
              background: "#f9fafb",
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              padding: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              pageBreakInside: "avoid",
              breakInside: "avoid-page"
            }}>
              <div style={{ flex: 1, paddingLeft: "16px" }}>
                <h4 style={{ margin: 0, fontSize: "13.5px", fontWeight: "800", color: "#111827" }}>
                  📱 كود الكورس التفاعلي على الموبايل
                </h4>
                <p style={{ margin: "4px 0 0 0", fontSize: "11.5px", color: "#4b5563", lineHeight: "1.6" }}>
                  امسح كود الـ QR بكاميرا الهاتف لفتح المنهج التفاعلي. ستتمكن من تسجيل تمارينك اليومية، تشغيل مؤقت الراحة الصوتي المدمج ومتابعة أدائك بسهولة تامة أثناء الحصة.
                </p>
              </div>
              <div style={{
                background: "white",
                border: "1.5px solid #e5e7eb",
                padding: "8px",
                borderRadius: "8px",
                height: "90px",
                width: "90px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <img src={qrCodeImageUrl} alt="Curriculum QR" style={{ height: "100%", width: "100%", objectFit: "contain" }} />
              </div>
            </div>
          )}

          {/* Premium Footer */}
          <div style={{
            borderTop: "1.5px solid #e5e7eb",
            padding: "16px 0 0 0",
            marginTop: "28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "11px",
            color: "#9ca3af",
            fontWeight: "600",
            pageBreakInside: "avoid",
            breakInside: "avoid-page"
          }}>
            <span>منهاج تدريب شخصي مخصص - {currentGymName}</span>
            <span style={{ fontSize: "12.5px", color: "#374151", fontWeight: "800" }}>البطولة تحتاج إلى التزام! 💪</span>
            <span>مدعوم بواسطة GymOS</span>
          </div>

        </div>
      )}
    </div>
  );
}
