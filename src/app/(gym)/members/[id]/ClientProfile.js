"use client";

import React, { useState, useEffect, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { message, Spin } from "antd";
import MemberModal from "../modal";
import RenewModal from "../renewModal";
import ConfirmModal from "@/components/ConfirmModal";
import {
  updateMember,
  deleteMember,
  renewMember,
  freezeMember,
  unfreezeMember,
} from "../action";
import { getBranches } from "@/app/(gym)/branches/action";

function MemberAvatar({ name, gender = "MALE" }) {
  return (
    <div className="w-20 h-20 relative">
      <img
        src={
          gender === "MALE"
            ? "https://i.pinimg.com/1200x/83/2b/f6/832bf63be4175af72475ebc9313cec97.jpg"
            : "https://i.pinimg.com/1200x/92/1f/54/921f54d783991d1b3eb0af2508d5dac0.jpg"
        }
        alt={name}
        className="w-20 h-20 rounded-full object-cover"
      />
    </div>
  );
}

const PlusIcon = () => (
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
      strokeWidth="1.5"
      d="M12 4v16m8-8H4"
    />
  </svg>
);

// Icons
const BackIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-4 h-4"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const UserIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-8 h-8 text-[var(--avatar-text)]"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
    />
  </svg>
);

const PhoneIcon = () => (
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
      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a12.017 12.017 0 0 1-5.99-5.99c-.156-.441.01-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
    />
  </svg>
);

const CalendarIcon = () => (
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
      d="M6.75 3v2.25M17.25 3v2.253M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 9v7.5"
    />
  </svg>
);

const BranchIcon = () => (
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
      d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
    />
  </svg>
);

const ClockIcon = () => (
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
      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
    />
  </svg>
);

const EditIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125"
    />
  </svg>
);

const RenewIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
    />
  </svg>
);

const FreezeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
    <path d="M0 0h48v48H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m29.535 33.562l-5.534-1.833l-5.535 1.833l-1.176-5.697L12.931 24l4.359-3.865l1.176-5.697L24 16.272l5.535-1.833l1.175 5.697l4.36 3.865l-4.359 3.864ZM24 31.73V2.5m-6.339 4.651l6.34 3.028m6.339-3.028L24 10.179m0 21.551V45.5m6.34-4.65L24 37.822m-6.339 3.028l6.34-3.028m-6.711-9.957L42.668 13.25M35.46 10.1l.54 6.99m5.8 3.962l-5.799-3.962M17.29 27.865L5.333 34.75m7.207 3.152l-.54-6.99M6.202 26.95L12 30.911m18.71-3.046l11.958 6.886M41.8 26.95l-5.798 3.962m-.542 6.99l.54-6.99m-5.29-3.047L5.334 13.25m.868 7.802L12 17.09m.54-6.99L12 17.09"
    />
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
    />
  </svg>
);

const PlanIcon = () => (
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
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
);

// Helpers
const TODAY = new Date();
function daysLeft(endDate) {
  const diff = new Date(endDate) - TODAY;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function formatDate(date) {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("ar-IQ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const MaleIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="10" cy="14" r="5" />
    <line x1="19" y1="5" x2="13.5" y2="10.5" />
    <polyline points="14 5 19 5 19 10" />
  </svg>
);

const FemaleIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="9" r="5" />
    <line x1="12" y1="14" x2="12" y2="21" />
    <line x1="9" y1="18" x2="15" y2="18" />
  </svg>
);

const DoneCheckIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const CloseCrossIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const TimeClockIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const PauseBadgeIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
);

/** Days-left badge with color coding */
function DaysLeftBadge({ days }) {
  let color = "#070900";
  let bg = "#00e5ff";
  let text = "";
  let icon = <TimeClockIcon />;

  if (days < 0) {
    color = "#ffffff";
    bg = "#ff0055";
    icon = <CloseCrossIcon />;
    text = `منذ ${Math.abs(days) >= 100 ? "99+" : Math.abs(days)} يوم`;
  } else if (days <= 7) {
    color = "#070900";
    bg = "#ffcc00";
    icon = <TimeClockIcon />;
    text = `${days} أيام`;
  } else {
    color = "#070900";
    bg = "#00e5ff";
    icon = <TimeClockIcon />;
    text = `${days} يوم`;
  }

  return (
    <span
      style={{
        color,
        backgroundColor: bg,
        padding: "4px 10px",
        borderRadius: "8px",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "12px",
        fontWeight: "700",
        boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
        whiteSpace: "nowrap",
      }}
    >
      <span className="flex items-center justify-center text-xs shrink-0 font-bold">
        {icon}
      </span>
      <span>{text}</span>
    </span>
  );
}

