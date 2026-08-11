"use client";

import { useEffect } from "react";
import { Modal, Form, Input, Row, Col, Button, message } from "antd";
import {
  ShopOutlined,
  EnvironmentOutlined,
  ClockCircleOutlined,
  CompassOutlined,
  LinkOutlined,
} from "@ant-design/icons";

export default function BranchModal({
  open,
  onClose,
  onSave,
  branchToEdit,
  loading,
  initialCoords = null,
  onSelectFromMap = null,
}) {
  const [form] = Form.useForm();
  const isEditing = !!branchToEdit;

  useEffect(() => {
    if (open) {
      if (branchToEdit) {
        form.setFieldsValue({
          name: branchToEdit.name,
          address: branchToEdit.address,
          workTime: branchToEdit.workTime,
          lat: branchToEdit.lat,
          lng: branchToEdit.lng,
          link: branchToEdit.link,
        });
      } else if (initialCoords) {
        const latStr = String(initialCoords.lat);
        const lngStr = String(initialCoords.lng);
        form.setFieldsValue({
          lat: latStr,
          lng: lngStr,
          name: initialCoords.suggestedName || "",
          address: initialCoords.suggestedAddress || "",
          link: `https://maps.google.com/?q=${latStr},${lngStr}`,
        });
      } else {
        form.resetFields();
      }
    }
  }, [open, branchToEdit, initialCoords, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await onSave(values);
      form.resetFields();
    } catch (err) {
      console.log("Validation failed:", err);
    }
  };

  const handleAutoGenerateLink = () => {
    const lat = form.getFieldValue("lat");
    const lng = form.getFieldValue("lng");
    if (lat && lng) {
      const generatedLink = `https://maps.google.com/?q=${String(lat).trim()},${String(lng).trim()}`;
      form.setFieldsValue({ link: generatedLink });
      message.success("تم إنشاء رابط الخريطة تلقائياً من الإحداثيات");
    } else {
      message.warning("يرجى إدخال خط العرض (Lat) وخط الطول (Lng) أولاً");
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
          <ShopOutlined style={{ color: "var(--accent-violet)" }} />
          <span>{isEditing ? "تعديل بيانات الفرع" : "إضافة فرع جديد"}</span>
        </div>
      }
      okText={isEditing ? "حفظ التعديلات" : "إضافة الفرع"}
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
        {/* Branch Name */}
        <Form.Item
          name="name"
          label={
            <span
              style={{ color: "var(--text-primary)" }}
              className="font-semibold text-sm"
            >
              اسم الفرع
            </span>
          }
          rules={[{ required: true, message: "يرجى إدخال اسم الفرع" }]}
        >
          <Input
            prefix={
              <ShopOutlined style={{ color: "var(--text-secondary)" }} />
            }
            placeholder="مثال: فرع المنصور"
            size="large"
          />
        </Form.Item>

        {/* Address */}
        <Form.Item
          name="address"
          label={
            <span
              style={{ color: "var(--text-primary)" }}
              className="font-semibold text-sm"
            >
              العنوان التفصيلي
            </span>
          }
          rules={[{ required: true, message: "يرجى إدخال عنوان الفرع" }]}
        >
          <Input
            prefix={
              <EnvironmentOutlined style={{ color: "var(--text-secondary)" }} />
            }
            placeholder="مثال: بغداد - المنصور - شارع الرواد - مجاور مول المنصور"
            size="large"
          />
        </Form.Item>

        {/* Work Hours */}
        <Form.Item
          name="workTime"
          label={
            <span
              style={{ color: "var(--text-primary)" }}
              className="font-semibold text-sm"
            >
              أوقات العمل
            </span>
          }
          rules={[{ required: true, message: "يرجى إدخال أوقات العمل" }]}
          initialValue="6:00 ص - 12:00 منتصف الليل"
        >
          <Input
            prefix={
              <ClockCircleOutlined style={{ color: "var(--text-secondary)" }} />
            }
            placeholder="مثال: 6:00 ص - 12:00 منتصف الليل أو 24 ساعة"
            size="large"
          />
        </Form.Item>

        {/* Lat & Lng Coordinates Header */}
        <div className="flex items-center justify-between mb-1.5">
          <span
            style={{ color: "var(--text-primary)" }}
            className="font-semibold text-sm"
          >
            الموقع الإحداثي (Coordinates)
          </span>
          {onSelectFromMap && (
            <Button
              type="link"
              size="small"
              onClick={onSelectFromMap}
              className="text-xs p-0 font-bold hover:opacity-80 flex items-center gap-1"
              style={{ color: "var(--accent-violet)" }}
            >
              <span>تحديد من الخريطة</span>
              <span>📍</span>
            </Button>
          )}
        </div>

        {/* Lat & Lng Coordinates */}
        <Row gutter={12}>
          <Col span={12}>
            <Form.Item
              name="lat"
              label={
                <span
                  style={{ color: "var(--text-secondary)" }}
                  className="font-medium text-xs"
                >
                  خط العرض (Latitude)
                </span>
              }
              rules={[{ required: true, message: "مطلوب" }]}
            >
              <Input
                prefix={
                  <CompassOutlined style={{ color: "var(--text-secondary)" }} />
                }
                placeholder="33.3152"
                size="large"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="lng"
              label={
                <span
                  style={{ color: "var(--text-secondary)" }}
                  className="font-medium text-xs"
                >
                  خط الطول (Longitude)
                </span>
              }
              rules={[{ required: true, message: "مطلوب" }]}
            >
              <Input
                prefix={
                  <CompassOutlined style={{ color: "var(--text-secondary)" }} />
                }
                placeholder="44.3524"
                size="large"
              />
            </Form.Item>
          </Col>
        </Row>

        {/* Google Maps Link */}
        <Form.Item
          name="link"
          label={
            <div className="flex items-center justify-between w-full">
              <span
                style={{ color: "var(--text-primary)" }}
                className="font-semibold text-sm"
              >
                رابط الخريطة المباشر
              </span>
              <Button
                type="link"
                size="small"
                onClick={handleAutoGenerateLink}
                style={{ color: "var(--accent-violet)" }}
                className="text-xs p-0 font-bold hover:opacity-80"
              >
                توليد الرابط تلقائياً
              </Button>
            </div>
          }
        >
          <Input
            prefix={
              <LinkOutlined style={{ color: "var(--text-secondary)" }} />
            }
            placeholder="مثال: https://maps.google.com/?q=33.3152,44.3524"
            size="large"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
