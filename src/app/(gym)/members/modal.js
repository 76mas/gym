"use client";

import { useEffect, useState } from "react";
import { Form, Input, Select, DatePicker, Checkbox, InputNumber } from "antd";
import Modal from "@/components/Modal";
import dayjs from "dayjs";

const MemberIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
    />
  </svg>
);

export default function MemberModal({
  open,
  onClose,
  onSave,
  memberToEdit,
  packages,
  loading = false,
}) {
  const [form] = Form.useForm();
  const isEdit = !!memberToEdit;
  const [customDates, setCustomDates] = useState(false);

  useEffect(() => {
    if (open) {
      if (memberToEdit) {
        form.setFieldsValue({
          name: memberToEdit.name,
          phone: memberToEdit.phone,
          packageId: memberToEdit.package?.id || "",
          status: memberToEdit.status,
          gender: memberToEdit.gender || "MALE",
          startDate: memberToEdit.startDate
            ? dayjs(memberToEdit.startDate)
            : null,
          endDate: memberToEdit.endDate ? dayjs(memberToEdit.endDate) : null,
        });
        setCustomDates(true);
      } else {
        form.resetFields();
        setCustomDates(false);
        // Set default start date to today
        form.setFieldsValue({
          startDate: dayjs(),
          status: "ACTIVE",
          gender: "MALE",
        });
      }
    }
  }, [open, memberToEdit, form]);

  const handlePackageChange = (packageId) => {
    const selectedPkg = packages.find((p) => p.id === packageId);
    const startDateVal = form.getFieldValue("startDate");
    if (selectedPkg) {
      form.setFieldsValue({
        pricePaid: selectedPkg.price,
      });
    }
    if (selectedPkg && startDateVal) {
      const end = dayjs(startDateVal).add(selectedPkg.durationDays, "day");
      form.setFieldsValue({
        endDate: end,
      });
    }
  };

  const handleStartDateChange = (date) => {
    const packageId = form.getFieldValue("packageId");
    const selectedPkg = packages.find((p) => p.id === packageId);
    if (date && selectedPkg) {
      const end = dayjs(date).add(selectedPkg.durationDays, "day");
      form.setFieldsValue({
        endDate: end,
      });
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const selectedPkg = packages.find((p) => p.id === values.packageId);

      onSave({
        ...memberToEdit,
        name: values.name.trim(),
        phone: values.phone.trim(),
        status: values.status,
        gender: values.gender,
        package: selectedPkg || null,
        startDate:
          (customDates || isEdit) && values.startDate
            ? values.startDate.toDate()
            : undefined,
        endDate:
          (customDates || isEdit) && values.endDate
            ? values.endDate.toDate()
            : undefined,
        pricePaid: values.pricePaid ? parseFloat(values.pricePaid) : undefined,
      });

      form.resetFields();
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={handleCancel}
      onOk={handleSubmit}
      confirmLoading={loading}
      okText={isEdit ? "حفظ التغييرات" : "حفظ اللاعب"}
      cancelText="إلغاء"
      width={760}
      title={
        <div className="flex items-center gap-2 text-[var(--text-primary)] font-extrabold text-lg pb-1">
          <span className="text-[var(--accent-lilac)]">
            <MemberIcon />
          </span>
          <span>{isEdit ? "تعديل بيانات اللاعب" : "إضافة لاعب جديد"}</span>
        </div>
      }
    >
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        className="gym-dark-form"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            label="الاسم الكامل"
            name="name"
            rules={[
              {
                required: true,
                message: "يرجى إدخال اسم اللاعب",
              },
            ]}
          >
            <Input placeholder="مثال: محمود عباس الجنابي" />
          </Form.Item>

          <Form.Item
            label="رقم الهاتف"
            name="phone"
            rules={[
              {
                required: true,
                message: "يرجى إدخال رقم الهاتف",
              },
              {
                pattern: /^(07\d{9}|964\d{9})$/,
                message:
                  "رقم الهاتف غير صحيح، يجب أن يبدأ بـ 07 ويكون 11 رقماً، أو يبدأ بـ 964 ويكون 12 رقماً",
              },
            ]}
          >
            <Input placeholder="مثال: 07727488537" />
          </Form.Item>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            label="نوع الاشتراك / الباقة"
            name="packageId"
            rules={[
              {
                required: true,
                message: "يرجى اختيار الباقة",
              },
            ]}
          >
            <Select placeholder="اختر الباقة" onChange={handlePackageChange}>
              {packages.map((pkg) => (
                <Select.Option key={pkg.id} value={pkg.id}>
                  {pkg.name} ({pkg.price.toLocaleString("en-US")} د.ع)
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="الجنس"
            name="gender"
            rules={[
              {
                required: true,
                message: "يرجى اختيار الجنس",
              },
            ]}
          >
            <Select placeholder="اختر الجنس">
              <Select.Option value="MALE">ذكر</Select.Option>
              <Select.Option value="FEMALE">أنثى</Select.Option>
            </Select>
          </Form.Item>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            label="الحالة"
            name="status"
            rules={[
              {
                required: true,
                message: "يرجى اختيار حالة الاشتراك",
              },
            ]}
          >
            <Select
              disabled={isEdit && memberToEdit?.status === "EXPIRED"}
              placeholder="الحالة"
            >
              <Select.Option value="ACTIVE">نشط</Select.Option>
              <Select.Option value="SUSPENDED">مجمد</Select.Option>
              {isEdit && memberToEdit?.status === "EXPIRED" && (
                <Select.Option value="EXPIRED">منتهي</Select.Option>
              )}
            </Select>
          </Form.Item>

          {!isEdit && (
            <Form.Item
              label="المبلغ المدفوع (د.ع)"
              name="pricePaid"
              rules={[
                {
                  required: true,
                  message: "يرجى إدخال المبلغ المدفوع",
                },
              ]}
            >
              <InputNumber
                style={{ width: "100%" }}
                formatter={(value) =>
                  `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                }
                parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                placeholder="المبلغ الفعلي المستحصل من اللاعب"
              />
            </Form.Item>
          )}
        </div>

        {!isEdit && (
          <Form.Item
            name="customDates"
            valuePropName="checked"
            className="mb-4"
          >
            <Checkbox
              checked={customDates}
              onChange={(e) => setCustomDates(e.target.checked)}
            >
              تحديد تواريخ الاشتراك يدوياً (لتسجيل اللاعبين القدامى)
            </Checkbox>
          </Form.Item>
        )}

        {(customDates || isEdit) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Form.Item
              label="تاريخ بدء الاشتراك"
              name="startDate"
              rules={[
                {
                  required: true,
                  message: "يرجى اختيار تاريخ البدء",
                },
              ]}
            >
              <DatePicker
                style={{ width: "100%" }}
                format="YYYY-MM-DD"
                onChange={handleStartDateChange}
              />
            </Form.Item>

            <Form.Item
              label="تاريخ انتهاء الاشتراك"
              name="endDate"
              rules={[
                {
                  required: true,
                  message: "يرجى اختيار تاريخ الانتهاء",
                },
              ]}
            >
              <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
            </Form.Item>
          </div>
        )}
      </Form>
    </Modal>
  );
}
