"use client";

import { useState, useEffect } from "react";
import { Form, Select, InputNumber } from "antd";
import Modal from "@/components/Modal";

const RenewIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-6 h-6 text-green-500 animate-spin-slow"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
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

export default function RenewModal({ open, onClose, onRenew, member, packages, loading }) {
  const [form] = Form.useForm();
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [newDates, setNewDates] = useState({ start: null, end: null });

  useEffect(() => {
    if (open && member) {
      form.resetFields();
      setSelectedPkg(null);
      
      // Calculate default renewal dates
      // If current subscription is still active and ends in the future, start from that end date.
      // Otherwise, start from Today.
      const today = new Date();
      const currentEnd = new Date(member.endDate);
      const start = currentEnd > today ? currentEnd : today;
      
      setNewDates({
        start: start,
        end: null, // will be set once a package is selected
      });
    }
  }, [open, member, form]);

  const handlePackageChange = (packageId) => {
    const pkg = packages.find((p) => p.id === packageId);
    setSelectedPkg(pkg);
    if (pkg) {
      form.setFieldsValue({
        pricePaid: pkg.price,
      });
    }
    if (pkg && newDates.start) {
      const end = new Date(newDates.start.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000);
      setNewDates((prev) => ({ ...prev, end }));
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (selectedPkg && newDates.start && newDates.end) {
        onRenew(member.id, {
          package: selectedPkg,
          startDate: newDates.start,
          endDate: newDates.end,
          status: "ACTIVE", // renewed subscriptions become active
          lastSuspendedAt: null, // clear previous suspensions
          pricePaid: values.pricePaid ? parseFloat(values.pricePaid) : selectedPkg.price,
        });
        onClose();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      onOk={handleSubmit}
      confirmLoading={loading}
      okText="تجديد الاشتراك الآن"
      cancelText="إلغاء"
      width={450}
      title={null}
    >
      <div className="flex flex-col gap-5 py-2">
        {/* Header */}
        <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-color)]">
          <div className="p-2.5 bg-green-500/10 rounded-full border border-green-500/20">
            <RenewIcon />
          </div>
          <div>
            <h3 className="text-[17px] font-black text-[var(--text-primary)] mb-0.5">
              تجديد اشتراك اللاعب
            </h3>
            <p className="text-[13px] text-[var(--text-secondary)]">
              تجديد وتحديث فترة الاشتراك للاعب المختار
            </p>
          </div>
        </div>

        {/* Member info cards */}
        {member && (
          <div className="bg-[var(--bg-elevated)] border border-[var(--border-color)] rounded-xl p-4 flex flex-col gap-2">
            <div className="flex justify-between items-center text-[13.5px]">
              <span className="text-[var(--text-secondary)] font-semibold">اسم اللاعب:</span>
              <span className="text-[var(--text-primary)] font-black">{member.name}</span>
            </div>
            <div className="flex justify-between items-center text-[13px]">
              <span className="text-[var(--text-secondary)] font-semibold">الاشتراك السابق:</span>
              <span className="text-[var(--text-primary)] font-bold">
                {member.package?.name || "—"} ({formatDate(member.endDate)})
              </span>
            </div>
          </div>
        )}

        <Form form={form} layout="vertical" requiredMark={false}>
          <Form.Item
            label="فئة الاشتراك الجديدة"
            name="packageId"
            rules={[{ required: true, message: "يرجى اختيار الاشتراك الجديد" }]}
          >
            <Select placeholder="اختر الباقة لتجديد الاشتراك" onChange={handlePackageChange}>
              {packages.map((pkg) => (
                <Select.Option key={pkg.id} value={pkg.id}>
                  {pkg.name} ({pkg.price.toLocaleString("ar-IQ")} د.ع)
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          {selectedPkg && (
            <Form.Item
              label="المبلغ المدفوع (د.ع)"
              name="pricePaid"
              rules={[{ required: true, message: "يرجى إدخال المبلغ المدفوع" }]}
            >
              <InputNumber
                style={{ width: "100%" }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                placeholder="المبلغ الفعلي المستحصل من اللاعب"
              />
            </Form.Item>
          )}
        </Form>

        {/* Calculated date info summary */}
        {selectedPkg && newDates.start && newDates.end && (
          <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 flex flex-col gap-2.5 text-[13px]">
            <div className="flex justify-between items-center">
              <span className="text-[var(--text-secondary)] font-semibold">تاريخ بدء الاشتراك الجديد:</span>
              <span className="text-green-500 font-bold">{formatDate(newDates.start)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[var(--text-secondary)] font-semibold">تاريخ انتهاء الاشتراك الجديد:</span>
              <span className="text-green-500 font-black">{formatDate(newDates.end)}</span>
            </div>
            <div className="flex justify-between items-center border-t border-[var(--border-color)] pt-2.5 mt-1">
              <span className="text-[var(--text-secondary)] font-semibold">مدة الباقة الجديدة:</span>
              <span className="text-[var(--text-primary)] font-extrabold">{selectedPkg.durationDays} يوم</span>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
