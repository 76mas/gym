"use client";

import { useState, useMemo, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  getWorkoutPlans,
  createWorkoutPlan,
  updateWorkoutPlan,
  deleteWorkoutPlan,
  getGymAndMembers,
} from "./action";
import WorkoutForm from "./WorkoutForm";
import ConfirmModal from "@/components/ConfirmModal";
import { message } from "antd";
import WorkoutsLoading from "@/components/loadingpages/workouts";
import PrintModalVew from "./printModalVew";
// import NewPrintModalVew from "./newPrintModal";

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
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 4.5v15m7.5-7.5h-15"
    />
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

const PaletteIcon = () => (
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
      d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-1.247 2.25 2.25 0 0 1 2.25-2.25H16.5a2.25 2.25 0 0 0 2.25-2.25v-.878a2.25 2.25 0 1 0-1.5-2.122v.878a3.75 3.75 0 0 1-3.75 3.75H9.53Z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM13.5 6a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM18 10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"
    />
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

  // Customizer options
  const [themeColor, setThemeColor] = useState("#7c3aed"); // Violet default
  const [coverType, setCoverType] = useState("image"); // "image" | "gradient" | "logo"
  const [showQrCode, setShowQrCode] = useState(true);
  const [showWeightsColumn, setShowWeightsColumn] = useState(false);
  const [showCoachInfo, setShowCoachInfo] = useState(true);
  const [showNotes, setShowNotes] = useState(true);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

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

  if (loading) {
    return <WorkoutsLoading />;
  }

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
      <div className="flex flex-col gap-7">
        {/* ── Page Header ─────────────────────────────────────────────── */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1
              style={{ color: "var(--text-primary)" }}
              className="text-2xl font-black"
            >
              مناهج التدريب للّاعبين
            </h1>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="text-sm mt-0.5"
            >
              إجمالي {plans.length} كورسات تدريبية نشطة وموثقة في الصالة
              الرياضية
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
              onFocus={(e) =>
                (e.target.style.borderColor = "var(--border-bright)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "var(--border-color)")
              }
            />
          </div>
        </div>

          {/* ── Plans Grid List ────────────────────────────────────────── */}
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
                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "14px",
                    margin: 0,
                  }}
                >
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
                        <div
                          key={d.id || index}
                          className="flex justify-between items-center text-[12.5px]"
                        >
                          <span className="text-[var(--text-primary)] font-bold">
                            {d.dayName}
                          </span>
                          <span className="text-[var(--text-secondary)]">
                            {d.exercises
                              ? Array.isArray(d.exercises)
                                ? d.exercises.length
                                : 0
                              : 0}{" "}
                            تمارين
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
                  <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-4 mt-1">
                    <span className="text-[11.5px] text-[var(--text-muted)] font-semibold">
                      تاريخ الإنشاء:{" "}
                      {new Date(plan.createdAt).toLocaleDateString("ar-IQ")}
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
                          e.currentTarget.style.background =
                            "rgba(16,185,129,0.15)";
                          e.currentTarget.style.borderColor =
                            "rgba(16,185,129,0.3)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background =
                            "rgba(16,185,129,0.08)";
                          e.currentTarget.style.borderColor =
                            "rgba(16,185,129,0.15)";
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
                          e.currentTarget.style.background =
                            "rgba(124,58,237,0.2)";
                          e.currentTarget.style.borderColor =
                            "rgba(124,58,237,0.4)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background =
                            "rgba(124,58,237,0.1)";
                          e.currentTarget.style.borderColor =
                            "rgba(124,58,237,0.2)";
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
                          e.currentTarget.style.background =
                            "rgba(239,68,68,0.15)";
                          e.currentTarget.style.borderColor =
                            "rgba(239,68,68,0.3)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background =
                            "rgba(239,68,68,0.08)";
                          e.currentTarget.style.borderColor =
                            "rgba(239,68,68,0.15)";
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

      {/* ─── Print Customizer Modal (PDF Builder) ─── */}
      {customizerOpen && customizerPlan && mounted && createPortal(
        <PrintModalVew
          customizerPlan={customizerPlan}
          gym={gym}
          themeColor={themeColor}
          setThemeColor={setThemeColor}
          setCustomizerOpen={setCustomizerOpen}
          coverType={coverType}
          setCoverType={setCoverType}
          setCustomizerPlan={setCustomizerPlan}
          showQrCode={showQrCode}
          setShowQrCode={setShowQrCode}
          showWeightsColumn={showWeightsColumn}
          setShowWeightsColumn={setShowWeightsColumn}
          showCoachInfo={showCoachInfo}
          setShowCoachInfo={setShowCoachInfo}
          showNotes={showNotes}
          setShowNotes={setShowNotes}
          onClose={() => {
            setCustomizerOpen(false);
            setCustomizerPlan(null);
          }}
        />,
        document.body
      )}
    </div>
  );
}
