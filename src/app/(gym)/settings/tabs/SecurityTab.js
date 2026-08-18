"use client";
import React from "react";
import { Form, Input, Row, Col, Tag } from "antd";
import {
  LockOutlined,
  SafetyCertificateOutlined,
  SafetyOutlined,
  ClockCircleOutlined,
  UserOutlined,
} from "@ant-design/icons";

export default function SecurityTab({
  settings,
  passwordForm,
  setPasswordForm,
  daysRemaining,
  currentUser,
}) {
  if (!settings) return null;
  const isAdmin = currentUser?.isAdmin;

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-[var(--border-color)] pb-4">
        <h3 className="text-[17px] font-black text-[var(--text-primary)] flex items-center gap-2">
          <SafetyCertificateOutlined className="text-[var(--accent-violet)]" />
          <span>{isAdmin ? "أمان الحساب وكلمة المرور" : "الحماية والاشتراك بالنظام"}</span>
        </h3>
        <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
          {isAdmin
            ? "تحديث كلمة المرور لحساب المشرف الحالي"
            : "تأمين لوحة التحكم، وإظهار معلومات النطاق الفريد واشتراك الـ SaaS"}
        </p>
      </div>

      {isAdmin && (
        <div
          style={{
            background: "var(--bg-primary)",
            border: "1px solid var(--border-color)",
          }}
          className="p-4 rounded-2xl flex items-center justify-between flex-wrap gap-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-violet)]/10 text-[var(--accent-violet)] flex items-center justify-center text-lg font-bold">
              <UserOutlined />
            </div>
            <div>
              <div className="text-[14px] font-bold text-[var(--text-primary)]">
                {currentUser?.name || "حساب مشرف"}
              </div>
              <div className="text-[12px] text-[var(--text-muted)]">
                {currentUser?.branchName ? `الفرع: ${currentUser.branchName}` : "مشرف النظام"}
              </div>
            </div>
          </div>
          <Tag color="purple" className="font-bold px-3 py-1 rounded-lg">
            {currentUser?.role === "BRANCH_ADMIN" ? "مشرف فرع" : "أدمن"}
          </Tag>
        </div>
      )}

      <Form layout="vertical" className="w-full">
        {/* Password Change Fields */}
        <div
          className="flex flex-col gap-4 p-5 rounded-2xl"
          style={{
            background: "var(--bg-primary)",
            border: "1px solid var(--border-color)",
          }}
        >
          <h4 className="text-[14.5px] font-black text-[var(--text-primary)] mb-1 flex items-center gap-2">
            <LockOutlined className="text-[var(--accent-violet)]" />
            <span>{isAdmin ? "تغيير كلمة مرور حسابك" : "تغيير كلمة مرور لوحة التحكم"}</span>
          </h4>

          <Row gutter={[16, 16]}>
            {/* Current Password */}
            <Col xs={24} md={8}>
              <Form.Item
                label={
                  <span className="font-bold text-[12.5px] text-[var(--text-secondary)]">
                    كلمة المرور الحالية
                  </span>
                }
                style={{ marginBottom: 0 }}
              >
                <Input.Password
                  size="large"
                  prefix={<LockOutlined style={{ color: "var(--text-muted)" }} />}
                  value={passwordForm.currentPassword || ""}
                  onChange={(e) =>
                    setPasswordForm((prev) => ({
                      ...prev,
                      currentPassword: e.target.value,
                    }))
                  }
                  placeholder="••••••••"
                  style={{ direction: "ltr", textAlign: "right" }}
                  className="rounded-xl"
                />
              </Form.Item>
            </Col>

            {/* New Password */}
            <Col xs={24} md={8}>
              <Form.Item
                label={
                  <span className="font-bold text-[12.5px] text-[var(--text-secondary)]">
                    كلمة المرور الجديدة
                  </span>
                }
                style={{ marginBottom: 0 }}
              >
                <Input.Password
                  size="large"
                  prefix={<LockOutlined style={{ color: "var(--text-muted)" }} />}
                  value={passwordForm.newPassword || ""}
                  onChange={(e) =>
                    setPasswordForm((prev) => ({
                      ...prev,
                      newPassword: e.target.value,
                    }))
                  }
                  placeholder="••••••••"
                  style={{ direction: "ltr", textAlign: "right" }}
                  className="rounded-xl"
                />
              </Form.Item>
            </Col>

            {/* Confirm New Password */}
            <Col xs={24} md={8}>
              <Form.Item
                label={
                  <span className="font-bold text-[12.5px] text-[var(--text-secondary)]">
                    تأكيد كلمة المرور الجديدة
                  </span>
                }
                style={{ marginBottom: 0 }}
              >
                <Input.Password
                  size="large"
                  prefix={<LockOutlined style={{ color: "var(--text-muted)" }} />}
                  value={passwordForm.confirmPassword || ""}
                  onChange={(e) =>
                    setPasswordForm((prev) => ({
                      ...prev,
                      confirmPassword: e.target.value,
                    }))
                  }
                  placeholder="••••••••"
                  style={{ direction: "ltr", textAlign: "right" }}
                  className="rounded-xl"
                />
              </Form.Item>
            </Col>
          </Row>
        </div>
      </Form>

      {/* Subscription info (Only for Gym Owner / Super Admin) */}
      {!isAdmin && (
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(124, 58, 237, 0.05) 100%)",
            border: "1px solid rgba(16, 185, 129, 0.2)",
            borderRadius: "20px",
          }}
          className="p-5 flex items-start gap-4 mt-2"
        >
          <div
            style={{
              background: "rgba(16, 185, 129, 0.15)",
              color: "var(--accent-emerald)",
            }}
            className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl"
          >
            <SafetyOutlined />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-[15px] font-black text-[var(--text-primary)]">
                حالة اشتراك الصالة بالنظام
              </h4>
              <Tag color="success" className="font-bold rounded-full px-2.5">
                نشط (VIP)
              </Tag>
            </div>

            <p className="text-[12.5px] text-[var(--text-secondary)] mt-1.5 leading-relaxed">
              ينتهي اشتراك الصالة المعتمد في نظام الـ SaaS بتاريخ{" "}
              <strong style={{ color: "var(--text-primary)" }}>
                {settings.expiresAt
                  ? new Date(settings.expiresAt).toLocaleDateString("ar-IQ", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : "غير محدد"}
              </strong>
              .
            </p>

            <div className="flex items-center gap-3 mt-3">
              <Tag
                icon={<ClockCircleOutlined />}
                color="processing"
                className="text-[12px] font-bold py-1 px-3 rounded-lg"
              >
                متبقي {daysRemaining} يوم على التجديد
              </Tag>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
