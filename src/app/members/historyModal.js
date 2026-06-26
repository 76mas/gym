"use client";

import { useState, useEffect } from "react";
import { Spin } from "antd";
import Modal from "@/components/Modal";
import { getMemberSubscriptions } from "./action";

// Clipboard List/History Icon
const HistoryHeaderIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-6 h-6 text-blue-500"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
    />
  </svg>
);

// Empty State Icon
const EmptyHistoryIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className="w-12 h-12 text-[var(--text-muted)] opacity-50 mb-3"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
    />
  </svg>
);

function formatDate(date) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("ar-IQ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function HistoryModal({ open, onClose, member }) {
  const [loading, setLoading] = useState(false);
  const [subscriptions, setSubscriptions] = useState([]);
  const [totalPaid, setTotalPaid] = useState(0);

  useEffect(() => {
    async function fetchHistory() {
      if (!open || !member) return;
      setLoading(true);
      try {
        const res = await getMemberSubscriptions(member.id);
        if (res.success) {
          setSubscriptions(res.subscriptions || []);
          setTotalPaid(res.totalPaid || 0);
        } else {
          console.error(res.error);
        }
      } catch (err) {
        console.error("Failed to load history:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, [open, member]);

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={500}
      title={null}
    >
      <div className="flex flex-col gap-5 py-2">
        {/* Header */}
        <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-color)]">
          <div className="p-2.5 bg-blue-500/10 rounded-full border border-blue-500/20">
            <HistoryHeaderIcon />
          </div>
          <div>
            <h3 className="text-[17px] font-black text-[var(--text-primary)] mb-0.5">
              السجل المالي والزمني للاعب
            </h3>
            <p className="text-[13px] text-[var(--text-secondary)]">
              عرض كافة الاشتراكات السابقة والمدفوعات والمستحصلات المالية
            </p>
          </div>
        </div>

        {/* Member Name Info */}
        {member && (
          <div className="flex justify-between items-center bg-[var(--bg-elevated)] border border-[var(--border-color)] rounded-xl p-3.5 px-4">
            <span className="text-[var(--text-secondary)] font-semibold text-[13.5px]">اسم اللاعب:</span>
            <span className="text-[var(--text-primary)] font-black text-[14.5px]">{member.name}</span>
          </div>
        )}

        {/* Loading Indicator */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <Spin size="large" />
            <span className="text-xs text-[var(--text-secondary)] font-bold animate-pulse">جاري تحميل سجل الاشتراكات...</span>
          </div>
        ) : (
          <>
            {/* Summary Statistics Cards */}
            {subscriptions.length > 0 && (
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-500/5 border border-blue-500/15 rounded-xl p-4 flex flex-col gap-1">
                  <span className="text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">عدد الاشتراكات</span>
                  <span className="text-2xl font-black text-blue-400">{subscriptions.length}</span>
                </div>
                <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-4 flex flex-col gap-1">
                  <span className="text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">إجمالي المبالغ المدفوعة</span>
                  <span className="text-2xl font-black text-emerald-400">
                    {totalPaid.toLocaleString("ar-IQ")} <span className="text-xs font-bold">د.ع</span>
                  </span>
                </div>
              </div>
            )}

            {/* Subscriptions List */}
            <div className="flex flex-col gap-3 max-h-[350px] overflow-y-auto custom-scroll pr-1">
              {subscriptions.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <EmptyHistoryIcon />
                  <p className="text-[13px] text-[var(--text-muted)] font-bold">
                    لا يوجد أي سجل اشتراكات سابق لهذا اللاعب بعد.
                  </p>
                </div>
              ) : (
                subscriptions.map((sub, index) => (
                  <div
                    key={sub.id}
                    className="bg-[var(--bg-glass-bright)] border border-[var(--border-color)] rounded-xl p-4 flex flex-col gap-3 hover:border-blue-500/30 transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Index Badge */}
                    <div className="absolute top-0 left-0 bg-blue-500/10 text-blue-400 text-[10px] font-black px-2 py-0.5 rounded-br-lg">
                      #{subscriptions.length - index}
                    </div>

                    {/* Top row: Package Name and Price Paid */}
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-[14px] font-extrabold text-[var(--text-primary)]">
                        {sub.package?.name || "باقة محذوفة"}
                      </span>
                      <span className="text-[14px] font-black text-emerald-500">
                        {sub.pricePaid.toLocaleString("ar-IQ")} د.ع
                      </span>
                    </div>

                    {/* Middle row: Date ranges */}
                    <div className="flex flex-col gap-1 text-[12.5px] border-t border-[var(--border-color)] pt-2.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[var(--text-secondary)] font-semibold">تاريخ البدء:</span>
                        <span className="text-[var(--text-primary)] font-bold">{formatDate(sub.startDate)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[var(--text-secondary)] font-semibold">تاريخ الانتهاء:</span>
                        <span className="text-[var(--text-primary)] font-bold">{formatDate(sub.endDate)}</span>
                      </div>
                    </div>

                    {/* Bottom row: Created At (Transaction Date) */}
                    <div className="flex justify-between items-center text-[11px] text-[var(--text-muted)] mt-0.5">
                      <span>تاريخ المعاملة:</span>
                      <span>{formatDate(sub.createdAt)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
