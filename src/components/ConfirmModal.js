"use client";

import React from "react";
import Modal from "./Modal";

const WarningIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-10 h-10 text-red-500 animate-pulse"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
    />
  </svg>
);

export default function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title = "تأكيد الحذف",
  description = "هل أنت متأكد من رغبتك في حذف هذا العنصر؟ لا يمكن التراجع عن هذا الإجراء.",
  confirmText = "نعم، احذف",
  cancelText = "إلغاء",
  loading = false,
}) {
  return (
    <Modal
      open={open}
      onCancel={onClose}
      onOk={onConfirm}
      confirmLoading={loading}
      okText={confirmText}
      cancelText={cancelText}
      width={400}
      okButtonProps={{
        danger: true,
        style: {
          background: "linear-gradient(135deg, #ef4444, #f87171)",
          boxShadow: "0 4px 20px rgba(239, 68, 68, 0.35)",
        },
      }}
      title={null} // We will render a custom centered header
    >
      <div className="flex flex-col items-center text-center gap-4 py-3">
        <div className="p-3 bg-red-500/10 rounded-full border border-red-500/20">
          <WarningIcon />
        </div>
        
        <div>
          <h3 className="text-[17px] font-black text-[var(--text-primary)] mb-1">
            {title}
          </h3>
          <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed max-w-[280px] mx-auto">
            {description}
          </p>
        </div>
      </div>
    </Modal>
  );
}
