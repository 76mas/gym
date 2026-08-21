"use client";

import { useEffect, useState } from "react";
import { Modal, Form, Input, Select, Radio, Switch, Row, Col } from "antd";
import {
  UserOutlined,
  PhoneOutlined,
  LockOutlined,
  SafetyCertificateOutlined,
  CheckCircleFilled,
} from "@ant-design/icons";

const ShopOutlined = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.8em"
    height="1.8em"
    viewBox="0 0 48 48"
    className="pb-1"
  >
    <path d="M0 0h48v48H0z" fill="none" />
    <defs>
      <mask id="SVGXzdaRc6H">
        <g
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4"
        >
          <path
            fill="#fff"
            fillRule="evenodd"
            stroke="#fff"
            d="m17 14l27 10v20H17z"
            clipRule="evenodd"
          />
          <path stroke="#fff" d="M17 14L4 24v20h13" />
          <path stroke="#000" d="M35 44V32l-9-3v15" />
          <path stroke="#fff" d="M44 44H17" />
        </g>
      </mask>
    </defs>
    <path fill="currentColor" d="M0 0h48v48H0z" mask="url(#SVGXzdaRc6H)" />
  </svg>
);
const CrownOutlined = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21.609 13.5616L21.8382 11.1263C22.0182 9.2137 22.1082 8.25739 21.781 7.86207C21.604 7.64823 21.3633 7.5172 21.106 7.4946C20.6303 7.45282 20.0329 8.1329 18.8381 9.49307C18.2202 10.1965 17.9113 10.5482 17.5666 10.6027C17.3757 10.6328 17.1811 10.6018 17.0047 10.5131C16.6865 10.3529 16.4743 9.91812 16.0499 9.04851L13.8131 4.46485C13.0112 2.82162 12.6102 2 12 2C11.3898 2 10.9888 2.82162 10.1869 4.46486L7.95007 9.04852C7.5257 9.91812 7.31351 10.3529 6.99526 10.5131C6.81892 10.6018 6.62434 10.6328 6.43337 10.6027C6.08872 10.5482 5.77977 10.1965 5.16187 9.49307C3.96708 8.1329 3.36968 7.45282 2.89399 7.4946C2.63666 7.5172 2.39598 7.64823 2.21899 7.86207C1.8918 8.25739 1.9818 9.2137 2.16181 11.1263L2.391 13.5616C2.76865 17.5742 2.95748 19.5805 4.14009 20.7902C5.32271 22 7.09517 22 10.6401 22H13.3599C16.9048 22 18.6773 22 19.8599 20.7902C21.0425 19.5805 21.2313 17.5742 21.609 13.5616Z" />
      <path
        d="M11.1459 12.5225C11.5259 11.8408 11.7159 11.5 12 11.5C12.2841 11.5 12.4741 11.8408 12.8541 12.5225L12.9524 12.6989C13.0603 12.8926 13.1143 12.9894 13.1985 13.0533C13.2827 13.1172 13.3875 13.141 13.5972 13.1884L13.7881 13.2316C14.526 13.3986 14.895 13.482 14.9828 13.7643C15.0706 14.0466 14.819 14.3407 14.316 14.929L14.1858 15.0812C14.0429 15.2483 13.9714 15.3319 13.9392 15.4353C13.9071 15.5387 13.9179 15.6502 13.9395 15.8733L13.9592 16.0763C14.0352 16.8612 14.0733 17.2536 13.8435 17.4281C13.6136 17.6025 13.2682 17.4435 12.5773 17.1254L12.3986 17.0431C12.2022 16.9527 12.1041 16.9075 12 16.9075C11.8959 16.9075 11.7978 16.9527 11.6014 17.0431L11.4227 17.1254C10.7318 17.4435 10.3864 17.6025 10.1565 17.4281C9.92674 17.2536 9.96476 16.8612 10.0408 16.0763L10.0605 15.8733C10.0821 15.6502 10.0929 15.5387 10.0608 15.4353C10.0286 15.3319 9.95713 15.2483 9.81418 15.0812L9.68403 14.929C9.18097 14.3407 8.92945 14.0466 9.01723 13.7643C9.10501 13.482 9.47396 13.3986 10.2119 13.2316L10.4028 13.1884C10.6125 13.141 10.7173 13.1172 10.8015 13.0533C10.8857 12.9894 10.9397 12.8926 11.0476 12.6989L11.1459 12.5225Z"
        opacity=".5"
      />
    </g>
  </svg>
);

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
                  return Promise.reject(
                    new Error("رقم الهاتف يجب أن يبدأ بـ 07")
                  );
                }
                if (trimmed.length !== 11) {
                  return Promise.reject(
                    new Error("رقم الهاتف يجب أن يكون 11 رقماً بالضبط")
                  );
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
                      if (!value || value.trim().length === 0)
                        return Promise.resolve();
                      if (value.trim().length < 6) {
                        return Promise.reject(
                          new Error("كلمة المرور يجب أن تكون 6 رموز على الأقل")
                        );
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
                        return Promise.reject(
                          new Error("كلمة المرور يجب أن تكون 6 رموز على الأقل")
                        );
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
                className={`!h-11 !rounded-xl !shadow-xs !border flex! items-center! justify-center! px-4 font-bold text-xs !shadow-none before:!hidden transition-all duration-200 ${
                  selectedRole === "BRANCH_ADMIN"
                    ? "!bg-[#00ffff] !border-[#00ffff] !text-black"
                    : "!bg-transparent !border-[#00ffff] !text-[var(--text-primary)] hover:!bg-[#00ffff]/10"
                }`}
              >
                <div className="flex! items-center! justify-center! gap-2 whitespace-nowrap">
                  <ShopOutlined className="text-sm" />
                  <span>أدمن فرع</span>
                </div>
              </Radio.Button>

              <Radio.Button
                value="SUPER_ADMIN"
                className={`!h-11 !rounded-xl !border !shadow-xs  flex! items-center! justify-center! px-4 font-bold text-xs !shadow-none before:!hidden transition-all duration-200 ${
                  selectedRole === "SUPER_ADMIN"
                    ? "!bg-[#ecff16] !border-[#ecff16] !text-black"
                    : "!bg-transparent !border-[#ecff16] !text-[var(--text-primary)] hover:!bg-[#ecff16]/10"
                }`}
              >
                <div className="flex! items-center! justify-center! gap-2 whitespace-nowrap">
                  <CrownOutlined
                    className={`text-sm ${selectedRole === "SUPER_ADMIN" ? "text-amber-600" : "text-amber-500"}`}
                  />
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
