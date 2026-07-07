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

const InfoIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-5 h-5 text-blue-500 flex-shrink-0"
  >
    <circle cx="12" cy="12" r="10" />
    <path strokeLinecap="round" d="M12 16v-4M12 12h.01M12 8h.01" />
  </svg>
);

const AlertCircleIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-5 h-5 text-amber-500 flex-shrink-0"
  >
    <circle cx="12" cy="12" r="10" />
    <path strokeLinecap="round" d="M12 8v4M12 16h.01" />
  </svg>
);

const LightningIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-5 h-5 text-green-500 flex-shrink-0"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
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

const getDaysDifference = (d1, d2) => {
  if (!d1 || !d2) return 0;
  const date1 = new Date(d1.getFullYear(), d1.getMonth(), d1.getDate());
  const date2 = new Date(d2.getFullYear(), d2.getMonth(), d2.getDate());
  const diffTime = date2.getTime() - date1.getTime();
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
};

export default function RenewModal({
  open,
  onClose,
  onRenew,
  member,
  packages,
  loading,
}) {
  const [form] = Form.useForm();
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [newDates, setNewDates] = useState({ start: null, end: null });
  const [renewMode, setRenewMode] = useState("new");
  const [rangeInfo, setRangeInfo] = useState({ range: 1, diffDays: 0 });

  useEffect(() => {
    if (open && member) {
      form.resetFields();
      setSelectedPkg(null);

      const today = new Date();
      const expiryDate = new Date(member.endDate);
      const diff = getDaysDifference(expiryDate, today);

      let range = 1;
      if (diff <= 7) {
        range = 1;
      } else if (diff <= 25) {
        range = 2;
      } else {
        range = 3;
      }

      setRangeInfo({ range, diffDays: diff });
      setRenewMode("new");
    }
  }, [open, member, form]);

  useEffect(() => {
    if (open && member) {
      const today = new Date();
      const expiryDate = new Date(member.endDate);
      const { range } = rangeInfo;

      let start;
      if (range === 1) {
        start = expiryDate;
      } else if (range === 2) {
        start = renewMode === "continuous" ? expiryDate : today;
      } else {
        start = today;
      }

      let end = null;
      if (selectedPkg) {
        end = new Date(
          start.getTime() + selectedPkg.durationDays * 24 * 60 * 60 * 1000
        );
      }

      setNewDates({ start, end });
    }
  }, [open, member, selectedPkg, renewMode, rangeInfo]);

  const handlePackageChange = (packageId) => {
    const pkg = packages.find((p) => p.id === packageId);
    setSelectedPkg(pkg);
    if (pkg) {
      form.setFieldsValue({
        pricePaid: pkg.price,
      });
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (member && selectedPkg && newDates.start) {
        const resolvedStart = newDates.start;
        const resolvedEnd =
          newDates.end ||
          new Date(
            resolvedStart.getTime() +
              selectedPkg.durationDays * 24 * 60 * 60 * 1000
          );

        onRenew(member.id, {
          package: selectedPkg,
          startDate: resolvedStart,
          endDate: resolvedEnd,
          status: "ACTIVE", // renewed subscriptions become active
          lastSuspendedAt: null, // clear previous suspensions
          pricePaid: values.pricePaid
            ? parseFloat(values.pricePaid)
            : selectedPkg.price,
          renewMode:
            rangeInfo.range === 2
              ? renewMode
              : rangeInfo.range === 1
                ? "continuous"
                : "new",
        });
        onClose();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Determine dynamic modal width based on presence of member
  const modalWidth = member ? 750 : 450;

  return (
    <Modal
      open={open}
      onCancel={onClose}
      onOk={handleSubmit}
      confirmLoading={loading}
      okText="تجديد الاشتراك الآن"
      cancelText="إلغاء"
      width={modalWidth}
      title={null}
    >
      <div className="flex flex-col gap-4 py-1">
        {/* Header — compact single row */}
        <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-color)]">
          <div className="p-2 bg-green-500/10 rounded-xl border border-green-500/20 flex-shrink-0">
            <RenewIcon />
          </div>
          <div>
            <h3 className="text-[15px] font-black text-[var(--text-primary)] leading-tight">
              تجديد اشتراك اللاعب
            </h3>
            <p className="text-[12px] text-[var(--text-secondary)] mt-0.5">
              تجديد وتحديث فترة الاشتراك للاعب المختار
            </p>
          </div>
        </div>

        {/* Member info — compact inline row */}
        {member && (
          <div
            className="flex items-center justify-between bg-[var(--bg-elevated)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 gap-4 flex-wrap"
            dir="rtl"
          >
            <div className="flex items-center gap-3">
              <span className="text-[11.5px] text-[var(--text-secondary)] font-semibold">
                اللاعب:
              </span>
              <span className="text-[13px] text-[var(--text-primary)] font-black">
                {member?.name}
              </span>
            </div>
            <div className="w-px h-4 bg-[var(--border-color)] hidden sm:block" />
            <div className="flex items-center gap-3">
              <span className="text-[11.5px] text-[var(--text-secondary)] font-semibold">
                الاشتراك السابق:
              </span>
              <span className="text-[12px] text-[var(--text-primary)] font-bold">
                {member?.package?.name || "—"}
              </span>
            </div>
            <div className="w-px h-4 bg-[var(--border-color)] hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="text-[11.5px] text-[var(--text-secondary)] font-semibold">
                انتهى في:
              </span>
              <span className="text-[12px] text-[var(--text-primary)] font-bold">
                {formatDate(member?.endDate)}
              </span>
            </div>
          </div>
        )}

        <Form form={form} layout="vertical" requiredMark={false}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            {/* Right Column: Inputs */}
            <div className="flex flex-col gap-3">
              <Form.Item
                label={
                  <span className="text-[13px] font-bold text-[var(--text-primary)]">
                    فئة الاشتراك الجديدة
                  </span>
                }
                name="packageId"
                rules={[
                  { required: true, message: "يرجى اختيار الاشتراك الجديد" },
                ]}
                className="!mb-0"
              >
                <Select
                  placeholder="اختر الباقة"
                  onChange={handlePackageChange}
                  size="large"
                  className="w-full"
                >
                  {packages.map((pkg) => (
                    <Select.Option key={pkg.id} value={pkg.id}>
                      {pkg.name} ({pkg.price.toLocaleString("ar-IQ")} د.ع)
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>

              {selectedPkg && (
                <Form.Item
                  label={
                    <span className="text-[13px] font-bold text-[var(--text-primary)]">
                      المبلغ المدفوع (د.ع)
                    </span>
                  }
                  name="pricePaid"
                  rules={[
                    { required: true, message: "يرجى إدخال المبلغ المدفوع" },
                  ]}
                  className="!mb-0"
                >
                  <InputNumber
                    style={{ width: "100%" }}
                    size="large"
                    formatter={(value) =>
                      `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    }
                    parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                    placeholder="المبلغ المستحصل"
                  />
                </Form.Item>
              )}

              {/* Date summary (mobile only) */}
              {selectedPkg && newDates.start && newDates.end && member && (
                <div className="md:hidden bg-green-500/5 border border-green-500/20 rounded-xl px-3.5 py-2.5 flex flex-col gap-1 text-[11.5px]">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">
                      البداية:
                    </span>
                    <span className="text-green-500 font-bold">
                      {formatDate(newDates.start)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">
                      النهاية:
                    </span>
                    <span className="text-green-500 font-black">
                      {formatDate(newDates.end)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Left Column: Smart options + alerts + summary */}
            <div className="flex flex-col gap-2.5">
              {/* Empty state */}
              {!selectedPkg && (
                <div className="flex flex-col items-center justify-center p-5 text-center border border-dashed border-[var(--border-color)] rounded-xl bg-[var(--bg-elevated)]/10 min-h-[130px]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    className="w-7 h-7 text-[var(--text-secondary)]/40 mb-2 animate-pulse"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                    />
                  </svg>
                  <p className="text-[11.5px] font-bold text-[var(--text-primary)] mb-0.5">
                    يرجى اختيار الباقة أولاً
                  </p>
                  <p className="text-[10px] max-w-[170px] leading-relaxed text-[var(--text-secondary)]">
                    سيتم احتساب فترة التجديد الذكية وعرض الخيارات تلقائياً.
                  </p>
                </div>
              )}

              {/* Range 2: Dual-choice option cards */}
              {selectedPkg && rangeInfo.range === 2 && member && (
                <div className="flex flex-col gap-2" dir="rtl">
                  <div className="flex items-center gap-2 mb-0.5">
                    <div className="w-1 h-3 rounded-full bg-amber-500" />
                    <span className="text-[10.5px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">
                      طريقة احتساب الاشتراك · انقطاع {rangeInfo.diffDays} يوم
                    </span>
                  </div>

                  {/* Option 1 */}
                  <button
                    type="button"
                    onClick={() => setRenewMode("new")}
                    className="group relative text-right w-full focus:outline-none"
                  >
                    <div
                      className={`absolute right-0 top-2 bottom-2 w-[3px] rounded-full transition-all duration-300 ${renewMode === "new" ? "bg-emerald-500 opacity-100" : "opacity-0"}`}
                    />
                    <div
                      className={`relative rounded-xl border px-3 py-2.5 transition-all duration-200 ${renewMode === "new" ? "border-emerald-500/40 bg-emerald-500/[0.04]" : "border-[var(--border-color)] bg-[var(--bg-elevated)] hover:border-[var(--text-secondary)]/25"}`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-6 h-6 rounded-md flex items-center justify-center transition-all duration-200 ${renewMode === "new" ? "bg-emerald-500/15" : "bg-[var(--border-color)]/40"}`}
                          >
                            <svg
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              className={`w-3 h-3 transition-colors duration-200 ${renewMode === "new" ? "text-emerald-500" : "text-[var(--text-secondary)]/50"}`}
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                          <span
                            className={`font-bold text-[12px] transition-colors duration-200 ${renewMode === "new" ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"}`}
                          >
                            اشتراك جديد كامل
                          </span>
                        </div>
                        <div
                          className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${renewMode === "new" ? "border-emerald-500" : "border-[var(--border-color)]"}`}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full bg-emerald-500 transition-all duration-150 ${renewMode === "new" ? "scale-100" : "scale-0"}`}
                          />
                        </div>
                      </div>
                      <p
                        className={`text-[10.5px] leading-snug transition-colors duration-200 ${renewMode === "new" ? "text-[var(--text-secondary)]" : "text-[var(--text-secondary)]/60"}`}
                      >
                        {selectedPkg.durationDays} يوم كاملة تبدأ من اليوم —
                        بدون خصم الانقطاع.
                      </p>
                    </div>
                  </button>

                  {/* Option 2 */}
                  <button
                    type="button"
                    onClick={() => setRenewMode("continuous")}
                    className="group relative text-right w-full focus:outline-none"
                  >
                    <div
                      className={`absolute right-0 top-2 bottom-2 w-[3px] rounded-full transition-all duration-300 ${renewMode === "continuous" ? "bg-amber-500 opacity-100" : "opacity-0"}`}
                    />
                    <div
                      className={`relative rounded-xl border px-3 py-2.5 transition-all duration-200 ${renewMode === "continuous" ? "border-amber-500/40 bg-amber-500/[0.04]" : "border-[var(--border-color)] bg-[var(--bg-elevated)] hover:border-[var(--text-secondary)]/25"}`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-6 h-6 rounded-md flex items-center justify-center transition-all duration-200 ${renewMode === "continuous" ? "bg-amber-500/15" : "bg-[var(--border-color)]/40"}`}
                          >
                            <svg
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              className={`w-3 h-3 transition-colors duration-200 ${renewMode === "continuous" ? "text-amber-500" : "text-[var(--text-secondary)]/50"}`}
                            >
                              <path
                                fillRule="evenodd"
                                d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H3.989a.75.75 0 00-.75.75v4.242a.75.75 0 001.5 0v-2.43l.31.31a7 7 0 0011.712-3.138.75.75 0 00-1.449-.39zm1.23-3.723a.75.75 0 00.219-.53V2.929a.75.75 0 00-1.5 0V5.36l-.31-.31A7 7 0 003.239 8.188a.75.75 0 101.448.389A5.5 5.5 0 0113.89 6.11l.311.31h-2.432a.75.75 0 000 1.5h4.243a.75.75 0 00.53-.219z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                          <span
                            className={`font-bold text-[12px] transition-colors duration-200 ${renewMode === "continuous" ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"}`}
                          >
                            تجديد متصل بأثر رجعي
                          </span>
                        </div>
                        <div
                          className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${renewMode === "continuous" ? "border-amber-500" : "border-[var(--border-color)]"}`}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full bg-amber-500 transition-all duration-150 ${renewMode === "continuous" ? "scale-100" : "scale-0"}`}
                          />
                        </div>
                      </div>
                      <p
                        className={`text-[10.5px] leading-snug transition-colors duration-200 ${renewMode === "continuous" ? "text-[var(--text-secondary)]" : "text-[var(--text-secondary)]/60"}`}
                      >
                        يبدأ من {formatDate(member?.endDate)} — متبقي فعلياً{" "}
                        <strong
                          className={`${renewMode === "continuous" ? "text-amber-500" : ""}`}
                        >
                          {Math.max(
                            0,
                            selectedPkg.durationDays - rangeInfo.diffDays
                          )}{" "}
                          يوم.
                        </strong>
                      </p>
                    </div>
                  </button>
                </div>
              )}

              {/* Range 1 */}
              {selectedPkg && rangeInfo.range === 1 && member && (
                <div
                  className="bg-blue-500/5 border border-blue-500/20 rounded-xl px-3.5 py-2.5 flex gap-2.5 text-[11px] text-[var(--text-secondary)] items-start text-right"
                  dir="rtl"
                >
                  <InfoIcon />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-bold text-blue-500 text-[11.5px]">
                      تجديد متصل تلقائي
                    </span>
                    {rangeInfo.diffDays <= 0 ? (
                      <span>
                        اشتراك نشط ينتهي في{" "}
                        <strong className="text-[var(--text-primary)]">
                          {formatDate(member?.endDate)}
                        </strong>
                        . سيتم التمديد بشكل متصل.
                      </span>
                    ) : (
                      <span>
                        منقطع{" "}
                        <strong className="text-[var(--text-primary)]">
                          {rangeInfo.diffDays} يوم
                        </strong>{" "}
                        — يبدأ بأثر رجعي من {formatDate(member?.endDate)}.
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Range 3 */}
              {selectedPkg && rangeInfo.range === 3 && member && (
                <div
                  className="bg-green-500/5 border border-green-500/20 rounded-xl px-3.5 py-2.5 flex gap-2.5 text-[11px] text-[var(--text-secondary)] items-start text-right"
                  dir="rtl"
                >
                  <LightningIcon />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-bold text-green-500 text-[11.5px]">
                      اشتراك جديد تلقائي
                    </span>
                    <span>
                      منقطع{" "}
                      <strong className="text-[var(--text-primary)]">
                        {rangeInfo.diffDays} يوم
                      </strong>{" "}
                      (أكثر من 25). يبدأ الاشتراك من اليوم بمدة كاملة.
                    </span>
                  </div>
                </div>
              )}

              {/* Date summary (desktop) */}
              {selectedPkg && newDates.start && newDates.end && member && (
                <div className="hidden md:flex bg-green-500/5 border border-green-500/20 rounded-xl px-3.5 py-2.5 flex-col gap-1.5 text-[11.5px]">
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)] font-semibold">
                      بداية الاشتراك:
                    </span>
                    <span className="text-green-500 font-bold">
                      {formatDate(newDates.start)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)] font-semibold">
                      نهاية الاشتراك:
                    </span>
                    <span className="text-green-500 font-black">
                      {formatDate(newDates.end)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-t border-[var(--border-color)] pt-1.5">
                    <span className="text-[var(--text-secondary)] font-semibold">
                      مدة الباقة:
                    </span>
                    <span className="text-[var(--text-primary)] font-extrabold">
                      {selectedPkg.durationDays} يوم
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Form>
      </div>
    </Modal>
  );
}
