"use client";

import { useEffect, useState, useRef } from "react";
import { Form, Input, Select, message, Spin } from "antd";
import ConfirmModal from "@/components/ConfirmModal";
import ExerciseGifModal from "./ExerciseGifModal";
import { searchMembers } from "./action";
import { useUnsavedChanges } from "@/context/UnsavedChangesContext";
import { useTheme } from "@/components/ThemeProvider";

const BackIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      d="M18.5 12H5m8 6s6-4.419 6-6s-6-6-6-6"
    />
  </svg>
);

const HintIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    >
      <path d="M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 8.62341 19.3496 7.78195 19.0732 7M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5M9.5 19.5C9.5 18.7865 9.5 18.4297 9.46192 18.193C9.3391 17.4296 9.31762 17.3815 8.83082 16.7807C8.67987 16.5945 8.11945 16.0927 6.99876 15.0892C5.4651 13.7159 4.5 11.7206 4.5 9.5C4.5 5.35786 7.85786 2 12 2C13.3637 2 14.6423 2.36394 15.7442 3" />
      <path
        strokeLinejoin="round"
        d="M12.7857 8.5L10.6428 11.5H13.6428L11.5 14.5"
      />
    </g>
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

const PlusIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 4.5v15m7.5-7.5h-15"
    />
  </svg>
);

const SaveIcon = () => (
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
      d="M4.5 12.75l6 6 9-13.5"
    />
  </svg>
);

const arabicNumbers = [
  "الأول",
  "الثاني",
  "الثالث",
  "الرابع",
  "الخامس",
  "السادس",
  "السابع",
  "الثامن",
  "التاسع",
  "العاشر",
];

const FilmIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M7 3v18" />
    <path d="M3 7.5h4" />
    <path d="M3 12h18" />
    <path d="M3 16.5h4" />
    <path d="M17 3v18" />
    <path d="M17 7.5h4" />
    <path d="M17 16.5h4" />
  </svg>
);

const ExerciseGifPicker = ({
  exercise,
  dayId,
  onOpenModal,
  onRemoveGif,
  primaryColor,
  isDarkMode,
}) => {
  if (exercise.gifUrl) {
    return (
      <div
        className="relative flex items-center justify-between p-2 rounded-xl border transition-all mt-1"
        style={{
          background: isDarkMode
            ? "rgba(255, 255, 255, 0.03)"
            : "rgba(0, 0, 0, 0.02)",
          borderColor: `${primaryColor}40`,
          boxShadow: `0 2px 10px -2px ${primaryColor}15`,
        }}
      >
        <div className="flex items-center gap-2.5 overflow-hidden min-w-0">
          <div
            className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-[#0c0d0e] border flex items-center justify-center"
            style={{ borderColor: `${primaryColor}35` }}
          >
            <img
              src={exercise.gifUrl}
              alt="حركة التمرين"
              className="w-full h-full object-contain pointer-events-none"
              style={{ imageRendering: "-webkit-optimize-contrast" }}
            />
            <span
              className="absolute bottom-0 right-0 px-1 text-[8px] font-black rounded-tl"
              style={{
                backgroundColor: primaryColor,
                color: isDarkMode ? "#000" : "#fff",
              }}
            >
              GIF
            </span>
          </div>

          <div className="flex flex-col min-w-0 text-right">
            <div className="flex items-center gap-1.5">
              <span
                className="text-[11.5px] font-bold flex items-center gap-1"
                style={{ color: "var(--text-primary)" }}
              >
                تم ربط الحركة
              </span>
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: primaryColor }}
              />
            </div>
            <span className="text-[10px] text-[var(--text-secondary)] truncate">
              جاهز للعرض للاعب في التطبيق
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal(dayId, exercise)}
            className="px-2.5 py-1 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer select-none active:scale-95"
            style={{
              backgroundColor: `${primaryColor}18`,
              border: `1px solid ${primaryColor}35`,
              color: primaryColor,
            }}
          >
            تغيير
          </button>
          <button
            type="button"
            onClick={() => onRemoveGif(dayId, exercise.id)}
            className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/15 transition-colors cursor-pointer"
            title="إزالة الـ GIF"
          >
            <TrashIcon />
          </button>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpenModal(dayId, exercise)}
      className="group relative flex items-center justify-between w-full p-2 rounded-xl border border-dashed transition-all duration-200 cursor-pointer select-none mt-1 hover:brightness-110 active:scale-[0.99]"
      style={{
        background: isDarkMode
          ? "rgba(255, 255, 255, 0.02)"
          : "rgba(0, 0, 0, 0.02)",
        borderColor: `${primaryColor}45`,
      }}
    >
      <div className="flex items-center gap-2">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
          style={{
            backgroundColor: `${primaryColor}18`,
            color: primaryColor,
          }}
        >
          <FilmIcon />
        </div>
        <div className="flex flex-col text-right">
          <span
            className="text-[11.5px] font-bold"
            style={{ color: primaryColor }}
          >
            ربط حركة التمرين (GIF)
          </span>
          <span className="text-[9.5px] text-[var(--text-secondary)]">
            اختر حركة توضيحية من المكتبة للعميل
          </span>
        </div>
      </div>
      <span
        className="px-2 py-0.5 rounded-md text-[10.5px] font-bold border transition-all"
        style={{
          backgroundColor: `${primaryColor}15`,
          borderColor: `${primaryColor}35`,
          color: primaryColor,
        }}
      >
        + اختيار
      </span>
    </button>
  );
};

