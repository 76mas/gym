"use client";

import { useEffect, useState } from "react";
import { Modal, Form, Input, Select, Radio, Switch, Row, Col } from "antd";
import {
  UserOutlined,
  PhoneOutlined,
  LockOutlined,
  CrownOutlined,
  ShopOutlined,
  SafetyCertificateOutlined,
  CheckCircleFilled,
} from "@ant-design/icons";

export default function AdminModal({
  open,
  onClose,
  onSave,
  adminToEdit,
  branches = [],
  loading,
}) {
  const [form] = Form.useForm();
  const isEditing = !!adminToEdit;
  const [selectedRole, setSelectedRole] = useState("BRANCH_ADMIN");

  useEffect(() => {
    if (open) {
      if (adminToEdit) {
        setSelectedRole(adminToEdit.role || "BRANCH_ADMIN");
        form.setFieldsValue({
          name: adminToEdit.name,
          phone: adminToEdit.phone,
          role: adminToEdit.role,
          branchId: adminToEdit.branchId || undefined,
          isActive: adminToEdit.isActive ?? true,
          password: "",
        });
      } else {
        setSelectedRole("BRANCH_ADMIN");
        form.resetFields();
        form.setFieldsValue({
          role: "BRANCH_ADMIN",
          isActive: true,
          branchId: branches[0]?.id || undefined,
        });
      }
    }
  }, [open, adminToEdit, branches, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await onSave(values);
      form.resetFields();
    } catch (err) {
      console.log("Admin form validation failed:", err);
    }
  };

  return (
    <Modal
      open={open}
      title={
        <div
          style={{ color: "var(--text-primary)" }}
          className="flex items-center gap-2 text-lg font-bold"
        >
          <SafetyCertificateOutlined style={{ color: "var(--accent-lilac)" }} />
          <span>{isEditing ? "تعديل بيانات المسؤول" : "إضافة مسؤول جديد"}</span>
        </div>
      }
      okText={isEditing ? "حفظ التعديلات" : "إضافة المسؤول"}
      cancelText="إلغاء"
      onOk={handleSubmit}
      onCancel={onClose}
      confirmLoading={loading}
      destroyOnHidden
      centered
      className="rtl"
    >
      <Form
        form={form}
        layout="vertical"
        className="mt-4"
        requiredMark="optional"
      >
        {/* Name */}
        <Form.Item
          name="name"
          label={
            <span
              style={{ color: "var(--text-primary)" }}
              className="text-xs font-bold"
            >
              اسم المسؤول
            </span>
          }
          rules={[{ required: true, message: "يرجى إدخال اسم المسؤول" }]}
        >
          <Input
            prefix={
              <UserOutlined
                style={{ color: "var(--text-muted)" }}
                className="ml-2"
              />
            }
            placeholder="مثال: علي محمد"
            className="h-10 text-sm rounded-xl"
          />
        </Form.Item>

        {/* Phone */}
        <Form.Item
          name="phone"
          label={
            <span
              style={{ color: "var(--text-primary)" }}
              className="text-xs font-bold"
            >
              رقم الهاتف (اسم المستخدم لتسجيل الدخول)
            </span>
          }
          rules={[
            { required: true, message: "يرجى إدخال رقم الهاتف" },
            {
              validator(_, value) {
                if (!value) return Promise.resolve();
                const trimmed = value.trim();
                if (!/^07/.test(trimmed)) {
                  return Promise.reject(new Error("رقم الهاتف يجب أن يبدأ بـ 07"));
                }
                if (trimmed.length !== 11) {
                  return Promise.reject(new Error("رقم الهاتف يجب أن يكون 11 رقماً بالضبط"));
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <Input
            dir="ltr"
            prefix={
              <PhoneOutlined
                style={{ color: "var(--text-muted)" }}
                className="ml-2"
              />
            }
            placeholder="0770xxxxxxx"
            className="h-10 text-sm text-right rounded-xl"
          />
        </Form.Item>

        {/* Password */}
        <Form.Item
          name="password"
          label={
            <span
              style={{ color: "var(--text-primary)" }}
              className="text-xs font-bold"
            >
              {isEditing
                ? "كلمة المرور (اتركها فارغة إذا لم ترغب في التغيير)"
                : "كلمة المرور"}
            </span>
          }
          rules={
            isEditing
              ? [
                  {
                    validator(_, value) {
                      if (!value || value.trim().length === 0) return Promise.resolve();
                      if (value.trim().length < 6) {
                        return Promise.reject(new Error("كلمة المرور يجب أن تكون 6 رموز على الأقل"));
                      }
                      return Promise.resolve();
                    },
                  },
                ]
              : [
                  { required: true, message: "يرجى إدخال كلمة المرور" },
                  {
                    validator(_, value) {
                      if (!value) return Promise.resolve();
                      if (value.trim().length < 6) {
                        return Promise.reject(new Error("كلمة المرور يجب أن تكون 6 رموز على الأقل"));
                      }
                      return Promise.resolve();
                    },
                  },
                ]
          }
        >
          <Input.Password
            prefix={
              <LockOutlined
                style={{ color: "var(--text-muted)" }}
                className="ml-2"
              />
            }
            placeholder={isEditing ? "••••••••" : "أدخل كلمة مرور قوية"}
            className="h-10 text-sm rounded-xl"
          />
        </Form.Item>

        {/* Role */}
        <Form.Item
          name="role"
          label={
            <span
              style={{ color: "var(--text-primary)" }}
              className="text-xs font-bold"
            >
              مستوى الصلاحية (الدور)
            </span>
          }
          rules={[{ required: true, message: "يرجى اختيار الصلاحية" }]}
        >
          <Radio.Group
            value={selectedRole}
            onChange={(e) => {
              setSelectedRole(e.target.value);
            }}
            className="w-full"
          >
            <div className="grid grid-cols-2 gap-3 w-full">
              <Radio.Button
                value="BRANCH_ADMIN"
                className="!h-11 !rounded-xl !border !border-[var(--border-color)] flex! items-center! justify-center! px-4 font-bold text-xs !shadow-none before:!hidden"
              >
                <div className="flex! items-center! justify-center! gap-2 whitespace-nowrap">
                  <ShopOutlined className="text-sm" />
                  <span>أدمن فرع</span>
                </div>
              </Radio.Button>

              <Radio.Button
                value="SUPER_ADMIN"
                className="!h-11 !rounded-xl !border !border-[var(--border-color)] flex! items-center! justify-center! px-4 font-bold text-xs !shadow-none before:!hidden"
              >
                <div className="flex! items-center! justify-center! gap-2 whitespace-nowrap">
                  <CrownOutlined className="text-sm text-amber-500" />
                  <span>سوبر أدمن</span>
                </div>
              </Radio.Button>
            </div>
          </Radio.Group>
        </Form.Item>

        {/* Branch Selection (Only for BRANCH_ADMIN) */}
        {selectedRole === "BRANCH_ADMIN" && (
          <Form.Item
            name="branchId"
            label={
              <span
                style={{ color: "var(--text-primary)" }}
                className="text-xs font-bold"
              >
                الفرع التابع له المسؤول
              </span>
            }
            rules={
              selectedRole === "BRANCH_ADMIN"
                ? [{ required: true, message: "يرجى اختيار الفرع" }]
                : []
            }
          >
            <Select
              placeholder="اختر الفرع"
              className="h-10 text-sm w-full"
              options={branches.map((b) => ({
                label: b.name,
                value: b.id,
              }))}
            />
          </Form.Item>
        )}

        {/* Status (For Editing) */}
        {isEditing && (
          <Form.Item
            name="isActive"
            valuePropName="checked"
            label={
              <span
                style={{ color: "var(--text-primary)" }}
                className="text-xs font-bold"
              >
                حالة الحساب
              </span>
            }
          >
            <div className="flex items-center gap-3">
              <Switch defaultChecked={adminToEdit?.isActive} />
              <span
                style={{ color: "var(--text-secondary)" }}
                className="text-xs font-medium"
              >
                {form.getFieldValue("isActive") !== false
                  ? "الحساب مفعّل (يمكنه تسجيل الدخول)"
                  : "الحساب معطل (محظور من الدخول)"}
              </span>
            </div>
          </Form.Item>
        )}
      </Form>
    </Modal>
  );
}
