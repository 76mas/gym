"use client";
import React, { useState, useEffect, useCallback } from "react";
import {
  Card,
  Row,
  Col,
  Typography,
  Select,
  Button,
  Space,
  message,
  Tag,
  Divider,
  Avatar,
  Spin,
} from "antd";
import {
  SaveOutlined,
  ShoppingOutlined,
  AppstoreOutlined,
} from "@ant-design/icons";
import {
  getBanners,
  upsertBanner,
  getProductsForBanner,
  getCategoriesForBanner,
} from "./action";
import BannersLoading from "@/components/loadingpages/banners";

export const SaveIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m-1.785-9a3.25 3.25 0 0 1 2.298.952l2.035 2.035c.61.61.952 1.436.952 2.298v3.74a6.5 6.5 0 0 0-1.5-.71v-3.03c0-.464-.185-.91-.513-1.237l-2.035-2.035a1.75 1.75 0 0 0-.952-.49V7.25a2.25 2.25 0 0 1-2.25 2.25h-4.5A2.25 2.25 0 0 1 7 7.25V4.5H5.75c-.69 0-1.25.56-1.25 1.25v12.5c0 .69.56 1.25 1.25 1.25H6v-5.25A2.25 2.25 0 0 1 8.25 12h5.788a6.5 6.5 0 0 0-1.66 1.5H8.25a.75.75 0 0 0-.75.75v5.25h3.815a6.4 6.4 0 0 0 .71 1.5H5.75A2.75 2.75 0 0 1 3 18.25V5.75A2.75 2.75 0 0 1 5.75 3zM14.5 18a.5.5 0 0 0-.5.5v2a.5.5 0 0 0 1 0v-.55A3.5 3.5 0 0 0 17.5 21a3.5 3.5 0 0 0 2.675-1.243a.5.5 0 1 0-.764-.646A2.5 2.5 0 0 1 17.5 20a2.5 2.5 0 0 1-2-1h1a.5.5 0 0 0 0-1zm6-4a.5.5 0 0 0-.5.5v.55A3.5 3.5 0 0 0 17.5 14a3.5 3.5 0 0 0-2.837 1.45a.5.5 0 0 0 .81.586A2.5 2.5 0 0 1 17.5 15c.817 0 1.543.392 2 1h-1a.5.5 0 0 0 0 1h2a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 0-.5-.5m-12-6.75c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75V4.5h-6z"
    />
  </svg>
);
const { Title, Text } = Typography;

const bannerMeta = {
  FIRST: {
    title: "المنتجات المضافة حديثاً",
    description:
      'اختر المنتجات التي ستظهر في قسم "المضافة حديثاً" على الصفحة الرئيسية',
    mode: "products",
  },
  SECOND: {
    title: "الأكثر مبيعاً",
    description:
      'اختر المنتجات التي ستظهر في قسم "الأكثر مبيعاً" على الصفحة الرئيسية',
    mode: "products",
  },
  // THIRD: {
  //   title: 'بنر الفئات (4 فئات)',
  //   description: 'اختر الفئات لتظهر في قسم الفئات المميزة على الصفحة الرئيسية',
  //   mode: 'categories',
  // },
};

