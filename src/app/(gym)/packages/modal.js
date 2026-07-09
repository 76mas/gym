"use client";

import { useEffect } from "react";
import { Form, Input, InputNumber } from "antd";
import Modal from "@/components/Modal";

const PackageIcon = () => (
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
      d="M20.25 7.5l-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
    />
  </svg>
);

export default function AddPackageModal({ open, onClose, onAdd, pkgToEdit }) {
  const [form] = Form.useForm();
  const isEdit = !!pkgToEdit;

  useEffect(() => {
    if (open) {
      if (pkgToEdit) {
        form.setFieldsValue({
          name: pkgToEdit.name,
          price: pkgToEdit.price,
          durationDays: pkgToEdit.durationDays,
        });
      } else {
        form.resetFields();
      }
    }
  }, [open, pkgToEdit, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      onAdd({
        ...pkgToEdit,
        name: values.name.trim(),
        price: values.price,
        durationDays: values.durationDays,
      });

      form.resetFields();
      onClose();
    } catch {}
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
      okText={isEdit ? "حفظ التغييرات" : "حفظ الاشتراك"}
      cancelText="إلغاء"
      width={480}
      title={
        <div className="flex items-center gap-2 text-[var(--text-primary)] font-extrabold text-lg pb-1">
          <span className="text-[#a855f7]">
            <PackageIcon />
          </span>
          <span>{isEdit ? "تعديل الاشتراك" : "إضافة باقة جديدة"}</span>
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
          label="اسم الاشتراك"
          name="name"
          rules={[
            {
              required: true,
              message: "يرجى إدخال اسم الاشتراك",
            },
          ]}
        >
          <Input placeholder="مثال: اشتراك شهري، VIP" />
        </Form.Item>

        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            label="السعر (د.ع)"
            name="price"
            rules={[
              {
                required: true,
                message: "يرجى إدخال السعر",
              },
            ]}
          >
            <InputNumber
              placeholder="35,000"
              min={0}
              step={1000}
              controls={false}
              formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
              parser={(v) => v.replace(/,/g, "")}
            />
          </Form.Item>

          <Form.Item
            label="المدة (يوم)"
            name="durationDays"
            rules={[
              {
                required: true,
                message: "يرجى إدخال المدة",
              },
            ]}
          >
            <InputNumber
              placeholder="30"
              min={1}
              controls={false}
            />
          </Form.Item>
        </div>
      </Form>
    </Modal>
  );
}
