"use client";
import React from "react";
import { Form, InputNumber, Switch, Row, Col, Tag, Typography, Space } from "antd";
import {
  CarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  DollarOutlined,
} from "@ant-design/icons";

const { Text } = Typography;

export default function ShippingTab({ shopSettings, handleShopChange }) {
  if (!shopSettings) return null;

  const deliveryPrice = shopSettings.deliveryPrice ?? 5000;
  const acceptOrders = shopSettings.acceptOrders ?? true;

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-[var(--border-color)] pb-4">
        <h3 className="text-[17px] font-black text-[var(--text-primary)] flex items-center gap-2">
          <CarOutlined className="text-[var(--accent-violet)]" />
          <span>الشحن والطلبات</span>
        </h3>
        <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
          تحديد أسعار التوصيل وتفعيل أو إيقاف استلام الطلبات الشراء في المتجر
        </p>
      </div>

      <Form layout="vertical" className="w-full">
        <Row gutter={[24, 24]}>
          {/* Delivery Price */}
          <Col xs={24} md={12}>
            <div
              style={{
                background: "var(--bg-primary)",
                border: "1px solid var(--border-color)",
                borderRadius: "20px",
              }}
              className="p-5 flex flex-col gap-3 h-full"
            >
              <Form.Item
                label={
                  <span className="font-bold text-[13px] text-[var(--text-secondary)] flex items-center gap-1.5">
                    <DollarOutlined />
                    <span>سعر التوصيل الافتراضي (دينار عراقي)</span>
                  </span>
                }
                style={{ marginBottom: 0 }}
              >
                <Space.Compact style={{ width: "100%" }}>
                  <InputNumber
                    size="large"
                    style={{ width: "100%" }}
                    step={500}
                    min={0}
                    value={deliveryPrice}
                    onChange={(val) =>
                      handleShopChange("deliveryPrice", Number(val ?? 0))
                    }
                    formatter={(value) =>
                      `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    }
                    parser={(value) => value.replace(/,/g, "")}
                    className="rounded-xl"
                  />
                  <div
                    style={{
                      background: "var(--bg-secondary)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-secondary)",
                    }}
                    className="px-4 flex items-center justify-center font-bold text-[13px] rounded-l-xl select-none"
                  >
                    د.ع
                  </div>
                </Space.Compact>
              </Form.Item>
              <Text type="secondary" className="text-[11.5px] mt-1">
                السعر المطلوب للتوصيل لجميع المحافظات عند إتمام الطلب من قبل الزبون
              </Text>
            </div>
          </Col>

          {/* Accept Orders Toggle */}
          <Col xs={24} md={12}>
            <div
              style={{
                background: "var(--bg-primary)",
                border: "1px solid var(--border-color)",
                borderRadius: "20px",
              }}
              className="p-5 flex flex-col justify-between gap-4 h-full"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-[14px] font-black text-[var(--text-primary)]">
                    تفعيل استقبال الطلبات
                  </h4>
                  <p className="text-[11.5px] text-[var(--text-muted)] mt-1">
                    عند الإغلاق، لن يتمكن الزبائن من إتمام عملية الشراء في المتجر
                  </p>
                </div>

                <Switch
                  checked={acceptOrders}
                  onChange={(checked) => handleShopChange("acceptOrders", checked)}
                  checkedChildren="مفتوح"
                  unCheckedChildren="مغلق"
                />
              </div>

              <div className="mt-2">
                {acceptOrders ? (
                  <Tag
                    icon={<CheckCircleOutlined />}
                    color="success"
                    className="w-full text-center py-1.5 rounded-xl font-bold text-[12.5px]"
                  >
                    المتجر يعتمد استقبال الطلبات حالياً
                  </Tag>
                ) : (
                  <Tag
                    icon={<CloseCircleOutlined />}
                    color="error"
                    className="w-full text-center py-1.5 rounded-xl font-bold text-[12.5px]"
                  >
                    المتجر مغلق ومُعطل عن استلام الطلبات
                  </Tag>
                )}
              </div>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
}
