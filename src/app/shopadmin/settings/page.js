"use client";
import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Form,
  Input,
  Button,
  Card,
  Row,
  Col,
  Typography,
  Space,
  InputNumber,
  message,
  Switch,
  Divider,
  Spin,
} from "antd";
import {
  ShopOutlined,
  ShareAltOutlined,
  LockOutlined,
  SaveOutlined,
  WhatsAppOutlined,
  InstagramOutlined,
  FacebookOutlined,
} from "@ant-design/icons";
import { getShopInfo, updateShopInfo, changeMyPassword } from "./action";
import ShopSettingsLoading from "@/components/loadingpages/shopsettings";
import { SaveIcon } from "../bannars/page";

const { Title, Text } = Typography;

const ShopIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
      <path d="M12.382 9.197a2.468 2.468 0 0 0 3.857-1.44a3 3 0 0 0 3.817.6a5.5 5.5 0 0 0 .1 3.218a.302.302 0 0 0 .6-.06a8.7 8.7 0 0 0 .1-3.807c1.109-1.33.57-3.058 0-4.567A5.4 5.4 0 0 0 18.747.433c-.869-.68-12.64-.44-15.019-.09a.34.34 0 1 0 .1.67c.64-.08 1.589-.14 2.668-.17a15 15 0 0 0-.87 3.787a10 10 0 0 1-3.377.28a5 5 0 0 0-.8.08a24 24 0 0 1 1.47-3.618a.31.31 0 0 0-.57-.21a13 13 0 0 0-1 2.059c-2.667 5.566 2.2 7.075 4.178 4.397c.63 1 .91 1.699 2.168 1.868a3.4 3.4 0 0 0 2.289-.56a3.2 3.2 0 0 0 1.089-1.158a3.7 3.7 0 0 0 1.309 1.429m5.816-7.995a4.37 4.37 0 0 1 1.699 2.239c.497.976.61 2.102.32 3.158a1.938 1.938 0 0 1-2.939.55c-1.159-1.38-.999-1.37-.949-1.68c.66 0 1.33-.08 1.999-.09a.34.34 0 1 0 0-.68l-1.999-.06a17.7 17.7 0 0 0-.61-3.646c.81 0 1.48.1 2 .16c.199.03.429.17.479.1zM14.98.992a23 23 0 0 0 .24 3.718l-3.627-.1c.1-1.244.1-2.494 0-3.737c1.209-.01 2.388.03 3.387.12M7.236.823h3.657c-.24 1.216-.37 2.45-.39 3.688a18.5 18.5 0 0 0-3.727-.1c.21-.83.46-3.587.46-3.587M4.817 7.099a2.09 2.09 0 0 1-2.468.89c-1-.38-1.13-1.31-1-2.339q.45-.045.9 0a10 10 0 0 0 3.348 0c-.02.56-.5.97-.78 1.45m4.557.89c-.77.54-1.999.68-2.478-.11a4.2 4.2 0 0 1-.37-2.409a25 25 0 0 1 4.057.14A3.18 3.18 0 0 1 9.374 7.99m2.069-2.359c1.299 0 2.288 0 3.997-.11c.18.83-.37 2.798-1.29 2.938a2.2 2.2 0 0 1-1.998-1.209a7.3 7.3 0 0 1-.71-1.579zM23.434 17.84a.86.86 0 0 0-.78-.46c-.27-2.128-.51-3.886-2.458-3.547c0-.939-.62-1.059-1.549-1.099c-2.908 0-3.577.05-4.077.9a2.21 2.21 0 0 0-2.378 1.838a6 6 0 0 0-.15 1.999a.34.34 0 0 0 .11.67h1.939c.05.379.13.919.2 1.638q-1.102-.024-2.199.08q-.196-.736-.49-1.439a.32.32 0 0 0-.37 0c-.25.17-.17.14.87 3.997c.05.428.196.838.43 1.2c.45.469 1.689.34 2.208.35q2.566.094 5.126-.08c.61-.05 2.059.279 2.459-.52c.463-1.111.799-2.271.999-3.458c.09-.59.48-1.359.11-2.068m-7.874-4.237q1.791.232 3.597.24a6 6 0 0 1-.09.65s-3.557.1-3.757 0s-.21-.09-.22-.18a.71.71 0 0 1 .47-.71m-2.878 3.798q.22-.727.53-1.42c.549-1.398.249-1.138 1.148-1.588a1 1 0 0 0 .6.87c.533.2 1.1.295 1.669.28c1.998.14 3.327.489 3.507-1q.167.01.33.05c.08 0 .73-.06 1.409 2.628a69 69 0 0 0-9.193.18m5.436.67q-.135.848-.14 1.708c-1.2-.09-1.5 0-2.548-.05l-.18-.62c-.49-1.099-.43-.909-.45-.999c1.35-.05 2.108-.07 3.318-.04m4.067 1.548c-.18.67-.29 1.36-.46 1.999c-.48 1.818 0 .91-1.999 1.099c-2.208.21-4.426.3-6.645.27l-.81-2.498q1.078.042 2.14.23q.224.93.629 1.798c.58.53.53-1.599.52-1.679q1.213.069 2.428 0c.06.55.08 1.73.61 1.56c.529-.17.27-.26.419-1.57a6.5 6.5 0 0 0 2.069-.19a.34.34 0 0 0 0-.679a4.7 4.7 0 0 1-1.999-.06c0-.57-.07-.14-.14-1.799q1.771.1 3.518.4q-.097.57-.28 1.12M5.717 15.912c.67 0 .59-1.739.06-1.739c-.91.01-.57 1.739-.06 1.739m2.408-3.667c.1.22.31 2.328.45 3.837s.679 1.319.839 0c0-.91.07-1.889.07-1.939a6.3 6.3 0 0 0-.41-2.518a.83.83 0 0 0-.43-.35a28 28 0 0 0-4.466-.12c-.26.07-.44.36-.16.6c.08.07 3.777.51 4.107.49m-4.727 3.837c.32.75.66.71 1 0c0-.46 0-.89.06-1v-.999c-.29-1.998-.19-1.828-.42-1.938a.3.3 0 0 0-.41.24a17 17 0 0 0-.27 2.997c-.04.15 0 .42.04.7" />
      <path d="M9.744 17.66c-.62 0-6.636-.33-7.715-.43a3.4 3.4 0 0 0-.55 0c-.18-7.464-.21-1.148-.23-8.723a.3.3 0 0 0-.599 0a66 66 0 0 0-.16 8.914c.06.51.22.79.71.87a79 79 0 0 0 8.544.05a.34.34 0 1 0 0-.68" />
    </g>
  </svg>
);

const SocialMediaIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 512 512"
  >
    <path d="M0 0h512v512H0z" fill="none" />
    <path
      fill="currentColor"
      d="M378 324a69.78 69.78 0 0 0-48.83 19.91L202 272.41a69.7 69.7 0 0 0 0-32.82l127.13-71.5A69.76 69.76 0 1 0 308.87 129l-130.13 73.2a70 70 0 1 0 0 107.56L308.87 383A70 70 0 1 0 378 324"
    />
  </svg>
);
const DeliveryIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="none">
      <path
        fill="currentColor"
        d="M7.506 15.265a.75.75 0 0 0 1.446-.4zm-1.43-7.99l.724-.2zM4.705 5.92l-.2.723zM3.2 4.725a.75.75 0 1 0-.402 1.445zm16.988 11a.75.75 0 1 0-.378-1.451zm-9.991 1.834c.31 1.12-.37 2.303-1.574 2.616L9 21.626c1.977-.513 3.185-2.502 2.643-4.467zm-1.574 2.616c-1.212.315-2.428-.389-2.74-1.519l-1.446.4c.54 1.955 2.594 3.082 4.563 2.57zm-2.74-1.519c-.31-1.12.37-2.303 1.574-2.616l-.377-1.45c-1.977.513-3.186 2.502-2.643 4.467zm1.574-2.616c1.212-.315 2.428.389 2.74 1.519l1.446-.4c-.54-1.955-2.594-3.082-4.563-2.57zm1.494-1.175L6.8 7.075l-1.446.4l2.152 7.79zM4.904 5.197l-1.703-.472l-.402 1.445l1.704.473zM6.8 7.075a2.71 2.71 0 0 0-1.896-1.878l-.4 1.446c.425.118.742.44.85.831zm4.31 11.01l9.079-2.36l-.378-1.451l-9.079 2.36z"
      />
      <path
        stroke="currentColor"
        strokeWidth="1.5"
        d="M9.565 8.73c-.485-1.755-.727-2.633-.315-3.324c.411-.692 1.316-.927 3.126-1.398l1.92-.498c1.81-.47 2.715-.706 3.428-.307c.713.4.956 1.277 1.44 3.033l.515 1.862c.485 1.755.728 2.633.316 3.325c-.412.691-1.317.927-3.127 1.397l-1.92.499c-1.81.47-2.715.705-3.428.306c-.713-.4-.955-1.277-1.44-3.032z"
        opacity=".5"
      />
    </g>
  </svg>
);

