"use client";
import React from "react";
import { Input, InputNumber, Row, Col, Divider, Typography, Form } from "antd";
import {
  ShopOutlined,
  PhoneOutlined,
  TagsOutlined,
  ShoppingOutlined,
  UserOutlined,
  FileTextOutlined,
  BarChartOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

export default function ShopInfoTab({ shopSettings, handleShopChange }) {
  if (!shopSettings) return null;

  const countUp = shopSettings.countUp || {};

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-[var(--border-color)] pb-4">
        <h3 className="text-[17px] font-black text-[var(--text-primary)] flex items-center gap-2">
          <ShopOutlined className="text-[var(--accent-violet)]" />
          <span>معلومات وإحصائيات المتجر</span>
        </h3>
        <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
          إدارة اسم المتجر، ووصف محركات البحث (SEO)، ورقم التواصل، مع أرقام إحصائيات المتجر
        </p>
      </div>

      <Form layout="vertical" className="w-full">
        {/* Main Store Information */}
        <Row gutter={[20, 16]}>
          <Col xs={24} md={12}>
            <Form.Item
              label={
                <span className="font-bold text-[13px] text-[var(--text-secondary)] flex items-center gap-1.5">
                  <ShopOutlined />
                  <span>اسم المتجر الرسمي</span>
                </span>
              }
              margin="none"
            >
              <Input
                size="large"
                prefix={<ShopOutlined style={{ color: "var(--text-muted)" }} />}
                value={shopSettings.name || ""}
                onChange={(e) => handleShopChange("name", e.target.value)}
                placeholder="مثال: متجر المكملات الغذائية"
                className="rounded-xl"
              />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              label={
                <span className="font-bold text-[13px] text-[var(--text-secondary)] flex items-center gap-1.5">
                  <PhoneOutlined />
                  <span>رقم هاتف المتجر الرسمي</span>
                </span>
              }
            >
              <Input
                size="large"
                prefix={<PhoneOutlined style={{ color: "var(--text-muted)" }} />}
                value={shopSettings.phoneNumbers || ""}
                onChange={(e) => handleShopChange("phoneNumbers", e.target.value)}
                placeholder="077XXXXXXXX"
                style={{ direction: "ltr", textAlign: "right" }}
                className="rounded-xl"
              />
            </Form.Item>
          </Col>

          <Col xs={24}>
            <Form.Item
              label={
                <span className="font-bold text-[13px] text-[var(--text-secondary)] flex items-center gap-1.5">
                  <FileTextOutlined />
                  <span>وصف المتجر (SEO ومحركات البحث)</span>
                </span>
              }
            >
              <Input.TextArea
                rows={4}
                value={shopSettings.description || ""}
                onChange={(e) => handleShopChange("description", e.target.value)}
                placeholder="أدخل وصف متجرك الإلكتروني الذي يظهر في نتائج بحث جوجل..."
                className="rounded-xl p-3"
              />
            </Form.Item>
          </Col>
        </Row>

        {/* Stats / CountUp Section */}
        <Divider style={{ margin: "24px 0 16px 0", borderColor: "var(--border-color)" }}>
          <span className="text-[14px] font-black text-[var(--text-primary)] flex items-center gap-2">
            <BarChartOutlined style={{ color: "var(--accent-violet)" }} />
            <span>إحصائيات المتجر (عداد الأرقام بالصفحة الرئيسية)</span>
          </span>
        </Divider>

        <Row gutter={[20, 20]}>
          {/* Brands Count & Label */}
          <Col xs={24} md={8}>
            <div
              style={{
                background: "var(--bg-primary)",
                border: "1px solid var(--border-color)",
                borderRadius: "16px",
              }}
              className="p-4 flex flex-col gap-3"
            >
              <Form.Item
                label={
                  <span className="font-bold text-[12.5px] text-[var(--text-secondary)] flex items-center gap-1.5">
                    <TagsOutlined />
                    <span>عدد الماركات</span>
                  </span>
                }
                style={{ marginBottom: 8 }}
              >
                <InputNumber
                  size="large"
                  style={{ width: "100%" }}
                  min={0}
                  value={countUp.brandsCount ?? 200}
                  onChange={(val) =>
                    handleShopChange("countUp", {
                      ...countUp,
                      brandsCount: val ?? 0,
                    })
                  }
                  className="rounded-xl"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="font-bold text-[12.5px] text-[var(--text-secondary)]">
                    عنوان الماركات
                  </span>
                }
                style={{ marginBottom: 0 }}
              >
                <Input
                  size="large"
                  value={countUp.brandsLabel ?? "ماركة عالمية"}
                  onChange={(e) =>
                    handleShopChange("countUp", {
                      ...countUp,
                      brandsLabel: e.target.value,
                    })
                  }
                  className="rounded-xl"
                />
              </Form.Item>
            </div>
          </Col>

          {/* Products Count & Label */}
          <Col xs={24} md={8}>
            <div
              style={{
                background: "var(--bg-primary)",
                border: "1px solid var(--border-color)",
                borderRadius: "16px",
              }}
              className="p-4 flex flex-col gap-3"
            >
              <Form.Item
                label={
                  <span className="font-bold text-[12.5px] text-[var(--text-secondary)] flex items-center gap-1.5">
                    <ShoppingOutlined />
                    <span>عدد المنتجات</span>
                  </span>
                }
                style={{ marginBottom: 8 }}
              >
                <InputNumber
                  size="large"
                  style={{ width: "100%" }}
                  min={0}
                  value={countUp.productsCount ?? 2000}
                  onChange={(val) =>
                    handleShopChange("countUp", {
                      ...countUp,
                      productsCount: val ?? 0,
                    })
                  }
                  className="rounded-xl"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="font-bold text-[12.5px] text-[var(--text-secondary)]">
                    عنوان المنتجات
                  </span>
                }
                style={{ marginBottom: 0 }}
              >
                <Input
                  size="large"
                  value={countUp.productsLabel ?? "منتج أصلي"}
                  onChange={(e) =>
                    handleShopChange("countUp", {
                      ...countUp,
                      productsLabel: e.target.value,
                    })
                  }
                  className="rounded-xl"
                />
              </Form.Item>
            </div>
          </Col>

          {/* Clients Count & Label */}
          <Col xs={24} md={8}>
            <div
              style={{
                background: "var(--bg-primary)",
                border: "1px solid var(--border-color)",
                borderRadius: "16px",
              }}
              className="p-4 flex flex-col gap-3"
            >
              <Form.Item
                label={
                  <span className="font-bold text-[12.5px] text-[var(--text-secondary)] flex items-center gap-1.5">
                    <UserOutlined />
                    <span>عدد الزبائن</span>
                  </span>
                }
                style={{ marginBottom: 8 }}
              >
                <InputNumber
                  size="large"
                  style={{ width: "100%" }}
                  min={0}
                  value={countUp.clientsCount ?? 3000}
                  onChange={(val) =>
                    handleShopChange("countUp", {
                      ...countUp,
                      clientsCount: val ?? 0,
                    })
                  }
                  className="rounded-xl"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="font-bold text-[12.5px] text-[var(--text-secondary)]">
                    عنوان الزبائن
                  </span>
                }
                style={{ marginBottom: 0 }}
              >
                <Input
                  size="large"
                  value={countUp.clientsLabel ?? "زبون ممنون"}
                  onChange={(e) =>
                    handleShopChange("countUp", {
                      ...countUp,
                      clientsLabel: e.target.value,
                    })
                  }
                  className="rounded-xl"
                />
              </Form.Item>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
}
