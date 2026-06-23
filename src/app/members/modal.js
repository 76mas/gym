"use client";

import { useEffect } from "react";
import { Form, Input, Select,DatePicker } from "antd";
import Modal from "@/components/Modal";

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

export default function MemberModal({ open, onClose, onSave, memberToEdit, packages }) {
  const [form] = Form.useForm();
  const isEdit = !!memberToEdit;

  useEffect(() => {
    if (open) {
      if (memberToEdit) {
        // Prefill values
        const fmtDate = (d) => {
          if (!d) return "";
          const dateObj = new Date(d);
          return isNaN(dateObj.getTime()) ? "" : dateObj.toISOString().split("T")[0];
        };

        form.setFieldsValue({
          name: memberToEdit.name,
          phone: memberToEdit.phone,
          packageId: memberToEdit.package?.id || "",
          status: memberToEdit.status,
          startDate: fmtDate(memberToEdit.startDate),
          endDate: fmtDate(memberToEdit.endDate),
        });
      } else {
        form.resetFields();
        // Set default start date to today
        form.setFieldsValue({
          startDate: new Date().toISOString().split("T")[0],
          status: "ACTIVE",
        });
      }
    }
  }, [open, memberToEdit, form]);

  const handlePackageChange = (packageId) => {
    const selectedPkg = packages.find((p) => p.id === packageId);
    const startDateVal = form.getFieldValue("startDate");
    if (selectedPkg && startDateVal) {
      const start = new Date(startDateVal);
      const end = new Date(start.getTime() + selectedPkg.durationDays * 24 * 60 * 60 * 1000);
      form.setFieldsValue({
        endDate: end.toISOString().split("T")[0],
      });
    }
  };

  const handleStartDateChange = (e) => {
    const startVal = e.target.value;
    const packageId = form.getFieldValue("packageId");
    const selectedPkg = packages.find((p) => p.id === packageId);
    if (startVal && selectedPkg) {
      const start = new Date(startVal);
      const end = new Date(start.getTime() + selectedPkg.durationDays * 24 * 60 * 60 * 1000);
      form.setFieldsValue({
        endDate: end.toISOString().split("T")[0],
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
        package: selectedPkg || null,
        startDate: values.startDate ? new Date(values.startDate) : new Date(),
        endDate: values.endDate ? new Date(values.endDate) : new Date(),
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
      okText={isEdit ? "حفظ التغييرات" : "حفظ اللاعب"}
      cancelText="إلغاء"
      width={480}
      title={
        <div className="flex items-center gap-2 text-[var(--text-primary)] font-extrabold text-lg pb-1">
          <span className="text-[#a855f7]">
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
          <Input placeholder="مثال: أحمد عبد الله الكناني" />
        </Form.Item>

        <Form.Item
          label="رقم الهاتف"
          name="phone"
          rules={[
            {
              required: true,
              message: "يرجى إدخال رقم الهاتف",
            },
          ]}
        >
          <Input placeholder="مثال: 07701234567" />
        </Form.Item>

        <div className="grid grid-cols-2 gap-4">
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
                  {pkg.name} ({pkg.price.toLocaleString("ar-IQ")} د.ع)
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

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
            <Select placeholder="الحالة">
              <Select.Option value="ACTIVE">نشط</Select.Option>
              <Select.Option value="SUSPENDED">مجمد</Select.Option>
              {/* <Select.Option value="EXPIRED">منتهي</Select.Option> */}
            </Select>
          </Form.Item>
        </div>

        {/* <div className="grid grid-cols-2 gap-4">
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
            <Input type="date" onChange={handleStartDateChange} />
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
            <Input type="date" />
          </Form.Item>
        </div> */}
      </Form>
    </Modal>
  );
}
