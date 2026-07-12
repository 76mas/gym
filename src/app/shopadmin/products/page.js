"use client";
import React, { useState, useEffect, useTransition } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  Space,
  Tag,
  Typography,
  Card,
  Row,
  Col,
  message,
  Tooltip,
  Popconfirm,
  Image,
  Upload,
  ColorPicker,
  Spin,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  LoadingOutlined,
  MinusCircleOutlined,
  SearchOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategoriesList,
} from "./action";
import ProductsLoading from "@/components/loadingpages/products";
// import LoadingOutlined from '@ant-design/icons';

import ProductsForm from "./productsForm";

const { Title, Text } = Typography;

const AddprodctIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="none">
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="m11 12l8.073-4.625M11 12L6.963 9.688M11 12v2.281m8.073-6.906a3.17 3.17 0 0 0-1.165-1.156L15.25 4.696m3.823 2.679c.275.472.427 1.015.427 1.58v1.608M2.926 7.374a3.14 3.14 0 0 0-.426 1.58v6.09c0 1.13.607 2.172 1.592 2.736l5.316 3.046A3.2 3.2 0 0 0 11 21.25M2.926 7.375a3.17 3.17 0 0 1 1.166-1.156l5.316-3.046a3.2 3.2 0 0 1 3.184 0l2.658 1.523M2.926 7.375l4.037 2.313m0 0l8.287-4.992"
      />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M17.5 23a5.5 5.5 0 1 0 0-11a5.5 5.5 0 0 0 0 11m0-8.993a.5.5 0 0 1 .5.5V17h2.493a.5.5 0 1 1 0 1H18v2.493a.5.5 0 1 1-1 0V18h-2.493a.5.5 0 1 1 0-1H17v-2.493a.5.5 0 0 1 .5-.5"
        clipRule="evenodd"
      />
    </g>
  </svg>
);