const BannersPage = () => {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(null); // banner type being saved
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // Local state for each banner type
  const [bannerItems, setBannerItems] = useState({
    FIRST: [],
    SECOND: [],
    THIRD: [],
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    const [bannersRes, productsRes, categoriesRes] = await Promise.all([
      getBanners(),
      getProductsForBanner(),
      getCategoriesForBanner(),
    ]);

    if (productsRes.success) setProducts(productsRes.data);
    if (categoriesRes.success) setCategories(categoriesRes.data);

    if (bannersRes.success) {
      const map = {};
      bannersRes.data.forEach((b) => {
        map[b.type] = Array.isArray(b.items) ? b.items : [];
      });
      setBannerItems((prev) => ({ ...prev, ...map }));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleSave = async (type) => {
    setSaving(type);
    const res = await upsertBanner({ type, items: bannerItems[type] });
    if (res.success) {
      message.success(res.message);
    } else {
      message.error(res.message);
    }
    setSaving(null);
  };

  if (loading) {
    return <BannersLoading />;
  }

  return (
    <div
      style={{
        padding: isMobile ? "0 16px 32px 16px" : "0 0 32px 0",
        direction: "rtl",
      }}
    >
      <div style={{ marginBottom: 24 }}>
        <Title
          level={2}
          style={{ margin: 0, fontSize: isMobile ? "1.4rem" : "1.8rem" }}
        >
          إدارة البنرات والصفحة الرئيسية
        </Title>
        <Text type="secondary">
          التحكم في الأقسام والمنتجات المعروضة في واجهة المتجر
        </Text>
      </div>

      <Row gutter={[24, 24]}>
        {Object.entries(bannerMeta).map(([type, meta]) => (
          <Col xs={24} md={12} key={type}>
            <Card
              variant={false}
              style={{
                borderRadius: 20,
                boxShadow: "var(--shadow-main)",
                border: "1px solid var(--border-color)",
                background: "var(--bg-card)",
                overflow: "hidden",
              }}
            >
              {/* Card Header: Icon/Image + Title & Description */}
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center border"
                  style={{
                    background: "var(--avatar-bg)",
                    borderColor: "var(--avatar-border)",
                  }}
                >
                  {type === "THIRD" ? (
                    <AppstoreOutlined
                      style={{ fontSize: 24, color: "var(--avatar-text)" }}
                    />
                  ) : (
                    <img
                      src="https://i.pinimg.com/736x/11/18/03/1118038ef2987cbd461bc922807b9a59.jpg"
                      alt=""
                      className="w-full h-full object-cover rounded-xl"
                    />
                  )}
                </div>
                <div className="flex-1 text-right">
                  <Title
                    level={4}
                    style={{
                      margin: "0 0 4px 0",
                      color: "var(--text-primary)",
                      fontWeight: 800,
                    }}
                  >
                    {meta.title}
                  </Title>
                  <Text
                    style={{
                      fontSize: 12,
                      color: "var(--text-muted)",
                      display: "block",
                      lineHeight: "1.4",
                    }}
                  >
                    {meta.description}
                  </Text>
                </div>
              </div>

              {/* Card Body: Selector & Tags */}
              <div className="mb-6">
                <Text
                  strong
                  style={{
                    display: "block",
                    marginBottom: 8,
                    color: "var(--text-primary)",
                    fontSize: 13,
                  }}
                >
                  {meta.mode === "products"
                    ? "اختيار المنتجات المرتبطة:"
                    : "اختيار الفئات المرتبطة:"}
                </Text>

                {meta.mode === "products" ? (
                  <Select
                    mode="multiple"
                    style={{ width: "100%" }}
                    placeholder="اختر المنتجات"
                    value={bannerItems[type]}
                    onChange={(val) =>
                      setBannerItems((prev) => ({ ...prev, [type]: val }))
                    }
                    size="large"
                    optionFilterProp="label"
                    options={products.map((p) => ({
                      value: p.id,
                      label: p.name,
                      labelNode: (
                        <Space>
                          <Avatar
                            src={p.productImages?.[0]?.image}
                            size="small"
                            shape="square"
                          />
                          {p.name}
                        </Space>
                      ),
                    }))}
                    optionRender={(option) => {
                      return option.data.labelNode || option.data.label;
                    }}
                  />
                ) : (
                  <Select
                    mode="multiple"
                    style={{ width: "100%" }}
                    placeholder="اختر الفئات (4 كحد أقصى)"
                    value={bannerItems[type]}
                    onChange={(val) => {
                      if (val.length > 4) {
                        message.warning("يمكن اختيار 4 فئات كحد أقصى");
                        return;
                      }
                      setBannerItems((prev) => ({ ...prev, [type]: val }));
                    }}
                    size="large"
                    options={categories.map((c) => ({
                      value: c.id,
                      label: c.name,
                    }))}
                  />
                )}

                {/* Selected Items visual list */}
                {bannerItems[type].length > 0 && (
                  <div
                    className="mt-4 p-3 rounded-2xl border"
                    style={{
                      background: "rgba(99, 102, 241, 0.02)",
                      borderColor: "var(--border-color)",
                    }}
                  >
                    <Text
                      type="secondary"
                      style={{
                        fontSize: 11,
                        display: "block",
                        marginBottom: 8,
                        color: "var(--text-muted)",
                      }}
                    >
                      العناصر المختارة حالياً:
                    </Text>
                    <Space wrap>
                      {bannerItems[type].map((id) => {
                        if (meta.mode === "products") {
                          const prod = products.find((p) => p.id === id);
                          return prod ? (
                            <Tag
                              key={id}
                              style={{
                                borderRadius: 8,
                                padding: "4px 12px",
                                background: "var(--bg-elevated)",
                                border: "1px solid var(--border-color)",
                                color: "var(--text-primary)",
                                fontSize: 12,
                                margin: 0,
                              }}
                            >
                              {prod.name}
                            </Tag>
                          ) : null;
                        } else {
                          const cat = categories.find((c) => c.id === id);
                          return cat ? (
                            <Tag
                              key={id}
                              style={{
                                borderRadius: 8,
                                padding: "4px 12px",
                                background: "var(--bg-elevated)",
                                border: "1px solid var(--border-color)",
                                color: "var(--text-primary)",
                                fontSize: 12,
                                margin: 0,
                              }}
                            >
                              {cat.name}
                            </Tag>
                          ) : null;
                        }
                      })}
                    </Space>
                  </div>
                )}
              </div>

              <Divider style={{ margin: "20px 0" }} />

              {/* Card Footer: Save Button */}
              <div className="flex justify-end">
                <Button
                  type="primary"
                  icon={<SaveIcon />}
                  size="large"
                  loading={saving === type}
                  onClick={() => handleSave(type)}
                  style={{
                    borderRadius: 12,
                    padding: "0 24px",
                    background:
                      "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)",
                    border: "none",
                    boxShadow: "0 4px 12px rgba(99, 102, 241, 0.2)",
                  }}
                  className="hover:scale-[1.02] active:scale-95 transition-all font-bold! text-[15px]!"
                >
                  حفظ التغييرات
                </Button>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <style jsx global>{`
        .ant-select-multiple .ant-select-selection-item {
          border-radius: 8px !important;
          background: var(--bg-elevated) !important;
          border: 1px solid var(--border-color) !important;
          color: var(--text-primary) !important;
        }
        .ant-select-multiple .ant-select-selection-item-content {
          color: var(--text-primary) !important;
        }
        .ant-select-multiple .ant-select-selection-item-remove {
          color: var(--text-secondary) !important;
        }
        .ant-select-multiple .ant-select-selection-item-remove:hover {
          color: var(--text-primary) !important;
        }
        .ant-select-dropdown {
          background-color: var(--bg-card) !important;
          border: 1px solid var(--border-color) !important;
          border-radius: 12px !important;
          padding: 6px !important;
        }
        .ant-select-item-option {
          border-radius: 8px !important;
          transition: all 0.2s ease !important;
          padding: 8px 12px !important;
        }
        .ant-select-item-option-content {
          color: var(--text-primary) !important;
        }
        .ant-select-item-option-selected:not(.ant-select-item-option-disabled) {
          background-color: var(--bg-elevated) !important;
        }
        .ant-select-item-option-active:not(.ant-select-item-option-disabled) {
          background-color: var(--bg-primary) !important;
        }
      `}</style>
    </div>
  );
};

export default BannersPage;