/** Status pill with badge style and icon */
function StatusPill({ status }) {
  let label = "—";
  let bg = "var(--text-muted)";
  let textCol = "#fff";
  let icon = null;

  switch (status) {
    case "ACTIVE":
      label = "نشط";
      bg = "#00e676";
      textCol = "#070900";
      icon = <DoneCheckIcon />;
      break;
    case "SUSPENDED":
      label = "مجمد";
      bg = "#00e5ff";
      textCol = "#070900";
      icon = <PauseBadgeIcon />;
      break;
    case "EXPIRED":
      label = "منتهي";
      bg = "#ff0055";
      textCol = "#ffffff";
      icon = <CloseCrossIcon />;
      break;
    default:
      label = status || "—";
  }

  return (
    <span
      style={{
        color: textCol,
        fontWeight: "700",
        backgroundColor: bg,
        padding: "4px 10px",
        borderRadius: "8px",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        width: "fit-content",
        height: "fit-content",
        fontSize: "12px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
        whiteSpace: "nowrap",
      }}
    >
      {icon && (
        <span className="flex items-center justify-center text-xs shrink-0">
          {icon}
        </span>
      )}
      <span>{label}</span>
    </span>
  );
}

export default function ClientProfile({
  initialMember,
  packages,
  branches: initialBranches = [],
  currentUser: initialCurrentUser = null,
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [member, setMember] = useState(initialMember);
  const [branches, setBranches] = useState(initialBranches);
  const [currentUser, setCurrentUser] = useState(initialCurrentUser);
  const [activeTab, setActiveTab] = useState("finance"); // "finance" | "workouts" | "freeze"
  const [loading, setLoading] = useState(false);

  // Modals States
  const [editOpen, setEditOpen] = useState(false);
  const [renewOpen, setRenewOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [freezeConfirmOpen, setFreezeConfirmOpen] = useState(false);

  useEffect(() => {
    setMember(initialMember);
  }, [initialMember]);

  useEffect(() => {
    if (initialBranches && initialBranches.length > 0) {
      setBranches(initialBranches);
    } else {
      getBranches()
        .then((res) => {
          if (res?.success && res.branches) {
            setBranches(res.branches);
          }
        })
        .catch(console.error);
    }
  }, [initialBranches]);

  useEffect(() => {
    if (initialCurrentUser) {
      setCurrentUser(initialCurrentUser);
    }
  }, [initialCurrentUser]);

  const days = daysLeft(member.endDate);
  const currentStatus =
    days < 0 && member.status === "ACTIVE" ? "EXPIRED" : member.status;

  // Actions handlers
  const handleEditSave = async (updatedData) => {
    setLoading(true);
    try {
      const res = await updateMember(member.id, updatedData);
      if (res.success) {
        setMember(res.member);
        message.success("تم تحديث بيانات اللاعب بنجاح");
        startTransition(() => {
          router.refresh();
        });
      } else {
        message.error(res.error || "فشل تحديث البيانات");
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  const handleRenewConfirm = async (memberId, renewData) => {
    setLoading(true);
    try {
      const res = await renewMember(
        memberId,
        renewData.package.id,
        renewData.pricePaid,
        renewData.renewMode
      );
      if (res.success) {
        setMember(res.member);
        message.success("تم تجديد اشتراك اللاعب بنجاح");
        startTransition(() => {
          router.refresh();
        });
      } else {
        message.error(res.error || "فشل تجديد الاشتراك");
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    setLoading(true);
    try {
      const res = await deleteMember(member.id);
      if (res.success) {
        message.success("تم حذف اللاعب بنجاح");
        router.push("/members");
      } else {
        message.error(res.error || "فشل حذف اللاعب");
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  const handleFreezeToggle = async () => {
    setLoading(true);
    try {
      if (member.status === "SUSPENDED") {
        const res = await unfreezeMember(member.id);
        if (res.success) {
          setMember(res.member);
          message.success("تم إلغاء التجميد وتمديد فترة الاشتراك بنجاح");
          startTransition(() => {
            router.refresh();
          });
        } else {
          message.error(res.error || "فشل إلغاء التجميد");
        }
      } else {
        const res = await freezeMember(member.id);
        if (res.success) {
          setMember(res.member);
          message.success("تم تجميد اشتراك اللاعب بنجاح");
          startTransition(() => {
            router.refresh();
          });
        } else {
          message.error(res.error || "فشل تجميد الاشتراك");
        }
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  const totalPayments =
    member.subscriptions?.reduce((sum, sub) => sum + sub.pricePaid, 0) || 0;

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Back Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/members"
          className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all font-bold text-sm"
        >
          <BackIcon />
          <span>الرجوع لقائمة اللاعبين</span>
        </Link>
      </div>

      {/* Main Profile Info Card */}
      <div
        style={{
          background: "var(--bg-glass)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid var(--border-color)",
          borderRadius: "24px",
          boxShadow: "var(--shadow-main)",
        }}
        className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 min-w-0 flex-1">
          {/* Avatar */}
          {/* <div
            style={{
              background: "var(--avatar-bg)",
              border: "1px solid var(--avatar-border)",
              borderRadius: "20px",
              width: "72px",
              height: "72px",
            }}
            className="flex items-center justify-center flex-shrink-0"
          >
            <UserIcon />
          </div> */}
          <MemberAvatar name={member.name} gender={member.gender} />

          {/* Name & Phone */}
          <div className="flex-1 min-w-0 text-center sm:text-right">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mb-1.5">
              <h2 className="text-xl md:text-2xl font-black text-[var(--text-primary)] margin-0">
                {member.name}
              </h2>
              {/* Status Badge */}
              <StatusPill status={currentStatus} />
              {/* Gender Badge */}
              <span
                style={{
                  color: member.gender === "MALE" ? "#070900" : "#fff",
                  fontWeight: "700",
                  backgroundColor:
                    member.gender === "MALE"
                      ? "#00ffff"
                      : member.gender === "FEMALE"
                        ? "#ff0099"
                        : "var(--text-muted)",
                  padding: "4px 10px",
                  borderRadius: "8px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "12px",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
                  whiteSpace: "nowrap",
                }}
              >
                {member.gender === "MALE" ? (
                  <>
                    <MaleIcon />
                    <span>ذكر</span>
                  </>
                ) : member.gender === "FEMALE" ? (
                  <>
                    <FemaleIcon />
                    <span>أنثى</span>
                  </>
                ) : (
                  "—"
                )}
              </span>
              {/* Days Left Badge */}
              <DaysLeftBadge days={days} />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-xs font-semibold text-[var(--text-secondary)]">
              <span className="flex items-center justify-center sm:justify-start gap-1.5">
                <PhoneIcon />
                <span dir="ltr">{member.phone || "—"}</span>
              </span>
              <span className="flex items-center justify-center sm:justify-start gap-1.5">
                <CalendarIcon />
                <span>
                  الاشتراك الحالي: {member.package?.name || "بدون باقة"}
                </span>
              </span>
              {(member.branch?.name ||
                branches.find((b) => b.id === member.branchId)?.name) && (
                <span className="flex items-center justify-center sm:justify-start gap-1.5">
                  <BranchIcon />
                  <span>
                    الفرع:{" "}
                    {member.branch?.name ||
                      branches.find((b) => b.id === member.branchId)?.name}
                  </span>
                </span>
              )}
              {member.status !== "SUSPENDED" && (
                <span className="flex items-center justify-center sm:justify-start gap-1.5">
                  <ClockIcon />
                  <span
                    className={
                      days < 0
                        ? "text-red-500 font-bold"
                        : days <= 7
                          ? "text-orange-500 font-bold"
                          : "text-green-500 font-bold"
                    }
                  >
                    {days < 0
                      ? `منتهي منذ ${Math.abs(days)} يوم`
                      : `${days} أيام متبقية`}
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Current Subscription Dates Info Box */}
        <div className="border-t sm:border-t-0 sm:border-r border-[var(--border-color)] pt-4 sm:pt-0 sm:pr-6 flex flex-col gap-2 text-right">
          <div className="flex justify-between items-center gap-6 text-xs">
            <span className="text-[var(--text-secondary)] font-semibold">
              تاريخ البدء:
            </span>
            <span className="text-[var(--text-primary)] font-bold">
              {formatDate(member.startDate)}
            </span>
          </div>
          <div className="flex justify-between items-center gap-6 text-xs">
            <span className="text-[var(--text-secondary)] font-semibold">
              تاريخ الانتهاء:
            </span>
            <span className="text-[var(--text-primary)] font-bold">
              {formatDate(member.endDate)}
            </span>
          </div>
          {member.lastSuspendedAt && (
            <div className="flex justify-between items-center gap-6 text-xs text-orange-400">
              <span>تاريخ التجميد:</span>
              <span className="font-bold">
                {formatDate(member.lastSuspendedAt)}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Renew Button */}
        <button
          onClick={() => setRenewOpen(true)}
          className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[150px] hover:rounded-[50px] hover:bg-emerald-500 hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
        >
          <span className="w-[16px] h-[16px] group-hover:w-[30px] group-hover:mt-[5px] group-hover:rotate-[360deg] group-hover:text-white transition-all duration-300 group-hover:translate-y-[11px] flex items-center justify-center flex-shrink-0 text-emerald-500">
            <RenewIcon />
          </span>
          <span className="absolute -top-5 text-[11px] font-black text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
            تجديد الاشتراك
          </span>
        </button>

        {/* Freeze / Unfreeze Button */}
        <button
          onClick={() => setFreezeConfirmOpen(true)}
          disabled={currentStatus === "EXPIRED"}
          className={`group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] overflow-hidden transition-all duration-300 select-none
            ${
              currentStatus === "EXPIRED"
                ? "opacity-50 cursor-not-allowed"
                : `cursor-pointer hover:w-[160px] hover:rounded-[50px] hover:border-transparent ${
                    member.status === "SUSPENDED"
                      ? "hover:bg-blue-500"
                      : "hover:bg-cyan-500"
                  }`
            }`}
        >
          <span
            className={`w-[16px] h-[16px] group-hover:rotate-[180deg] group-hover:w-[30px] group-hover:mt-[5px] group-hover:text-white transition-all duration-300 group-hover:translate-y-[11px] flex items-center justify-center flex-shrink-0
          
              ${member.status === "SUSPENDED" ? "text-blue-400" : "text-cyan-500"}`}
          >
            {/* لون ثلجي */}
            <FreezeIcon />
          </span>
          <span className="absolute -top-5 text-[11px] font-black text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
            {member.status === "SUSPENDED" ? "إلغاء التجميد" : "تجميد الاشتراك"}
          </span>
        </button>

        {/* Edit Button */}
        <button
          onClick={() => setEditOpen(true)}
          className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[140px] hover:rounded-[50px] hover:bg-[var(--accent-violet)] hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
        >
          <span className="w-[16px] h-[16px] group-hover:w-[30px] group-hover:mt-[5px] group-hover:rotate-[180deg] group-hover:text-[var(--accent-text-solid)] transition-all duration-300 group-hover:translate-y-[11px] flex items-center justify-center flex-shrink-0">
            <EditIcon />
          </span>
          <span className="absolute -top-5 text-[11px] font-black group-hover:text-[var(--accent-text-solid)] text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
            تعديل البيانات
          </span>
        </button>

        {/* Delete Button */}
        <button
          onClick={() => setDeleteOpen(true)}
          className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[130px] hover:rounded-[50px] hover:bg-red-500 hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
        >
          <span className="w-[16px]  group-hover:rotate-[360deg] h-[16px] group-hover:w-[30px] group-hover:mt-[10px] flex justify-center items-center text-red-500 group-hover:text-white transition-all duration-300 group-hover:translate-y-[11px] flex-shrink-0">
            <TrashIcon />
          </span>
          <span className="absolute -top-5 text-[11px] font-black text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
            حذف المشترك
          </span>
        </button>
      </div>

      {/* Tabs Selector */}
      <div className="flex border-b border-[var(--border-color)] gap-6">
        {[
          { id: "finance", label: "سجل المدفوعات والاشتراكات" },
          { id: "workouts", label: "الخطة التدريبية والمناهج" },
          { id: "freeze", label: "سجل تجميد الاشتراكات" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              borderColor:
                activeTab === tab.id ? "var(--accent-violet)" : "transparent",
              color:
                activeTab === tab.id
                  ? "var(--text-primary)"
                  : "var(--text-secondary)",
            }}
            className="pb-3 border-b-2 font-extrabold text-sm px-1 transition-all cursor-pointer bg-transparent border-0 outline-none"
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      {loading || isPending ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <Spin size="large" />
          <span className="text-xs text-[var(--text-secondary)] font-bold animate-pulse">
            جاري تحديث البيانات...
          </span>
        </div>
      ) : (
        <div className="min-h-[250px]">
          {/* 1. Subscription & Finance Tab */}
          {activeTab === "finance" && (
            <div className="flex flex-col gap-6">
              {/* Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  style={{
                    background: "var(--bg-glass)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "18px",
                  }}
                  className="p-5 flex flex-col gap-1 text-right"
                >
                  <span className="text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">
                    عدد الاشتراكات الإجمالي
                  </span>
                  <span className="text-2xl font-black text-blue-400">
                    {(member.subscriptions || []).length}
                  </span>
                </div>
                <div
                  style={{
                    background: "var(--bg-glass)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "18px",
                  }}
                  className="p-5 flex flex-col gap-1 text-right"
                >
                  <span className="text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">
                    إجمالي المبالغ المدفوعة
                  </span>
                  <span className="text-2xl font-black text-emerald-400">
                    {totalPayments.toLocaleString("en-US")}{" "}
                    <span className="text-xs font-bold">د.ع</span>
                  </span>
                </div>
              </div>

              {/* History Table */}
              <div
                style={{
                  background: "var(--bg-glass)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "20px",
                  overflow: "hidden",
                }}
              >
                {/* Table Header */}
                <div
                  style={{
                    background: "var(--bg-elevated)",
                    borderBottom: "1px solid var(--border-color)",
                  }}
                  className="grid grid-cols-4 px-5 py-3 text-xs font-black text-[var(--text-muted)]"
                >
                  <span>اسم الباقة</span>
                  <span>المبلغ المدفوع</span>
                  <span>تاريخ الصلاحية</span>
                  <span>تاريخ العملية</span>
                </div>

                {/* Table Body */}
                <div className="divide-y divide-[var(--border-color)]">
                  {!member.subscriptions ||
                  member.subscriptions.length === 0 ? (
                    <div className="p-8 text-center text-xs text-[var(--text-muted)] font-bold">
                      لا يوجد أي سجل اشتراكات سابق للاعب بعد.
                    </div>
                  ) : (
                    member.subscriptions.map((sub) => (
                      <div
                        key={sub.id}
                        className="grid grid-cols-4 px-5 py-4 text-xs font-bold items-center"
                      >
                        <span className="text-[var(--text-primary)] font-extrabold">
                          {sub.package?.name || "باقة محذوفة"}
                        </span>
                        <span className="text-emerald-400 font-extrabold">
                          {sub.pricePaid.toLocaleString("en-US")} د.ع
                        </span>
                        <span className="text-[var(--text-secondary)]">
                          {formatDate(sub.startDate)} -{" "}
                          {formatDate(sub.endDate)}
                        </span>
                        <span className="text-[var(--text-muted)]">
                          {formatDate(sub.createdAt)}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. Workout Plans Tab */}
          {activeTab === "workouts" && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--text-muted)]">
                  مناهج التدريب الخاصة باللاعب
                </span>
                <Link
                  href={`/workouts?create=true&memberId=${member.id}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-violet)] text-white hover:opacity-90 font-bold text-xs transition-all"
                >
                  <PlusIcon />
                  <span>إنشاء منهج جديد</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {!member.workoutPlans || member.workoutPlans.length === 0 ? (
                  <div
                    style={{
                      background: "var(--bg-glass)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "18px",
                      gridColumn: "span 2",
                    }}
                    className="p-12 text-center text-xs text-[var(--text-muted)] font-bold"
                  >
                    لا يوجد أي منهج تدريبي مسجل لهذا اللاعب بعد.
                  </div>
                ) : (
                  member.workoutPlans.map((plan) => (
                    <div
                      key={plan.id}
                      style={{
                        background: "var(--bg-glass)",
                        border: "1px solid var(--border-color)",
                        borderRadius: "18px",
                      }}
                      className="p-5 flex flex-col gap-4 text-right"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2.5 bg-[var(--accent-violet)]/10 text-[var(--accent-violet)] rounded-xl border border-[var(--accent-violet)]/20">
                          <PlanIcon />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-extrabold text-[var(--text-primary)] truncate mb-0.5">
                            {plan.title}
                          </h4>
                          <p className="text-[11px] text-[var(--text-muted)] font-semibold mb-0">
                            أنشئ في: {formatDate(plan.createdAt)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-1 border-t border-[var(--border-color)] pt-3">
                        <Link
                          href={`/view/${plan.id}`}
                          className="flex-1 text-center py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-all font-bold text-[11px]"
                        >
                          عرض المنهج والطباعة
                        </Link>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* 3. Freeze Logs Tab */}
          {activeTab === "freeze" && (
            <div
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              {/* Table Header */}
              <div
                style={{
                  background: "var(--bg-elevated)",
                  borderBottom: "1px solid var(--border-color)",
                }}
                className="grid grid-cols-3 px-5 py-3 text-xs font-black text-[var(--text-muted)]"
              >
                <span>تاريخ التجميد</span>
                <span>تاريخ العودة</span>
                <span>المدة بالأيام</span>
              </div>

              {/* Table Body */}
              <div className="divide-y divide-[var(--border-color)]">
                {!member.freezeLogs || member.freezeLogs.length === 0 ? (
                  <div className="p-8 text-center text-xs text-[var(--text-muted)] font-bold">
                    لا يوجد أي سجل تجميد سابق للاعب.
                  </div>
                ) : (
                  member.freezeLogs.map((log) => (
                    <div
                      key={log.id}
                      className="grid grid-cols-3 px-5 py-4 text-xs font-bold items-center"
                    >
                      <span className="text-[var(--text-primary)]">
                        {formatDate(log.freezeStart)}
                      </span>
                      <span className="text-[var(--text-secondary)]">
                        {log.freezeEnd
                          ? formatDate(log.freezeEnd)
                          : "ما زال مجمداً"}
                      </span>
                      <span className="font-extrabold text-[var(--text-primary)]">
                        {log.durationDays !== null
                          ? `${log.durationDays} يوم`
                          : "—"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modals binding */}
      <MemberModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSave={handleEditSave}
        memberToEdit={member}
        packages={packages}
        branches={branches}
        currentUser={currentUser}
        loading={loading}
      />

      <RenewModal
        open={renewOpen}
        onClose={() => setRenewOpen(false)}
        onRenew={handleRenewConfirm}
        member={member}
        packages={packages}
      />

      <ConfirmModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="حذف لاعب"
        description={`هل أنت متأكد من رغبتك في حذف اللاعب "${member.name}"؟ لا يمكن التراجع عن هذا الإجراء وسيتم مسح كافة سجلاته بشكل نهائي.`}
      />

      <ConfirmModal
        open={freezeConfirmOpen}
        onClose={() => setFreezeConfirmOpen(false)}
        onConfirm={() => {
          setFreezeConfirmOpen(false);
          handleFreezeToggle();
        }}
        confirmText={
          member.status === "SUSPENDED" ? " إلغاء التجميد" : "تجميد "
        }
        title={
          member.status === "SUSPENDED"
            ? " إلغاء تجميد الاشتراك"
            : "تجميد الاشتراك"
        }
        description={
          member.status === "SUSPENDED"
            ? `هل أنت متأكد من إلغاء تجميد اشتراك اللاعب "${member.name}"؟ سيتم استئناف فترة اشتراكه وتمديد تاريخ الانتهاء بمقدار أيام التجميد.`
            : `هل أنت متأكد من تجميد اشتراك اللاعب "${member.name}"؟ سيتوقف احتساب أيام الاشتراك حتى تقوم بإلغاء التجميد.`
        }
      />
    </div>
  );
}