// ─── الصفحة الرئيسية ─────────────────────────────────────
const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [view, setView] = useState("list"); // "list" | "form"
  const [editing, setEditing] = useState(null);
  const [isPending, startTransition] = useTransition();

  const [isMobile, setIsMobile] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ─── جلب المنتجات فقط ───────────────────────────────────
  const fetchProductsData = useCallback(
    async (search, catId, isInitial = false) => {
      if (isInitial) {
        setInitialLoading(true);
      } else {
        setLoading(true);
      }
      const res = await getProducts(search, catId);
      if (res.success) {
        setProducts(res.data.map((p) => ({ ...p, key: p.id })));
      } else {
        message.error(res.message || "فشل جلب المنتجات");
      }
      setInitialLoading(false);
      setLoading(false);
    },
    []
  );

  // ─── جلب كل البيانات لأول مرة ───────────────────────────
  const fetchAll = async () => {
    setInitialLoading(true);
    const [pRes, cRes] = await Promise.all([
      getProducts("", "ALL"),
      getCategoriesList(),
    ]);
    if (pRes.success) setProducts(pRes.data.map((p) => ({ ...p, key: p.id })));
    if (cRes.success) setCategories(cRes.data);
    setInitialLoading(false);
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  // ─── فتح فورم الإضافة ───────────────────────────────────
  const openAdd = () => {
    setEditing(null);
    setView("form");
  };

  // ─── فتح فورم التعديل ───────────────────────────────────
  const openEdit = (record) => {
    setEditing(record);
    setView("form");
  };

  const handleCancel = () => {
    setView("list");
    setEditing(null);
  };

  // ─── حفظ ─────────────────────────────────────────────────
  const onFinish = (values, removedImageIds) => {
    startTransition(async () => {
      // استخراج روابط الصور الجديدة
      const newImageUrls = (values.images ?? []).map((f) => f.url);

      // تنسيق الـ flavors (ColorPicker يُرجع object)
      const flavors = (values.flavors ?? []).map((f) => ({
        name: f.name,
        color:
          typeof f.color === "string"
            ? f.color
            : (f.color?.toHexString?.() ?? f.color),
      }));

      let res;
      if (editing) {
        res = await updateProduct(editing.id, {
          ...values,
          flavors,
          newImages: newImageUrls,
          removedImageIds,
        });
      } else {
        res = await createProduct({
          ...values,
          flavors,
          images: newImageUrls,
        });
      }

      if (res.success) {
        message.success(res.message);
        handleCancel();
        fetchProductsData(searchText, categoryFilter);
      } else {
        message.error(res.message);
      }
    });
  };

  // ─── حذف ─────────────────────────────────────────────────
  const handleDelete = (id) => {
    startTransition(async () => {
      const res = await deleteProduct(id);
      if (res.success) {
        message.success(res.message);
        fetchProductsData(searchText, categoryFilter);
      } else message.error(res.message);
    });
  };

  // ─── أعمدة الجدول ────────────────────────────────────────
  const columns = [
    {
      title: "المنتج",
      key: "name",
      render: (_, r) => (
        <Space>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 8,
              overflow: "hidden",
              background: "#f5f5f5",
              flexShrink: 0,
            }}
          >
            {r.productImages?.[0]?.image ? (
              <Image
                src={r.productImages[0].image}
                alt={r.name}
                width={44}
                height={44}
                style={{ objectFit: "cover" }}
                preview={false}
              />
            ) : (
              <div
                style={{
                  width: 44,
                  height: 44,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ccc",
                }}
              >
                <PlusOutlined />
              </div>
            )}
          </div>
          <div>
            <Text strong style={{ display: "block" }}>
              {r.name}
            </Text>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {r.description?.slice(0, 40)}
              {r.description?.length > 40 ? "..." : ""}
            </Text>
          </div>
        </Space>
      ),
    },
    {
      title: "الفئة",
      key: "category",
      render: (_, r) =>
        r.category ? (
          <Tag color="blue">{r.category.name}</Tag>
        ) : (
          <Text type="secondary">—</Text>
        ),
    },
    {
      title: "السعر",
      key: "price",
      render: (_, r) => (
        <Space orientation="vertical" size={0}>
          <Text strong>{Number(r.endPrice).toLocaleString()} د.ع</Text>
          {Number(r.price) !== Number(r.endPrice) && (
            <Text delete type="secondary" style={{ fontSize: 12 }}>
              {Number(r.price).toLocaleString()} د.ع
            </Text>
          )}
        </Space>
      ),
    },
    {
      title: "المخزون",
      dataIndex: "stock",
      key: "stock",
      render: (s) => (
        <Text type={s < 10 ? "danger" : "success"} strong>
          {s} قطعة
        </Text>
      ),
    },
    {
      title: "الحالة",
      dataIndex: "isAvailable",
      key: "isAvailable",
      render: (a) => (
        <Tag color={a ? "green" : "red"}>{a ? "متوفر" : "غير متوفر"}</Tag>
      ),
    },
    {
      title: "الإجراءات",
      key: "action",
      render: (_, r) => (
        <Space>
          <Tooltip title="تعديل">
            <Button
              type="text"
              icon={<EditOutlined style={{ color: "#1677ff" }} />}
              onClick={() => openEdit(r)}
            />
          </Tooltip>
          <Popconfirm
            title="حذف المنتج"
            description={`هل أنت متأكد من حذف "${r.name}"؟`}
            onConfirm={() => handleDelete(r.id)}
            okText="نعم، احذف"
            cancelText="إلغاء"
            okButtonProps={{ danger: true }}
            placement="topLeft"
          >
            <Tooltip title="حذف">
              <Button
                type="text"
                icon={<DeleteOutlined style={{ color: "#ff4d4f" }} />}
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (initialLoading) {
    return <ProductsLoading />;
  }

  if (view === "form") {
    return (
      <ProductsForm
        editing={editing}
        categories={categories}
        onCancel={handleCancel}
        onFinish={onFinish}
        isPending={isPending}
      />
    );
  }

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
            المنتجات
          </Title>
          <Text type="secondary">إدارة منتجات المتجر وتحديث تفاصيلها</Text>
        </div>
        <Button
          type="primary"
          icon={<AddprodctIcon />}
          onClick={openAdd}
          style={{
            borderRadius: 10,
            height: 45,
            padding: isMobile ? "0 16px" : "0 24px",
            width: "auto",
          }}
          block={false}
          className="font-bold! text-[15px]!"
        >
          {isMobile ? "إضافة" : "إضافة منتج جديد"}
        </Button>
      </div>

      {/* Search and Filter Row */}
      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 24,
          flexDirection: isMobile ? "column" : "row",
        }}
      >
        <Input
          placeholder="ابحث باسم المنتج، أو الوصف واضغط Enter..."
          value={searchText}
          onChange={(e) => {
            const val = e.target.value;
            setSearchText(val);
            if (!val) {
              fetchProductsData("", categoryFilter);
            }
          }}
          onPressEnter={() => fetchProductsData(searchText, categoryFilter)}
          allowClear
          prefix={
            <SearchOutlined
              style={{ color: "var(--text-secondary)", marginLeft: 6 }}
            />
          }
          style={{
            flex: 1,
            borderRadius: 10,
            height: 40,
            border: "1px solid var(--border-color)",
            background: "var(--bg-glass)",
            color: "var(--text-primary)",
          }}
        />

        <Select
          value={categoryFilter}
          onChange={(val) => {
            setCategoryFilter(val);
            fetchProductsData(searchText, val);
          }}
          style={{ width: isMobile ? "100%" : 180, height: 40 }}
          className="category-filter-select"
          options={[
            { value: "ALL", label: "كل الفئات" },
            ...categories.map((c) => ({ value: c.id, label: c.name })),
          ]}
        />
      </div>

      {/* Products List */}
      <div>
        {isMobile ? (
          <Row gutter={[16, 16]}>
            {products.map((r) => (
              <Col xs={24} key={r.id}>
                <Card
                  variant="borderless"
                  style={{
                    borderRadius: 16,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  }}
                  bodyStyle={{ padding: "12px" }}
                >
                  <div style={{ display: "flex", gap: 12 }}>
                    <div
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: 12,
                        overflow: "hidden",
                        background: "#f5f5f5",
                        flexShrink: 0,
                      }}
                    >
                      {r.productImages?.[0]?.image ? (
                        <Image
                          src={r.productImages[0].image}
                          alt={r.name}
                          width={80}
                          height={80}
                          style={{ objectFit: "cover" }}
                          preview={false}
                        />
                      ) : (
                        <div
                          style={{
                            width: 80,
                            height: 80,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#ccc",
                          }}
                        >
                          <ShoppingOutlined style={{ fontSize: 24 }} />
                        </div>
                      )}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                        }}
                      >
                        <div>
                          <Text
                            strong
                            style={{ fontSize: 15, display: "block" }}
                          >
                            {r.name}
                          </Text>
                          {r.category && (
                            <Tag
                              color="blue"
                              style={{ marginTop: 4, borderRadius: 4 }}
                            >
                              {r.category.name}
                            </Tag>
                          )}
                        </div>
                        <div style={{ textAlign: "left" }}>
                          <Text
                            strong
                            style={{
                              color: "var(--accent-violet)",
                              display: "block",
                            }}
                          >
                            {Number(r.endPrice).toLocaleString()} د.ع
                          </Text>
                          {Number(r.price) !== Number(r.endPrice) && (
                            <Text
                              delete
                              type="secondary"
                              style={{ fontSize: 11 }}
                            >
                              {Number(r.price).toLocaleString()} د.ع
                            </Text>
                          )}
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginTop: 12,
                        }}
                      >
                        <Space>
                          <Tag
                            color={r.stock < 10 ? "red" : "green"}
                            style={{ borderRadius: 4 }}
                          >
                            {r.stock} قطعة
                          </Tag>
                          <Tag
                            color={r.isAvailable ? "cyan" : "default"}
                            style={{ borderRadius: 4 }}
                          >
                            {r.isAvailable ? "متوفر" : "غير متوفر"}
                          </Tag>
                        </Space>
                        <Space size={4}>
                          <Button
                            type="text"
                            size="small"
                            icon={<EditOutlined style={{ color: "#1677ff" }} />}
                            onClick={() => openEdit(r)}
                            style={{ background: "#f0f7ff" }}
                          />
                          <Popconfirm
                            title="حذف المنتج"
                            onConfirm={() => handleDelete(r.id)}
                            okText="حذف"
                            cancelText="إلغاء"
                            okButtonProps={{ danger: true }}
                          >
                            <Button
                              type="text"
                              size="small"
                              icon={
                                <DeleteOutlined style={{ color: "#ff4d4f" }} />
                              }
                              style={{ background: "#fff1f0" }}
                            />
                          </Popconfirm>
                        </Space>
                      </div>
                    </div>
                  </div>
                </Card>
              </Col>
            ))}
            {products.length === 0 && (
              <Col span={24}>
                <Card
                  variant="borderless"
                  style={{ textAlign: "center", padding: 40, borderRadius: 16 }}
                >
                  <Text type="secondary">
                    لا توجد منتجات تطابق معايير التصفية
                  </Text>
                </Card>
              </Col>
            )}
          </Row>
        ) : (
          <Card
            variant="borderless"
            style={{
              borderRadius: 16,
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
            }}
          >
            <Table
              loading={loading}
              columns={columns}
              dataSource={products}
              pagination={{ pageSize: 10 }}
              locale={{ emptyText: "لا توجد منتجات تطابق معايير التصفية" }}
            />
          </Card>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