export default function WorkoutForm({
  onCancel,
  onSave,
  planToEdit,
  members,
  initialMemberId,
  selectedBranch,
}) {
  const { isDarkMode, colorTheme, themes } = useTheme();
  const currentTheme = themes?.[colorTheme] || themes?.indigo;
  const primaryColor = isDarkMode
    ? currentTheme?.primary?.dark || "#5f55fa"
    : currentTheme?.primary?.light || "#4f46e5";

  const [form] = Form.useForm();
  const isEdit = !!planToEdit;
  const [days, setDays] = useState([]);
  const [dayToDelete, setDayToDelete] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [gifModalOpen, setGifModalOpen] = useState(false);
  const [activeExerciseContext, setActiveExerciseContext] = useState(null);

  const [activeDayId, setActiveDayId] = useState(null);

  // Track active visible day on scroll accurately
  useEffect(() => {
    if (!days || days.length === 0) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      let currentActiveId = null;

      for (let i = 0; i < days.length; i++) {
        const day = days[i];
        const el = document.getElementById(`day-card-${day.id}`);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            currentActiveId = String(day.id);
            break;
          }
        }
      }

      if (!currentActiveId && days.length > 0) {
        const firstEl = document.getElementById(`day-card-${days[0].id}`);
        if (firstEl && scrollPosition < firstEl.offsetTop) {
          currentActiveId = String(days[0].id);
        } else {
          const lastEl = document.getElementById(
            `day-card-${days[days.length - 1].id}`
          );
          if (
            lastEl &&
            window.scrollY + window.innerHeight >=
              document.body.scrollHeight - 150
          ) {
            currentActiveId = String(days[days.length - 1].id);
          }
        }
      }

      if (currentActiveId) {
        setActiveDayId((prev) =>
          prev !== currentActiveId ? currentActiveId : prev
        );
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [days]);

  const scrollToDay = (dayId) => {
    const el = document.getElementById(`day-card-${dayId}`);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveDayId(String(dayId));
    }
  };

  const { isDirty, setIsDirty, confirmNavigation } = useUnsavedChanges();
  const isInitialized = useRef(false);

  const markDirty = () => {
    if (isInitialized.current) {
      setIsDirty(true);
    }
  };

  // -- Async Search State
  const [memberOptions, setMemberOptions] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const debounceTimer = useRef(null);

  const handleSearchMembers = async (value) => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = setTimeout(async () => {
      setSearchLoading(true);
      const res = await searchMembers(value, selectedBranch);
      if (res.success) {
        setMemberOptions(res.members);
      }
      setSearchLoading(false);
    }, 500); // 500ms debounce
  };

  useEffect(() => {
    isInitialized.current = false;
    setIsDirty(false);

    // Initial options load (to show current member or top members passed from parent)
    if (planToEdit?.member) {
      setMemberOptions([planToEdit.member]);
    } else {
      setMemberOptions(members || []);
    }

    if (planToEdit) {
      form.setFieldsValue({
        memberId: planToEdit.member?.id || planToEdit.memberId,
        title: planToEdit.title,
        notes: planToEdit.notes,
      });

      const restoredDays = (planToEdit.days || []).map((d) => ({
        id: d.id || crypto.randomUUID(),
        dayName: d.dayName,
        exercises: (d.exercises || []).map((e) => ({
          id: e.id || crypto.randomUUID(),
          name: e.name,
          sets: e.sets,
          reps: e.reps,
          videoUrl: e.videoUrl || "",
          gifUrl: e.gifUrl || "",
        })),
      }));
      setDays(restoredDays);
    } else {
      form.resetFields();
      if (initialMemberId) {
        form.setFieldsValue({ memberId: initialMemberId });
      }
      setDays([
        {
          id: crypto.randomUUID(),
          dayName: " صدر وباي",
          exercises: [
            {
              id: crypto.randomUUID(),
              name: "",
              sets: "",
              reps: "",
              videoUrl: "",
              gifUrl: "",
            },
          ],
        },
      ]);
    }

    const timer = setTimeout(() => {
      isInitialized.current = true;
      setIsDirty(false);
    }, 100);

    return () => {
      clearTimeout(timer);
      setIsDirty(false);
    };
  }, [planToEdit, form, setIsDirty]);

  const addDay = () => {
    markDirty();
    const newDayId = crypto.randomUUID();
    setDays([
      ...days,
      {
        id: newDayId,
        dayName: "",
        exercises: [
          {
            id: crypto.randomUUID(),
            name: "",
            sets: "",
            reps: "",
            videoUrl: "",
            gifUrl: "",
          },
        ],
      },
    ]);

    message.success("تمت إضافة يوم جديد بنجاح 🏋️‍♂️");

    setTimeout(() => {
      const el = document.getElementById(`day-card-${newDayId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("day-flash-highlight");
        setTimeout(() => {
          el.classList.remove("day-flash-highlight");
        }, 1500);
      }
    }, 100);
  };

  const removeDay = (dayId) => {
    markDirty();
    setDays(days.filter((d) => d.id !== dayId));
  };

  const handleRequestDeleteDay = (dayId) => {
    setDayToDelete(dayId);
    setIsConfirmOpen(true);
  };

  const handleConfirmDeleteDay = () => {
    if (dayToDelete) {
      removeDay(dayToDelete);
      setDayToDelete(null);
      setIsConfirmOpen(false);
      message.success("تم حذف اليوم بنجاح 🗑️");
    }
  };

  const updateDayName = (dayId, value) => {
    markDirty();
    setDays(days.map((d) => (d.id === dayId ? { ...d, dayName: value } : d)));
  };

  const addExercise = (dayId) => {
    markDirty();
    setDays(
      days.map((d) =>
        d.id === dayId
          ? {
              ...d,
              exercises: [
                ...d.exercises,
                {
                  id: crypto.randomUUID(),
                  name: "",
                  sets: "",
                  reps: "",
                  videoUrl: "",
                  gifUrl: "",
                },
              ],
            }
          : d
      )
    );
  };

  const removeExercise = (dayId, exerciseId) => {
    markDirty();
    setDays(
      days.map((d) =>
        d.id === dayId
          ? {
              ...d,
              exercises: d.exercises.filter((e) => e.id !== exerciseId),
            }
          : d
      )
    );
  };

  const updateExercise = (dayId, exerciseId, field, value) => {
    markDirty();
    setDays(
      days.map((d) =>
        d.id === dayId
          ? {
              ...d,
              exercises: d.exercises.map((e) =>
                e.id === exerciseId ? { ...e, [field]: value } : e
              ),
            }
          : d
      )
    );
  };

  const handleOpenGifModal = (dayId, exercise) => {
    setActiveExerciseContext({
      dayId,
      exerciseId: exercise.id,
      currentName: exercise.name,
    });
    setGifModalOpen(true);
  };

  const handleSelectGif = ({ gifUrl, name }) => {
    if (!activeExerciseContext) return;
    const { dayId, exerciseId } = activeExerciseContext;
    markDirty();
    setDays((prevDays) =>
      prevDays.map((d) =>
        d.id === dayId
          ? {
              ...d,
              exercises: d.exercises.map((e) =>
                e.id === exerciseId
                  ? {
                      ...e,
                      gifUrl: gifUrl || e.gifUrl,
                      name: !e.name?.trim() ? name : e.name,
                    }
                  : e
              ),
            }
          : d
      )
    );
    message.success("تم ربط حركة التمرين (GIF) بنجاح 🎬✨");
  };

  const handleRemoveGif = (dayId, exerciseId) => {
    markDirty();
    updateExercise(dayId, exerciseId, "gifUrl", "");
    message.info("تمت إزالة حركة الـ GIF من التمرين");
  };

  const handleCancelClick = () => {
    confirmNavigation(() => {
      setIsDirty(false);
      onCancel();
    });
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const selectedMember =
        (memberOptions || []).find((m) => m.id === values.memberId) ||
        (members || []).find((m) => m.id === values.memberId);

      setIsDirty(false);
      onSave({
        ...planToEdit,
        memberId: values.memberId,
        branchId:
          selectedMember?.branchId ||
          (selectedBranch &&
          selectedBranch !== "ALL" &&
          selectedBranch !== "0" &&
          selectedBranch !== 0
            ? selectedBranch
            : undefined),
        member: selectedMember || {
          id: values.memberId,
          name: "لاعب غير معروف",
        },
        title: values.title.trim(),
        notes: values.notes?.trim() || "",
        days: days
          .map((d) => ({
            id: d.id,
            dayName: d.dayName.trim(),
            exercises: d.exercises
              .map((e) => ({
                id: e.id,
                name: e.name.trim(),
                sets: e.sets,
                reps: e.reps,
                videoUrl: e.videoUrl?.trim() || "",
                gifUrl: e.gifUrl?.trim() || "",
              }))
              .filter((e) => e.name),
          }))
          .filter((d) => d.dayName),
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-12">
      {/* ── Top Control Bar ────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-4 flex-wrap pb-4 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-3">
          <button
            onClick={handleCancelClick}
            style={{
              background: "var(--bg-glass)",
              border: "1px solid var(--border-color)",
              color: "var(--text-primary)",
              padding: "10px",
              borderRadius: "12px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            title="رجوع"
            className="hover:border-[var(--accent-violet)]! hover:text-[var(--accent-violet)]!"
          >
            <BackIcon />
          </button>
          <div>
            <div className="flex items-center gap-2.5">
              <h1
                style={{ color: "var(--text-primary)" }}
                className="text-xl text-[var(--accent-text-solid)] font-black m-0"
              >
                {isEdit ? "تعديل منهاج التدريب" : "إنشاء منهاج تدريب جديد"}
              </h1>
              {isDirty && (
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11.5px] font-bold bg-amber-500 text-black border border-amber-500/20  select-none">
                  <span className="w-2 h-2 rounded-full bg-black animate-ping" />
                  تغييرات غير محفوظة
                </span>
              )}
            </div>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="text-xs m-0 mt-0.5"
            >
              قم بملء تفاصيل الأيام والتمارين المخصصة للاعب
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleCancelClick}
            style={{
              background: "transparent",
              border: "1px solid var(--border-color)",
              color: "var(--text-secondary)",
              padding: "10px 20px",
              borderRadius: "14px",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            إلغاء
          </button>

          <button
            onClick={handleSubmit}
            style={{
              background: "var(--accent-violet)",

              border: "none",
              // boxShadow: "0 4px 20px rgba(124,58,237,0.3)",
              padding: "10px 22px",
              borderRadius: "14px",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
            className="text-[var(--accent-text-solid)] font-bold text-[15px]"
          >
            <SaveIcon />
            حفظ الكورس
          </button>
        </div>
      </div>

      {/* ── Main Upsert Layout ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Side: General Info Card */}
        <div
          style={{
            background: "var(--bg-glass)",
            border: "1px solid var(--border-color)",
            borderRadius: "22px",
            padding: "24px",
          }}
          className="lg:col-span-1 md:sticky top-40 flex flex-col gap-4"
        >
          <h3 className="text-[15px] font-black text-[var(--text-primary)] mb-2 pb-2 border-b border-[var(--border-color)]">
            بيانات المنهاج الأساسية
          </h3>

          <Form
            form={form}
            onValuesChange={markDirty}
            layout="vertical"
            requiredMark={false}
            className="gym-dark-form"
          >
            <Form.Item
              label="اللاعب المستهدف"
              name="memberId"
              rules={[{ required: true, message: "يرجى اختيار اللاعب" }]}
            >
              <Select
                placeholder="ابحث عن لاعب..."
                showSearch
                filterOption={false}
                onSearch={handleSearchMembers}
                notFoundContent={
                  searchLoading ? <Spin size="small" /> : "لا توجد نتائج"
                }
                style={{ width: "100%" }}
                options={memberOptions.map((m) => ({
                  label: `${m.name} (${m.phone || "بدون رقم"})`,
                  value: m.id,
                }))}
              />
            </Form.Item>

            <Form.Item
              label="عنوان المنهاج"
              name="title"
              rules={[{ required: true, message: "يرجى إدخال عنوان المنهاج" }]}
            >
              <Input
                placeholder="مثال: كورس تضخيم عضلات الصدر وباي"
                className="hover:border-[var(--accent-violet)]/70! focus:border-[var(--accent-violet)]/70!"
              />
            </Form.Item>

            <Form.Item label="ملاحظات وتوصيات الكابتن" name="notes">
              <Input.TextArea
                className="hover:border-[var(--accent-violet)]/70! focus:border-[var(--accent-violet)]/70!"
                placeholder="أضف أي توصيات أو ملاحظات عامة حول الكارديو، التغذية أو النوم..."
                rows={5}
              />
            </Form.Item>
          </Form>
        </div>

        {/* Right Side: Training Days & Exercises Block */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div
            style={{
              background: "var(--bg-glass)",
              border: "1px solid var(--border-color)",
              borderRadius: "22px",
              padding: "24px",
            }}
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-color)]">
              <div>
                <h3 className="text-[15px] font-black text-[var(--text-primary)] m-0">
                  تفاصيل أيام التمارين
                </h3>
                <p className="text-[11.5px] text-[var(--text-secondary)] m-0 mt-0.5">
                  قم بإضافة أيام الأسبوع والتمارين المخصصة لكل يوم
                </p>
              </div>
              {days.length >= 7 && (
                <span
                  style={{
                    background: "rgba(156,163,175,0.08)",
                    border: "1px solid rgba(156,163,175,0.15)",
                    color: "var(--text-muted)",
                    padding: "6px 12px",
                    borderRadius: "10px",
                    fontSize: "11.5px",
                    fontWeight: "800",
                  }}
                >
                  الحد الأقصى (7 أيام)
                </span>
              )}
            </div>

            {/* Days list */}
            <div className="flex flex-col gap-6">
              {days.map((day, dayIndex) => {
                const dayNumberLabel = arabicNumbers[dayIndex]
                  ? `اليوم ${arabicNumbers[dayIndex]}`
                  : `اليوم ${dayIndex + 1}`;
                return (
                  <div
                    key={day.id}
                    id={`day-card-${day.id}`}
                    style={{
                      background: "var(--bg-glass)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "20px",
                      overflow: "hidden",
                      transition: "all 0.3s ease",
                      borderColor: "var(--border-bright)",
                    }}
                  >
                    {/* Day Header Section */}
                    <div
                      style={{
                        background: "var(--bg-elevated)",
                        borderBottom: "1px solid var(--border-color)",
                        padding: "12px 20px",
                      }}
                      className="flex items-center justify-between gap-4 flex-wrap"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          style={{
                            background: "var(--accent-violet)",
                            color: "var(--accent-text-solid)",
                          }}
                          className="w-7 h-7  rounded-lg text-xs font-black flex items-center justify-center font-mono"
                        >
                          {String(dayIndex + 1).padStart(2, "0")}
                        </span>
                        <span
                          style={{ color: "var(--text-primary)" }}
                          className="text-[13px] font-black"
                        >
                          {dayNumberLabel}
                        </span>
                      </div>

                      {days.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRequestDeleteDay(day.id)}
                          style={{
                            background: "rgba(239,68,68,0.08)",
                            border: "1px solid rgba(239,68,68,0.15)",
                            color: "#f87171",
                            padding: "6px 12px",
                            borderRadius: "10px",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                            fontSize: "11px",
                            fontWeight: "700",
                          }}
                        >
                          <TrashIcon />
                          حذف اليوم
                        </button>
                      )}
                    </div>

                    {/* Day Form Body */}
                    <div className="p-5 flex flex-col gap-5">
                      <div>
                        <label className="text-[11.5px] font-bold text-[var(--text-secondary)] block mb-1.5">
                          اسم اليوم وتفصيل العضلات المستهدفة
                        </label>
                        <Input
                          placeholder="مثال: بنش وباي"
                          value={day.dayName}
                          onChange={(e) =>
                            updateDayName(day.id, e.target.value)
                          }
                          style={{ fontWeight: "700", fontSize: "14px" }}
                        />
                      </div>

                      {/* Exercises List / Cards Layout */}
                      <div className="flex flex-col gap-3.5 mt-2">
                        {day.exercises.map((exercise, index) => {
                          const prevSets =
                            index > 0 ? day.exercises[index - 1]?.sets : null;
                          const suggestedSets =
                            prevSets && prevSets.trim() !== "" ? prevSets : "4";

                          const prevReps =
                            index > 0 ? day.exercises[index - 1]?.reps : null;
                          const suggestedReps =
                            prevReps && prevReps.trim() !== ""
                              ? prevReps
                              : "10";

                          return (
                            <div
                              key={exercise.id}
                              className="w-full rounded-2xl p-4 border transition-all flex flex-col gap-3.5 relative group"
                              style={{
                                background: isDarkMode
                                  ? "rgba(255, 255, 255, 0.02)"
                                  : "rgba(0, 0, 0, 0.015)",
                                borderColor: "var(--border-color)",
                              }}
                            >
                              {/* Exercise Card Header */}
                              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)]/60">
                                <div className="flex items-center gap-2">
                                  <span
                                    className="w-6 h-6 rounded-lg text-[11px] font-black flex items-center justify-center shrink-0"
                                    style={{
                                      backgroundColor: `${primaryColor}18`,
                                      color: primaryColor,
                                      border: `1px solid ${primaryColor}35`,
                                    }}
                                  >
                                    {index + 1}
                                  </span>
                                  <span className="text-[13px] font-extrabold text-[var(--text-primary)]">
                                    تمرين {index + 1}
                                  </span>
                                </div>

                                {day.exercises.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeExercise(day.id, exercise.id)
                                    }
                                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold text-red-500 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition-all cursor-pointer"
                                    title="حذف التمرين"
                                  >
                                    <TrashIcon />
                                    <span className="hidden sm:inline">
                                      حذف
                                    </span>
                                  </button>
                                )}
                              </div>

                              {/* Main Inputs Grid: Exercise Name, Sets, Reps */}
                              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                                {/* Exercise Name */}
                                <div className="md:col-span-6 flex flex-col gap-1.5">
                                  <label className="text-[11.5px] font-bold text-[var(--text-secondary)]">
                                    اسم التمرين{" "}
                                    <span className="text-red-500">*</span>
                                  </label>
                                  <Input
                                    placeholder="مثال: بنش بريس مستوي بالبار"
                                    className="hover:border-[var(--accent-violet)]/70! focus:border-[var(--accent-violet)]/70!"
                                    value={exercise.name}
                                    onChange={(e) =>
                                      updateExercise(
                                        day.id,
                                        exercise.id,
                                        "name",
                                        e.target.value
                                      )
                                    }
                                  />
                                </div>

                                {/* Sets */}
                                <div className="md:col-span-2 flex flex-col gap-1.5 relative group/field">
                                  <label className="text-[11.5px] font-bold text-[var(--text-secondary)]">
                                    الجولات (Sets)
                                  </label>
                                  <div className="relative w-full">
                                    <Input
                                      placeholder={`مثال: ${suggestedSets}`}
                                      className="hover:border-[var(--accent-violet)]/70! focus:border-[var(--accent-violet)]/70!"
                                      value={exercise.sets}
                                      onChange={(e) =>
                                        updateExercise(
                                          day.id,
                                          exercise.id,
                                          "sets",
                                          e.target.value
                                        )
                                      }
                                    />
                                    {!exercise.sets && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          updateExercise(
                                            day.id,
                                            exercise.id,
                                            "sets",
                                            suggestedSets
                                          )
                                        }
                                        className="absolute -top-9 left-1/2 -translate-x-1/2 z-30 opacity-0 group-hover/field:opacity-100 group-focus-within/field:opacity-100 transition-all duration-200 ease-out pointer-events-none group-hover/field:pointer-events-auto group-focus-within/field:pointer-events-auto scale-90 group-hover/field:scale-100 group-focus-within/field:scale-100 flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold text-neutral-100 bg-neutral-800 dark:bg-zinc-800 shadow-xl border border-neutral-700 dark:border-zinc-700 whitespace-nowrap cursor-pointer hover:bg-neutral-700 dark:hover:bg-zinc-700 active:scale-95 group/btn"
                                        title="اضغط للتعبئة التلقائية"
                                      >
                                        <span className="text-[10px] text-amber-400">
                                          <HintIcon />
                                        </span>
                                        <span>تعبئة {suggestedSets}</span>
                                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-neutral-800 dark:bg-zinc-800 group-hover/btn:bg-neutral-700 dark:group-hover/btn:bg-zinc-700 transition-colors duration-200 rotate-45 border-r border-b border-neutral-700 dark:border-zinc-700 -z-10" />
                                      </button>
                                    )}
                                  </div>
                                </div>

                                {/* Reps / Weight */}
                                <div className="md:col-span-4 flex flex-col gap-1.5 relative group/field">
                                  <label className="text-[11.5px] font-bold text-[var(--text-secondary)]">
                                    التكرار والوزن (Reps / Weight)
                                  </label>
                                  <div className="relative w-full">
                                    <Input
                                      placeholder={`مثال: ${suggestedReps}`}
                                      className="hover:border-[var(--accent-violet)]/70! focus:border-[var(--accent-violet)]/70!"
                                      value={exercise.reps}
                                      onChange={(e) =>
                                        updateExercise(
                                          day.id,
                                          exercise.id,
                                          "reps",
                                          e.target.value
                                        )
                                      }
                                    />
                                    {!exercise.reps && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          updateExercise(
                                            day.id,
                                            exercise.id,
                                            "reps",
                                            suggestedReps
                                          )
                                        }
                                        className="absolute -top-9 left-1/2 -translate-x-1/2 z-30 opacity-0 group-hover/field:opacity-100 group-focus-within/field:opacity-100 transition-all duration-200 ease-out pointer-events-none group-hover/field:pointer-events-auto group-focus-within/field:pointer-events-auto scale-90 group-hover/field:scale-100 group-focus-within/field:scale-100 flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold text-neutral-100 bg-neutral-800 dark:bg-zinc-800 shadow-xl border border-neutral-700 dark:border-zinc-700 whitespace-nowrap cursor-pointer hover:bg-neutral-700 dark:hover:bg-zinc-700 active:scale-95 max-w-[220px] group/btn"
                                        title="اضغط للتعبئة التلقائية"
                                      >
                                        <span className="text-[10px] text-amber-400">
                                          <HintIcon />
                                        </span>
                                        <span className="truncate">
                                          تعبئة {suggestedReps}
                                        </span>
                                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-neutral-800 dark:bg-zinc-800 group-hover/btn:bg-neutral-700 dark:group-hover/btn:bg-zinc-700 transition-colors duration-200 rotate-45 border-r border-b border-neutral-700 dark:border-zinc-700 -z-10" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Secondary Row: Video URL & GIF Picker */}
                              <div className="pt-2.5 border-t border-[var(--border-color)]/40 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                                <div className="md:col-span-7 flex flex-col gap-1">
                                  <Input
                                    placeholder=" رابط فيديو توضيحي (YouTube / Drive...) - اختياري"
                                    value={exercise.videoUrl || ""}
                                    onChange={(e) =>
                                      updateExercise(
                                        day.id,
                                        exercise.id,
                                        "videoUrl",
                                        e.target.value
                                      )
                                    }
                                    className="hover:border-[var(--accent-violet)]/70! focus:border-[var(--accent-violet)]/70!"
                                  />
                                </div>
                                <div className="md:col-span-5 flex flex-col gap-1">
                                  <ExerciseGifPicker
                                    exercise={exercise}
                                    dayId={day.id}
                                    onOpenModal={handleOpenGifModal}
                                    onRemoveGif={handleRemoveGif}
                                    primaryColor={primaryColor}
                                    isDarkMode={isDarkMode}
                                  />
                                </div>
                              </div>
                            </div>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() => addExercise(day.id)}
                          style={{
                            background: "transparent",
                            border: "1px dashed var(--border-color)",
                            color: "var(--text-secondary)",
                            padding: "10px",
                            borderRadius: "12px",
                            fontSize: "12px",
                            fontWeight: "700",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "6px",
                            marginTop: "6px",
                          }}
                        >
                          <PlusIcon />
                          إضافة تمرين إلى اليوم
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      {/* Floating Day Quick Navigator (Desktop & Mobile) */}
      {days.length > 1 && (
        <>
          {/* Desktop Floating Dock (Left Edge) */}
          <div className="fixed left-2 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-2 p-2.5 rounded-3xl bg-[var(--bg-card)]/85 backdrop-blur-2xl border border-[var(--border-color)] shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-300">
            <div
              className="text-[10px] font-black uppercase tracking-wider text-[var(--text-secondary)] px-1 py-0.5 flex flex-col items-center gap-1 cursor-default select-none"
              title="التنقل السريع بين الأيام"
            >
              <span className="text-[14px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1.5em"
                  height="1.5em"
                  viewBox="0 0 24 24"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="M18.436 20.937H5.562a2.5 2.5 0 0 1-2.5-2.5V5.563a2.5 2.5 0 0 1 2.5-2.5h12.874a2.5 2.5 0 0 1 2.5 2.5v12.874a2.5 2.5 0 0 1-2.5 2.5M5.562 4.063a1.5 1.5 0 0 0-1.5 1.5v12.874a1.5 1.5 0 0 0 1.5 1.5h12.874a1.5 1.5 0 0 0 1.5-1.5V5.563a1.5 1.5 0 0 0-1.5-1.5Z"
                  />
                  <path
                    fill="currentColor"
                    d="M6.544 8.283a.52.52 0 0 1-.353-.147a.5.5 0 0 1 0-.707a.5.5 0 0 1 .353-.146H7.55a.52.52 0 0 1 .353.146a.5.5 0 0 1 .147.354a.5.5 0 0 1-.5.5Zm0 4.217a.52.52 0 0 1-.353-.146a.5.5 0 0 1 0-.708a.52.52 0 0 1 .353-.146H7.55a.52.52 0 0 1 .353.146a.5.5 0 0 1 0 .708a.52.52 0 0 1-.353.146Zm0 4.22a.52.52 0 0 1-.353-.147a.5.5 0 0 1 0-.707a.52.52 0 0 1 .353-.146H7.55a.52.52 0 0 1 .353.146a.5.5 0 0 1 .147.354a.5.5 0 0 1-.5.5Zm4.01-8.439a.5.5 0 0 1 0-1h6.9a.5.5 0 0 1 0 1Zm0 4.219a.5.5 0 0 1 0-1h6.9a.5.5 0 0 1 0 1Zm0 4.218a.5.5 0 0 1 0-1h6.9a.5.5 0 0 1 0 1Z"
                  />
                </svg>
              </span>
              <span className="text-[9px] font-extrabold opacity-70">
                الأيام
              </span>
            </div>

            <div className="w-5 h-[1px] bg-[var(--border-color)]/60 my-0.5" />

            <div className="flex flex-col gap-2">
              {days.map((day, idx) => {
                const isActive = String(activeDayId) === String(day.id);
                const dayLabel = arabicNumbers[idx]
                  ? `اليوم ${arabicNumbers[idx]}`
                  : `اليوم ${idx + 1}`;

                return (
                  <div key={day.id} className="relative group/nav">
                    <button
                      type="button"
                      onClick={() => scrollToDay(day.id)}
                      className={`w-8 h-8 rounded-xl text-[12px] font-black flex items-center justify-center transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-[var(--accent-violet)] text-white scale-110 border border-white/40"
                          : "bg-white/5 hover:bg-[var(--accent-violet)]/20 text-[var(--text-secondary)] hover:text-[var(--accent-violet)] border border-transparent hover:border-[var(--accent-violet)]/30"
                      }`}
                    >
                      {idx + 1}
                    </button>

                    {/* RTL Hover Tooltip Card */}
                    <div className="absolute left-12 top-1/2 -translate-y-1/2 opacity-0 group-hover/nav:opacity-100 pointer-events-none transition-all duration-200 ease-out translate-x-2 group-hover/nav:translate-x-0 flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-neutral-900/95 dark:bg-zinc-900/95 text-white shadow-2xl border border-white/15 whitespace-nowrap z-50">
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-violet)] animate-pulse shrink-0" />
                      <div className="flex flex-col text-right">
                        <div className="flex items-center gap-2">
                          <span className="text-[12px] font-black">
                            {dayLabel}
                          </span>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-white/10 text-gray-300">
                            {day.exercises?.length || 0} تمارين
                          </span>
                        </div>
                        <span className="text-[10.5px] text-gray-400 max-w-[150px] truncate">
                          {day.dayName || "لم يحدد العنوان بعد"}
                        </span>
                      </div>
                      <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-neutral-900/95 dark:bg-zinc-900/95 rotate-45 border-l border-b border-white/15" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Floating Pill Dock (Bottom Screen) */}
          <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 flex md:hidden items-center gap-1.5 px-3.5 py-2 rounded-full bg-neutral-900/90 dark:bg-zinc-900/90 backdrop-blur-xl border border-white/15 shadow-2xl max-w-[90vw] overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-bold text-gray-400 pl-1 shrink-0">
              الأيام:
            </span>
            {days.map((day, idx) => {
              const isActive = String(activeDayId) === String(day.id);
              return (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => scrollToDay(day.id)}
                  className={`px-3 py-1 rounded-full text-[11.5px] font-black transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? "bg-[var(--accent-violet)] text-white shadow-md scale-105"
                      : "bg-white/10 text-gray-300 hover:bg-white/20"
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Floating Add Day Button */}
      {days.length < 7 && (
        <button
          type="button"
          onClick={addDay}
          style={{
            position: "fixed",
            // bottom: "32px",
            ritht: "32px",
            zIndex: 40,
            backgroundColor: "var(--accent-violet)",
            // background:
            //   "linear-gradient(135deg, var(--accent-violet) 0%, #8b5cf6 100%)",
            // color: "white",
            border: "none",
            // boxShadow: "0 10px 30px rgba(124, 58, 237, 0.4)",
            padding: "14px 24px",
            borderRadius: "9999px",
            fontSize: "13.5px",
            fontWeight: "800",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
          className="hover:scale-105 text-[var(--accent-text-solid)] lg:bottom-[57px] bottom-[92px] active:scale-95 "
        >
          <PlusIcon />
          <span>إضافة يوم جديد</span>
        </button>
      )}

      {/* Confirm Delete Day Modal */}
      <ConfirmModal
        open={isConfirmOpen}
        onClose={() => {
          setIsConfirmOpen(false);
          setDayToDelete(null);
        }}
        onConfirm={handleConfirmDeleteDay}
        title="تأكيد حذف اليوم"
        description="هل أنت متأكد من رغبتك في حذف هذا اليوم بكافة تمارينه؟ لا يمكن التراجع عن هذا الإجراء."
        confirmText="نعم، احذف اليوم"
        cancelText="تراجع"
      />

      {/* ExerciseDB GIF Search & Select Modal */}
      <ExerciseGifModal
        open={gifModalOpen}
        onClose={() => {
          setGifModalOpen(false);
          setActiveExerciseContext(null);
        }}
        onSelect={handleSelectGif}
        initialSearch=""
      />
    </div>
  );
}
