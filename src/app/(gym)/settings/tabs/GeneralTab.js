"use client";
import React from "react";
import { Form, Input, Row, Col } from "antd";
import {
  IdcardOutlined,
  UserOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";

export default function GeneralTab({ settings, handleInputChange }) {
  if (!settings) return null;

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-[var(--border-color)] pb-4">
        <h3 className="text-[17px] font-black text-[var(--text-primary)] flex items-center gap-2">
          <IdcardOutlined className="text-[var(--accent-violet)]" />
          <span>البيانات العامة للنادي</span>
        </h3>
        <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
          المعلومات التي تظهر للاعبين في لوحة التحكم وتقارير التدريب
        </p>
      </div>

      <Form layout="vertical" className="w-full">
        <Row gutter={[20, 16]}>
          {/* Gym Name */}
          <Col xs={24} md={12}>
            <Form.Item
              label={
                <span className="font-bold text-[13px] text-[var(--text-secondary)] flex items-center gap-1.5">
                  <IdcardOutlined />
                  <span>اسم النادي الرياضي</span>
                </span>
              }
            >
              <Input
                size="large"
                prefix={<IdcardOutlined style={{ color: "var(--text-muted)" }} />}
                value={settings.name || ""}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="مثال: نادي الذهب للياقة البدنية"
                className="rounded-xl"
              />
            </Form.Item>
          </Col>

          {/* Captain Manager Name */}
          <Col xs={24} md={12}>
            <Form.Item
              label={
                <span className="font-bold text-[13px] text-[var(--text-secondary)] flex items-center gap-1.5">
                  <UserOutlined />
                  <span>اسم المدير أو الكابتن المسؤول</span>
                </span>
              }
            >
              <Input
                size="large"
                prefix={<UserOutlined style={{ color: "var(--text-muted)" }} />}
                value={settings.managerName || ""}
                onChange={(e) => handleInputChange("managerName", e.target.value)}
                placeholder="مثال: الكابتن محمود السعدي"
                className="rounded-xl"
              />
            </Form.Item>
          </Col>

          {/* Phone */}
          <Col xs={24} md={12}>
            <Form.Item
              label={
                <span className="font-bold text-[13px] text-[var(--text-secondary)] flex items-center gap-1.5">
                  <PhoneOutlined />
                  <span>رقم الهاتف المعتمد</span>
                </span>
              }
            >
              <Input
                size="large"
                prefix={<PhoneOutlined style={{ color: "var(--text-muted)" }} />}
                value={settings.phone || ""}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="077XXXXXXXX"
                style={{ direction: "ltr", textAlign: "right" }}
                className="rounded-xl"
              />
            </Form.Item>
          </Col>

          {/* Address */}
          <Col xs={24} md={12}>
            <Form.Item
              label={
                <span className="font-bold text-[13px] text-[var(--text-secondary)] flex items-center gap-1.5">
                  <EnvironmentOutlined />
                  <span>عنوان النادي</span>
                </span>
              }
            >
              <Input
                size="large"
                prefix={<EnvironmentOutlined style={{ color: "var(--text-muted)" }} />}
                value={settings.address || ""}
                onChange={(e) => handleInputChange("address", e.target.value)}
                placeholder="المحافظة، المنطقة، أقرب نقطة دالة"
                className="rounded-xl"
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </div>
  );
}