const SettingsPage = () => {
  const [shopForm] = Form.useForm();
  const [shippingForm] = Form.useForm();
  const [socialForm] = Form.useForm();
  const [pwForm] = Form.useForm();
  const [activeTab, setActiveTab] = useState("1");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pwSaving, setPwSaving] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ── Fetch shop info ──────────────────────────
  const fetchShopInfo = useCallback(async () => {
    setLoading(true);
    const res = await getShopInfo();
    if (res.success && res.data) {
      const d = res.data;
      const links = Array.isArray(d.soicalLinks) ? d.soicalLinks : [];
      const countUp =
        d.countUp && typeof d.countUp === "object" ? d.countUp : {};

      shopForm.setFieldsValue({
        storeName: d.name || "",
        storeDescription: d.description || "",
        storePhone: d.phoneNumbers || "",
        brandsCount: countUp.brandsCount ?? 200,
        brandsLabel: countUp.brandsLabel || "ماركة عالمية",
        productsCount: countUp.productsCount ?? 2000,
        productsLabel: countUp.productsLabel || "منتج أصلي",
        clientsCount: countUp.clientsCount ?? 3000,
        clientsLabel: countUp.clientsLabel || "زبون ممنون",
      });
      shippingForm.setFieldsValue({
        shippingFee: Number(d.deliveryPrice) || 5000,
        orderEnabled: d.acceptOrders ?? true,
      });
      socialForm.setFieldsValue({
        whatsapp: links[0] || "",
        instagram: links[1] || "",
        facebook: links[2] || "",
        tiktok: links[3] || "",
      });
    }
    setLoading(false);
  }, [shopForm, shippingForm, socialForm]);

  useEffect(() => {
    fetchShopInfo();
  }, [fetchShopInfo]);

  // ── Save shop info ───────────────────────────
  const saveShopInfo = async () => {
    setSaving(true);
    try {
      const shop = shopForm.getFieldsValue();
      const shipping = shippingForm.getFieldsValue();
      const social = socialForm.getFieldsValue();

      const soicalLinks = [
        social.whatsapp || "",
        social.instagram || "",
        social.facebook || "",
        social.tiktok || "",
      ];

      const countUp = {
        brandsCount: Number(shop.brandsCount) || 0,
        brandsLabel: shop.brandsLabel || "",
        productsCount: Number(shop.productsCount) || 0,
        productsLabel: shop.productsLabel || "",
        clientsCount: Number(shop.clientsCount) || 0,
        clientsLabel: shop.clientsLabel || "",
      };

      const res = await updateShopInfo({
        name: shop.storeName,
        description: shop.storeDescription,
        phoneNumbers: shop.storePhone,
        deliveryPrice: shipping.shippingFee,
        acceptOrders: shipping.orderEnabled,
        soicalLinks,
        countUp,
      });

      if (res.success) {
        message.success(res.message);
      } else {
        message.error(res.message);
      }
    } catch {
      message.error("حدث خطأ أثناء الحفظ");
    }
    setSaving(false);
  };

  // ── Change password ──────────────────────────
  const handlePwChange = async (values) => {
    if (values.newPassword !== values.confirmPassword) {
      message.error("كلمتا المرور غير متطابقتين");
      return;
    }
    setPwSaving(true);
    // Note: adminId should come from session – using 1 as placeholder
    // In production, read from your auth session/cookie
    const res = await changeMyPassword(1, {
      currentPassword: values.currentPassword,
      newPassword: values.newPassword,
    });
    if (res.success) {
      message.success(res.message);
      pwForm.resetFields();
    } else {
      message.error(res.message);
    }
    setPwSaving(false);
  };

  if (loading) {
    return <ShopSettingsLoading />;
  }

  const tabList = [
    {
      key: "1",
      title: "معلومات المتجر",
      icon: <ShopIcon />,
      content: (
        <Card variant={false}>
          <Form form={shopForm} layout="vertical">
            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item label="اسم المتجر" name="storeName">
                  <Input size="large" />
                </Form.Item>
                <Form.Item label="وصف المتجر (SEO)" name="storeDescription">
                  <Input.TextArea rows={4} />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="رقم هاتف المتجر الرسمي" name="storePhone">
                  <Input size="large" />
                </Form.Item>
              </Col>
            </Row>

            <Divider style={{ margin: "24px 0 16px 0" }}>
              إحصائيات المتجر (عداد الأرقام)
            </Divider>

            <Row gutter={24}>
              <Col xs={24} md={8}>
                <Form.Item label="عدد الماركات (مثال: 200)" name="brandsCount">
                  <InputNumber style={{ width: "100%" }} size="large" />
                </Form.Item>
                <Form.Item label="عنوان الماركات" name="brandsLabel">
                  <Input size="large" />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item
                  label="عدد المنتجات (مثال: 2000)"
                  name="productsCount"
                >
                  <InputNumber style={{ width: "100%" }} size="large" />
                </Form.Item>
                <Form.Item label="عنوان المنتجات" name="productsLabel">
                  <Input size="large" />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item label="عدد الزبائن (مثال: 3000)" name="clientsCount">
                  <InputNumber style={{ width: "100%" }} size="large" />
                </Form.Item>
                <Form.Item label="عنوان الزبائن" name="clientsLabel">
                  <Input size="large" />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Card>
      ),
    },
    {
      key: "2",
      title: "الشحن والطلبات",
      icon: <DeliveryIcon />,
      content: (
        <Card variant={false}>
          <Form form={shippingForm} layout="vertical">
            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item label="سعر التوصيل الافتراضي" name="shippingFee">
                  <InputNumber
                    style={{ width: "100%" }}
                    size="large"
                    addonAfter="د.ع"
                    formatter={(value) =>
                      `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    }
                    parser={(value) => value.replace(/,/g, "")}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="تفعيل استقبال الطلبات حالياً"
                  name="orderEnabled"
                  valuePropName="checked"
                >
                  <Switch checkedChildren="مفتوح" unCheckedChildren="مغلق" />
                </Form.Item>
                <Text type="secondary">
                  عند الإغلاق، لن يتمكن الزبائن من إتمام عملية الشراء في المتجر.
                </Text>
              </Col>
            </Row>
          </Form>
        </Card>
      ),
    },
    {
      key: "3",
      title: "التواصل الاجتماعي",
      icon: <SocialMediaIcon />,
      content: (
        <Card variant={false}>
          <Form form={socialForm} layout="vertical">
            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item label="رابط واتساب" name="whatsapp">
                  <Input
                    prefix={<WhatsAppOutlined style={{ color: "#25D366" }} />}
                    size="large"
                  />
                </Form.Item>
                <Form.Item label="رابط انستغرام" name="instagram">
                  <Input
                    prefix={<InstagramOutlined style={{ color: "#E1306C" }} />}
                    size="large"
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="رابط فيسبوك" name="facebook">
                  <Input
                    prefix={<FacebookOutlined style={{ color: "#1877F2" }} />}
                    size="large"
                  />
                </Form.Item>
                <Form.Item label="رابط تيك توك" name="tiktok">
                  <Input placeholder="https://tiktok.com/@store" size="large" />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Card>
      ),
    },
  ];

  return (
    <div
      style={{
        padding: "0 0 32px 0",
        direction: "rtl",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
          gap: 16,
        }}
      >
        <div>
          <Title
            level={2}
            style={{ margin: 0, fontSize: isMobile ? "1.5rem" : "1.8rem" }}
          >
            الإعدادات
          </Title>
          <Text type="secondary">
            تخصيص معلومات المتجر، الشحن، وروابط التواصل
          </Text>
        </div>
        <Button
          type="primary"
          icon={<SaveIcon />}
          loading={saving}
          onClick={saveShopInfo}
          style={{
            borderRadius: 10,
            height: 45,
            padding: isMobile ? "0 16px" : "0 24px",
            width: "auto",
          }}
          block={false}
          className="text-[15px]! font-bold!"
        >
          {isMobile ? "حفظ" : "حفظ التغييرات"}
        </Button>
      </div>

      {/* Card-Style Tab Switcher with Framer Motion Effect */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "24px",
          gap: "10px",
        }}
        className="w-full select-none overflow-x-auto pb-1"
      >
        {tabList.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative px-5 py-2.5 rounded-xl flex items-center justify-center gap-2.5 cursor-pointer border transition-all duration-300 font-extrabold text-[14px] ${
                isActive
                  ? "text-[var(--accent-text-solid)] border-none shadow-md"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-elevated)]"
              }`}
              style={{ outline: "none" }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeSettingsTab"
                  style={{ background: "var(--accent-violet)" }}
                  className="absolute inset-0 rounded-xl z-0"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {tab.icon}
                <span>{tab.title}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Panes (all kept mounted in DOM with display toggle) */}
      <div className="tab-contents">
        {tabList.map((tab) => (
          <div
            key={tab.key}
            style={{ display: activeTab === tab.key ? "block" : "none" }}
          >
            {tab.content}
          </div>
        ))}
      </div>

      <style jsx global>{`
        .ant-form-item-label label {
          font-weight: 600 !important;
          color: var(--text-secondary) !important;
        }
      `}</style>
    </div>
  );
};

export default SettingsPage;
