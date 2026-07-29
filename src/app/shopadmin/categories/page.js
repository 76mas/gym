"use client";
import React, { useState, useEffect, useTransition } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Space,
  Typography,
  Card,
  Row,
  Col,
  message,
  Tag,
} from "antd";
import { PlusOutlined, AppstoreOutlined } from "@ant-design/icons";
import ConfirmModal from "@/components/ConfirmModal";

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
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "./action";
import CategoriesLoading from "@/components/loadingpages/categories";

const { Title, Text } = Typography;

const categoryImages = [
  "https://i.pinimg.com/736x/f0/ce/23/f0ce23f35aa5d9c783e671639d9ec56b.jpg",
  "https://i.pinimg.com/1200x/bf/9c/41/bf9c418920f53189bf459dfc56a95aae.jpg",
  "https://i.pinimg.com/736x/22/bf/07/22bf07b2234d277ccbab38f0d899ae0a.jpg",
  "https://i.pinimg.com/1200x/b8/52/ab/b852abb8eced0357f32df37465aa0108.jpg",
  "https://i.pinimg.com/736x/56/23/7f/56237f72190e6cad45ee502ecd07d3a4.jpg",
];

const AddCategoryIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 80 80"
  >
    <path d="M0 0h80v80H0z" fill="none" />
    <g fill="none">
      <path
        fill="currentColor"
        fillOpacity=".25"
        fillRule="evenodd"
        d="M10 16a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6zm6-2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V16a2 2 0 0 0-2-2zm26 2a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H48a6 6 0 0 1-6-6zm6-2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V16a2 2 0 0 0-2-2zM16 42a6 6 0 0 0-6 6v16a6 6 0 0 0 6 6h16a6 6 0 0 0 6-6V48a6 6 0 0 0-6-6zm-2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z"
        clipRule="evenodd"
      />
      <path
        fill="currentColor"
        fillOpacity=".25"
        d="M41.871 56a2 2 0 0 1 2-2h10V44a2 2 0 1 1 4 0v10h10a2 2 0 1 1 0 4h-10v10a2 2 0 1 1-4 0V58h-10a2 2 0 0 1-2-2"
      />
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 16a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6zm6-2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V16a2 2 0 0 0-2-2zm26 2a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H48a6 6 0 0 1-6-6zm6-2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V16a2 2 0 0 0-2-2zM16 42a6 6 0 0 0-6 6v16a6 6 0 0 0 6 6h16a6 6 0 0 0 6-6V48a6 6 0 0 0-6-6zm-2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z"
        clipRule="evenodd"
      />
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M41.871 56a2 2 0 0 1 2-2h10V44a2 2 0 1 1 4 0v10h10a2 2 0 1 1 0 4h-10v10a2 2 0 1 1-4 0V58h-10a2 2 0 0 1-2-2"
      />
    </g>
  </svg>
);

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null); // null = add mode
  const [isPending, startTransition] = useTransition();
  const [form] = Form.useForm();
  const [isMobile, setIsMobile] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null); // { id, name }

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ─── جلب البيانات ───────────────────────────────────────
  const fetchCategories = async () => {
    setLoading(true);
    const res = await getCategories();
    if (res.success) {
      setCategories(
        res.data.map((c) => ({
          key: c.id,
          id: c.id,
          name: c.name,
          productCount: c._count?.products ?? 0,
          createdAt: new Date(c.createdAt).toLocaleDateString("ar-IQ"),
        }))
      );
    } else {
      message.error(res.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // ─── فتح المودال ─────────────────────────────────────────
  const openAdd = () => {
    setEditingCategory(null);
    form.resetFields();
    setModalOpen(true);
  };

  const openEdit = (record) => {
    setEditingCategory(record);
    form.setFieldsValue({ name: record.name });
    setModalOpen(true);
  };

  const handleCancel = () => {
    setModalOpen(false);
    form.resetFields();
    setEditingCategory(null);
  };

  // ─── حفظ (إضافة أو تعديل) ────────────────────────────────
  const onFinish = (values) => {
    startTransition(async () => {
      let res;
      if (editingCategory) {
        res = await updateCategory(editingCategory.id, values);
      } else {
        res = await createCategory(values);
      }

      if (res.success) {
        message.success(res.message);
        setModalOpen(false);
        form.resetFields();
        setEditingCategory(null);
        fetchCategories();
      } else {
        message.error(res.message);
      }
    });
  };

  // ─── حذف ─────────────────────────────────────────────────
  const confirmDelete = () => {
    if (!deleteTarget) return;
    startTransition(async () => {
      const res = await deleteCategory(deleteTarget.id);
      if (res.success) {
        message.success(res.message);
        fetchCategories();
      } else {
        message.error(res.message);
      }
      setDeleteTarget(null);
    });
  };

  // ─── أعمدة الجدول ────────────────────────────────────────
  const columns = [
    {
      title: "اسم الفئة",
      dataIndex: "name",
      key: "name",
      render: (text, record, index) => (
        <Space>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "var(--avatar-bg)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            className="rounded-xl overflow-hidden"
          >
            <img src={categoryImages[index % categoryImages.length]} alt="" />
          </div>
          <Text strong>{text}</Text>
        </Space>
      ),
    },
    {
      title: "عدد المنتجات",
      dataIndex: "productCount",
      key: "productCount",
      render: (count) => (
        <Tag color="purple" style={{ borderRadius: 6, padding: "0 12px" }}>
          {count} منتج
        </Tag>
      ),
    },
    {
      title: "تاريخ الإنشاء",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => <Text type="secondary">{date}</Text>,
    },
    {
      title: "الإجراءات",
      key: "action",
      width: 200,
      render: (_, record) => (
        <div className="flex items-center justify-center gap-1.5">
          {/* Edit Button */}
          <button
            onClick={() => openEdit(record)}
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
              setDeleteTarget({ id: record.id, name: record.name })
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
      ),
    },
  ];

  if (loading) {
    return <CategoriesLoading />;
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
            الفئات
          </Title>
          <Text type="secondary">إدارة فئات المنتجات وتنظيمها</Text>
        </div>
        <Button
          type="primary"
          icon={<AddCategoryIcon />}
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
          {isMobile ? "إضافة" : "إضافة فئة جديدة"}
        </Button>
      </div>

      {/* Categories List */}
      <div>
        {isMobile ? (
          <Row gutter={[16, 16]}>
            {categories.map((c, index) => (
              <Col xs={24} key={c.id}>
                <Card
                  variant="borderless"
                  style={{
                    borderRadius: 16,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  }}
                  bodyStyle={{ padding: "16px" }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Space size={12}>
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 10,
                          background: "var(--avatar-bg)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                        className="rounded-xl overflow-hidden"
                      >
                        <img
                          src={categoryImages[index % categoryImages.length]}
                          alt=""
                        />
                      </div>
                      <div>
                        <Text strong style={{ fontSize: 16, display: "block" }}>
                          {c.name}
                        </Text>
                        <Tag
                          color="purple"
                          style={{ marginTop: 4, borderRadius: 4 }}
                        >
                          {c.productCount} منتج
                        </Tag>
                      </div>
                    </Space>

                    <div className="flex items-center gap-1.5">
                      {/* Edit Button */}
                      <button
                        onClick={() => openEdit(c)}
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
                          setDeleteTarget({ id: c.id, name: c.name })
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
                </Card>
              </Col>
            ))}
            {categories.length === 0 && (
              <Col span={24}>
                <Card
                  variant="borderless"
                  style={{ textAlign: "center", padding: 40, borderRadius: 16 }}
                >
                  <Text type="secondary">لا توجد فئات حالياً</Text>
                </Card>
              </Col>
            )}
          </Row>
        ) : (
          <Card
            variant={false}
            style={{
              borderRadius: 16,
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
            }}
          >
            <Table
              columns={columns}
              dataSource={categories}
              pagination={{ pageSize: 10 }}
            />
          </Card>
        )}
      </div>

      {/* Add / Edit Modal */}
      <Modal
        title={
          <Title level={4} style={{ margin: 0 }}>
            {editingCategory ? "تعديل الفئة" : "إضافة فئة جديدة"}
          </Title>
        }
        open={modalOpen}
        onCancel={handleCancel}
        onOk={() => form.submit()}
        okText={editingCategory ? "حفظ التعديلات" : "حفظ الفئة"}
        cancelText="إلغاء"
        centered
        confirmLoading={isPending}
        okButtonProps={{ style: { borderRadius: 8, height: 40 } }}
        cancelButtonProps={{ style: { borderRadius: 8, height: 40 } }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          style={{ marginTop: 24 }}
        >
          <Form.Item
            name="name"
            label="اسم الفئة"
            rules={[{ required: true, message: "يرجى إدخال اسم الفئة" }]}
          >
            <Input placeholder="مثال: بروتينات، فيتامينات..." size="large" />
          </Form.Item>

          <Text type="secondary" style={{ fontSize: 12 }}>
            * سيتم استخدام اسم الفئة لتصنيف المنتجات في المتجر وتسهيل عملية
            البحث للزبائن.
          </Text>
        </Form>
      </Modal>

      {/* Confirm Delete Modal */}
      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        loading={isPending}
        title="تأكيد حذف الفئة"
        description={`هل أنت متأكد من حذف فئة "${deleteTarget?.name}"؟ لا يمكن التراجع عن هذا الإجراء.`}
      />

      <style jsx global>{`
        .ant-modal-title {
          direction: rtl;
        }
        .ant-form-item-label {
          padding-bottom: 4px !important;
        }
        .ant-form-item-label label {
          font-weight: 600 !important;
          font-size: 13px !important;
        }
      `}</style>
    </div>
  );
};

export default CategoriesPage;
