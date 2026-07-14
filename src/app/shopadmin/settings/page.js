"use client";
import React, { useState, useEffect, useCallback } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Row,
  Col,
  Typography,
  Tabs,
  Space,
  InputNumber,
  message,
  Switch,
  Divider,
  Spin,
} from "antd";
import {
  ShopOutlined,
  GlobalOutlined,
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
      const countUp = d.countUp && typeof d.countUp === 'object' ? d.countUp : {};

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

  const items = [
    {
      key: "1",
      label: (
        <Space>
          <ShopOutlined />
          معلومات المتجر
        </Space>
      ),
      children: (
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
            
            <Divider style={{ margin: "24px 0 16px 0" }}>إحصائيات المتجر (عداد الأرقام)</Divider>
            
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
                <Form.Item label="عدد المنتجات (مثال: 2000)" name="productsCount">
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
      label: (
        <Space>
          <GlobalOutlined />
          الشحن والطلبات
        </Space>
      ),
      children: (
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
      label: (
        <Space>
          <ShareAltOutlined />
          التواصل الاجتماعي
        </Space>
      ),
      children: (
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
    // {
    //   key: '4',
    //   label: <Space><LockOutlined />الحماية والأمان</Space>,
    //   children: (
    //     <Card bordered={false}>
    //       <Row gutter={24}>
    //         <Col xs={24} md={12}>
    //           <Title level={5}>تغيير كلمة المرور الخاصة بك</Title>
    //           <Form form={pwForm} layout="vertical" onFinish={handlePwChange}>
    //             <Form.Item label="كلمة المرور الحالية" name="currentPassword" rules={[{ required: true, message: 'مطلوب' }]}>
    //               <Input.Password size="large" />
    //             </Form.Item>
    //             <Form.Item label="كلمة المرور الجديدة" name="newPassword" rules={[{ required: true, message: 'مطلوب' }, { min: 6, message: '6 أحرف على الأقل' }]}>
    //               <Input.Password size="large" />
    //             </Form.Item>
    //             <Form.Item label="تأكيد كلمة المرور الجديدة" name="confirmPassword" rules={[{ required: true, message: 'مطلوب' }]}>
    //               <Input.Password size="large" />
    //             </Form.Item>
    //             <Button type="primary" htmlType="submit" loading={pwSaving} style={{ borderRadius: 8 }}>
    //               تغيير كلمة المرور
    //             </Button>
    //           </Form>
    //         </Col>
    //         <Col xs={24} md={12}>
    //           <Title level={5}>جلسات النشاط</Title>
    //           <Text type="secondary">أنت مسجل الدخول حالياً من جهاز Windows - بغداد، العراق.</Text>
    //           <Divider />
    //           <Button danger block>تسجيل الخروج من كافة الأجهزة</Button>
    //         </Col>
    //       </Row>
    //     </Card>
    //   ),
    // },
  ];

  return (
    <div
      style={{
        padding: isMobile ? "0 16px 32px 16px" : "0 0 32px 0",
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

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={items}
        type="card"
        className="settings-tabs"
      />

      <style jsx global>{`
        .settings-tabs .ant-tabs-nav::before {
          border-bottom: none !important;
        }
        .settings-tabs .ant-tabs-tab {
          border-radius: 12px 12px 0 0 !important;
          border: 1px solid var(--border-color) !important;
          border-bottom: 2px solid var(--accent-violet) !important;
          background: var(--bg-primary) !important;
          margin-left: 8px !important;
          transition: all 0.3s !important;
        }
        .settings-tabs .ant-tabs-tab-active {
          background: var(--accent-violet) !important;
          border-bottom: 2px solid var(--accent-violet) !important;
        }
        .settings-tabs .ant-tabs-tab-active .ant-tabs-tab-btn {
          color: var(--bg-primary) !important;
        }
        .ant-form-item-label label {
          font-weight: 600 !important;
          color: var(--text-secondary) !important;
        }
      `}</style>
    </div>
  );
};

export default SettingsPage;
