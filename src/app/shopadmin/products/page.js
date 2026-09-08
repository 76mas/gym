"use client";
import React, { useState, useEffect, useTransition, useCallback } from "react";
import {
  Table,
  Button,
  Input,
  Select,
  Space,
  Tag,
  Typography,
  Card,
  Row,
  Col,
  message,
  Image,
  Pagination,
} from "antd";
import {
  PlusOutlined,
  SearchOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";

const EditIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125"
    />
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
    />
  </svg>
);
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategoriesList,
} from "./action";
import ProductsLoading from "@/components/loadingpages/products";
import ConfirmModal from "@/components/ConfirmModal";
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
  const [deleteTarget, setDeleteTarget] = useState(null); // { id, name }

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ─── جلب المنتجات فقط مع الباجنيشن ───────────────────────
  const fetchProductsData = useCallback(
    async (search, catId, page = 1, limit = 10, isInitial = false) => {
      if (isInitial) {
        setInitialLoading(true);
      } else {
        setLoading(true);
      }
      const res = await getProducts(search, catId, page, limit);
      if (res.success) {
        setProducts(res.data.map((p) => ({ ...p, key: p.id })));
        setTotalCount(res.totalCount ?? 0);
        setCurrentPage(res.page ?? page);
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
      getProducts("", "ALL", 1, pageSize),
      getCategoriesList(),
    ]);
    if (pRes.success) {
      setProducts(pRes.data.map((p) => ({ ...p, key: p.id })));
      setTotalCount(pRes.totalCount ?? 0);
      setCurrentPage(1);
    }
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
        fetchProductsData(searchText, categoryFilter, editing ? currentPage : 1, pageSize);
      } else {
        message.error(res.message);
      }
    });
  };

  // ─── حذف ─────────────────────────────────────────────────
  const confirmDelete = () => {
    if (!deleteTarget) return;
    startTransition(async () => {
      const res = await deleteProduct(deleteTarget.id);
      if (res.success) {
        message.success(res.message);
        const newPage = products.length === 1 && currentPage > 1 ? currentPage - 1 : currentPage;
        setCurrentPage(newPage);
        fetchProductsData(searchText, categoryFilter, newPage, pageSize);
      } else message.error(res.message);
      setDeleteTarget(null);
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
      width: 200,
      render: (_, r) => (
        <div className="flex items-center justify-center gap-1.5">
          {/* Edit Button */}
          <button
            onClick={() => openEdit(r)}
            className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-[var(--accent-violet)] hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
          >
            <span className="w-[16px] h-[16px] group-hover:w-[30px] group-hover:mt-[5px] group-hover:rotate-[180deg] group-hover:text-[var(--accent-text-solid)] transition-all duration-300 group-hover:translate-y-[11px] flex items-center justify-center flex-shrink-0">
              <EditIcon />
            </span>
            <span className="absolute -top-5 text-[11px] font-black group-hover:text-[var(--accent-text-solid)] text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
              تعديل
            </span>
          </button>

          {/* Delete Button */}
          <button
            onClick={() => setDeleteTarget({ id: r.id, name: r.name })}
            className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-red-500 hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
          >
            <span className="w-[16px] group-hover:rotate-[360deg] h-[16px] group-hover:w-[30px] group-hover:mt-[10px] flex justify-center items-center text-red-600 group-hover:text-white transition-all duration-300 group-hover:translate-y-[11px] flex-shrink-0">
              <TrashIcon />
            </span>
            <span className="absolute -top-5 text-[11px] font-black text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
              حذف
            </span>
          </button>
        </div>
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
              setCurrentPage(1);
              fetchProductsData("", categoryFilter, 1, pageSize);
            }
          }}
          onPressEnter={() => {
            setCurrentPage(1);
            fetchProductsData(searchText, categoryFilter, 1, pageSize);
          }}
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
            setCurrentPage(1);
            fetchProductsData(searchText, val, 1, pageSize);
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
          <>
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
                        <div className="flex items-center gap-1.5">
                          {/* Edit Button */}
                          <button
                            onClick={() => openEdit(r)}
                            className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-[var(--accent-violet)] hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
                          >
                            <span className="w-[16px] h-[16px] group-hover:w-[30px] group-hover:mt-[5px] group-hover:rotate-[180deg] group-hover:text-[var(--accent-text-solid)] transition-all duration-300 group-hover:translate-y-[11px] flex items-center justify-center flex-shrink-0">
                              <EditIcon />
                            </span>
                            <span className="absolute -top-5 text-[11px] font-black group-hover:text-[var(--accent-text-solid)] text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
                              تعديل
                            </span>
                          </button>

                          {/* Delete Button */}
                          <button
                            onClick={() =>
                              setDeleteTarget({ id: r.id, name: r.name })
                            }
                            className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-red-500 hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
                          >
                            <span className="w-[16px] group-hover:rotate-[360deg] h-[16px] group-hover:w-[30px] group-hover:mt-[10px] flex justify-center items-center text-red-600 group-hover:text-white transition-all duration-300 group-hover:translate-y-[11px] flex-shrink-0">
                              <TrashIcon />
                            </span>
                            <span className="absolute -top-5 text-[11px] font-black text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
                              حذف
                            </span>
                          </button>
                        </div>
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

          {products.length > 0 && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: 20,
                direction: "rtl",
              }}
            >
              <Pagination
                current={currentPage}
                pageSize={pageSize}
                total={totalCount}
                showSizeChanger={false}
                onChange={(page, size) => {
                  setCurrentPage(page);
                  setPageSize(size);
                  fetchProductsData(searchText, categoryFilter, page, size);
                }}
              />
            </div>
          )}
        </>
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
              pagination={{
                current: currentPage,
                pageSize: pageSize,
                total: totalCount,
                showSizeChanger: true,
                pageSizeOptions: ["10", "20", "50", "100"],
                showTotal: (total, range) =>
                  `عرض ${range[0]}-${range[1]} من أصل ${total} منتج`,
                onChange: (page, size) => {
                  const targetPage = size !== pageSize ? 1 : page;
                  setCurrentPage(targetPage);
                  setPageSize(size);
                  fetchProductsData(searchText, categoryFilter, targetPage, size);
                },
              }}
              locale={{
                emptyText: () => (
                  <div
                    style={{
                      gridColumn: "1 / -1",

                      borderRadius: "22px",
                      minHeight: "350px",
                      padding: "48px",
                      textAlign: "center",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "flex-start",
                    }}
                    className="overflow-hidden relative animate-fadeIn"
                  >
                    <div
                      style={{
                        marginTop: "20px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "8px",
                        zIndex: 2,
                      }}
                    >
                      <h3
                        style={{
                          color: "var(--text-primary)",
                          fontSize: "19px",
                          fontWeight: "400",
                          margin: 0,
                        }}
                      >
                        لا توجد منتجات تطابق بحثك
                      </h3>
                    </div>

                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -40%)",
                        zIndex: 1,
                        pointerEvents: "none",
                      }}
                    >
                      <img
                        src="https://3mh43jqkxu.ucarecd.net/16fe3c0e-4a97-4a8c-b616-b9bf1311149c/-/preview/562x1000/"
                        alt="No plans found"
                        style={{
                          width: "300px",
                        }}
                        className=" opacity-25"
                      />
                    </div>
                  </div>
                ),
              }}
            />
          </Card>
        )}
      </div>

      {/* Confirm Delete Modal */}
      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        loading={isPending}
        title="تأكيد حذف المنتج"
        description={`هل أنت متأكد من حذف منتج "${deleteTarget?.name}"؟ لا يمكن التراجع عن هذا الإجراء.`}
      />
    </div>
  );
};

export default ProductPage;
