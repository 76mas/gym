"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Table,
  Tag,
  message,
  Tooltip,
  Switch,
  Input,
  Select,
  Button,
  Space,
  Avatar,
  Card,
  Typography,
} from "antd";
import {
  PlusOutlined,
  SearchOutlined,
  UserOutlined,
  CrownOutlined,
  ShopOutlined,
  SafetyCertificateOutlined,
  CheckCircleOutlined,
  EditOutlined,
  DeleteOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import AdminModal from "./modal";
import ConfirmModal from "@/components/ConfirmModal";
import BorderGlow from "@/components/BorderGlow";
import {
  getAdmins,
  createAdmin,
  updateAdmin,
  deleteAdmin,
  toggleAdminStatus,
} from "./action";

const { Title, Text } = Typography;

function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("ar-IQ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function StatMini({ icon, label, value, accent, showBorder }) {
  return (
    <div
      className={`flex items-center gap-2 sm:gap-3 px-1 sm:px-4 justify-center ${
        showBorder ? "border-r border-[var(--border-color)]" : ""
      }`}
    >
      <div
        style={{
          background: `${accent}15`,
          color: accent,
          border: `1px solid ${accent}25`,
        }}
        className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0"
      >
        <div className="scale-75 sm:scale-100 flex items-center justify-center">
          {icon}
        </div>
      </div>
      <div className="flex flex-col min-w-0">
        <span
          style={{ color: "var(--text-secondary)" }}
          className="text-[10px] sm:text-xs font-bold leading-tight"
        >
          {label}
        </span>
        <span
          style={{ color: "var(--text-primary)" }}
          className="text-sm sm:text-lg font-black leading-tight mt-0.5 sm:mt-1"
        >
          {value}
        </span>
      </div>
    </div>
  );
}

export default function AdminsPage() {
  const [admins, setAdmins] = useState([]);
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [branchFilter, setBranchFilter] = useState("ALL");

  const [modalOpen, setModalOpen] = useState(false);
  const [adminToEdit, setAdminToEdit] = useState(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [adminToDelete, setAdminToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // ─── Fetch Admins ──────────────────────────────────────────────────────────
  const fetchAdminsList = async () => {
    setLoading(true);
    try {
      const res = await getAdmins();
      if (res.success) {
        setAdmins(res.admins || []);
        setBranches(res.branches || []);
      } else {
        message.error(res.error || "فشل تحميل قائمة المسؤولين");
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ أثناء الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminsList();
  }, []);

  // ─── Filtered Admins ───────────────────────────────────────────────────────
  const filteredAdmins = useMemo(() => {
    return admins.filter((a) => {
      const matchSearch =
        search === "" ||
        a.name?.toLowerCase().includes(search.toLowerCase()) ||
        a.phone?.includes(search) ||
        a.branchName?.toLowerCase().includes(search.toLowerCase());

      const matchRole = roleFilter === "ALL" || a.role === roleFilter;

      const matchBranch =
        branchFilter === "ALL" ||
        (branchFilter === "NONE" && !a.branchId) ||
        a.branchId === branchFilter;

      return matchSearch && matchRole && matchBranch;
    });
  }, [admins, search, roleFilter, branchFilter]);

  // ─── Stats ────────────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const total = admins.length;
    const superCount = admins.filter((a) => a.role === "SUPER_ADMIN").length;
    const branchCount = admins.filter((a) => a.role === "BRANCH_ADMIN").length;
    const activeCount = admins.filter((a) => a.isActive).length;
    return { total, superCount, branchCount, activeCount };
  }, [admins]);

  // ─── Handlers ─────────────────────────────────────────────────────────────
  const handleOpenCreate = () => {
    setAdminToEdit(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (admin) => {
    setAdminToEdit(admin);
    setModalOpen(true);
  };

  const handleSave = async (formValues) => {
    setSaving(true);
    try {
      if (adminToEdit) {
        const res = await updateAdmin(adminToEdit.id, formValues);
        if (res.success) {
          message.success("تم تحديث بيانات المسؤول بنجاح");
          setAdmins((prev) =>
            prev.map((a) => (a.id === adminToEdit.id ? res.admin : a))
          );
          setModalOpen(false);
        } else {
          message.error(res.error || "فشل التحديث");
        }
      } else {
        const res = await createAdmin(formValues);
        if (res.success) {
          message.success("تمت إضافة المسؤول بنجاح");
          setAdmins((prev) => [res.admin, ...prev]);
          setModalOpen(false);
        } else {
          message.error(res.error || "فشل إنشاء المسؤول");
        }
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ أثناء الحفظ");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (admin, checked) => {
    try {
      const res = await toggleAdminStatus(admin.id, checked);
      if (res.success) {
        message.success(
          checked ? "تم تفعيل حساب المسؤول" : "تم تعطيل حساب المسؤول"
        );
        setAdmins((prev) =>
          prev.map((a) => (a.id === admin.id ? { ...a, isActive: checked } : a))
        );
      } else {
        message.error(res.error || "فشل تغيير الحالة");
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ أثناء تعديل الحالة");
    }
  };

  const handleDelete = async () => {
    if (!adminToDelete) return;
    setDeleting(true);
    try {
      const res = await deleteAdmin(adminToDelete.id);
      if (res.success) {
        message.success("تم حذف المسؤول بنجاح");
        setAdmins((prev) => prev.filter((a) => a.id !== adminToDelete.id));
        setDeleteModalOpen(false);
        setAdminToDelete(null);
      } else {
        message.error(res.error || "فشل الحذف");
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ أثناء عملية الحذف");
    } finally {
      setDeleting(false);
    }
  };

  // ─── Table Columns ────────────────────────────────────────────────────────
  const columns = [
    {
      title: (
        <span
          style={{ color: "var(--text-secondary)" }}
          className="text-xs font-bold"
        >
          المسؤول
        </span>
      ),
      key: "name",
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <Avatar
            icon={
              record.role === "SUPER_ADMIN" ? (
                <CrownOutlined />
              ) : (
                <UserOutlined />
              )
            }
            style={{
              background:
                record.role === "SUPER_ADMIN"
                  ? "var(--accent-lilac-light, #ede9fe)"
                  : "var(--accent-violet-light, #e0e7ff)",
              color:
                record.role === "SUPER_ADMIN"
                  ? "var(--accent-lilac, #8b5cf6)"
                  : "var(--accent-violet, #6366f1)",
              border: "1px solid var(--border-color)",
            }}
            shape="square"
            size={38}
            className="rounded-xl font-bold flex-shrink-0"
          />
          <div className="flex flex-col">
            <span
              style={{ color: "var(--text-primary)" }}
              className="text-sm font-bold"
            >
              {record.name}
            </span>
            <span
              style={{ color: "var(--text-muted)" }}
              className="text-xs font-medium tracking-wide flex items-center gap-1"
              dir="ltr"
            >
              <PhoneOutlined style={{ fontSize: "11px" }} />
              {record.phone}
            </span>
          </div>
        </div>
      ),
    },
    {
      title: (
        <span
          style={{ color: "var(--text-secondary)" }}
          className="text-xs font-bold"
        >
          الدور والصلاحية
        </span>
      ),
      key: "role",
      render: (_, record) =>
        record.role === "SUPER_ADMIN" ? (
          <Tag
            color="purple"
            className="border-0 px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 w-fit"
          >
            <CrownOutlined />
            <span>سوبر أدمن</span>
          </Tag>
        ) : (
          <Tag
            color="blue"
            className="border-0 px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 w-fit"
          >
            <ShopOutlined />
            <span>أدمن فرع</span>
          </Tag>
        ),
    },
    {
      title: (
        <span
          style={{ color: "var(--text-secondary)" }}
          className="text-xs font-bold"
        >
          الفرع التابع له
        </span>
      ),
      key: "branch",
      render: (_, record) => (
        <div className="flex items-center gap-1.5">
          {record.role === "SUPER_ADMIN" ? (
            <span
              style={{ color: "var(--text-muted)" }}
              className="text-xs font-medium"
            >
              كافة الفروع
            </span>
          ) : (
            <span
              style={{ color: "var(--text-primary)" }}
              className="text-xs font-bold flex items-center gap-1"
            >
              <ShopOutlined style={{ color: "var(--accent-lilac)" }} />
              {record.branchName || "غير محدد"}
            </span>
          )}
        </div>
      ),
    },
    {
      title: (
        <span
          style={{ color: "var(--text-secondary)" }}
          className="text-xs font-bold"
        >
          حالة الحساب
        </span>
      ),
      key: "status",
      render: (_, record) => (
        <div className="flex items-center gap-2">
          <Switch
            checked={record.isActive}
            onChange={(checked) => handleToggleStatus(record, checked)}
            size="small"
          />
          <span
            className={`text-xs font-semibold ${
              record.isActive ? "text-emerald-500" : "text-rose-500"
            }`}
          >
            {record.isActive ? "مفعّل" : "معطل"}
          </span>
        </div>
      ),
    },
    {
      title: (
        <span
          style={{ color: "var(--text-secondary)" }}
          className="text-xs font-bold"
        >
          تاريخ الإضافة
        </span>
      ),
      key: "createdAt",
      render: (_, record) => (
        <span
          style={{ color: "var(--text-muted)" }}
          className="text-xs font-medium"
        >
          {formatDate(record.createdAt)}
        </span>
      ),
    },
    {
      title: (
        <span
          style={{ color: "var(--text-secondary)" }}
          className="text-xs font-bold"
        >
          الإجراءات
        </span>
      ),
      key: "actions",
      align: "center",
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="تعديل المسؤول">
            <Button
              type="text"
              icon={<EditOutlined style={{ color: "var(--accent-lilac)" }} />}
              onClick={() => handleOpenEdit(record)}
              className="w-8 h-8 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center hover:opacity-80"
            />
          </Tooltip>

          <Tooltip title="حذف المسؤول">
            <Button
              type="text"
              icon={<DeleteOutlined style={{ color: "#ef4444" }} />}
              onClick={() => {
                setAdminToDelete(record);
                setDeleteModalOpen(true);
              }}
              className="w-8 h-8 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center hover:opacity-80"
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* ── Top Bar: Title & Stats ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <Title
            level={3}
            style={{ color: "var(--text-primary)", margin: 0 }}
            className="flex items-center gap-2 font-black text-xl sm:text-2xl"
          >
            <SafetyCertificateOutlined
              style={{ color: "var(--accent-lilac)" }}
            />
            إدارة المسؤولين والأدوار
          </Title>
          <Text
            style={{ color: "var(--text-secondary)" }}
            className="text-xs sm:text-sm mt-0.5 block"
          >
            إضافة وإدارة مدراء الفروع وتعيين الصلاحيات الخاصة بكل مستخدم
          </Text>
        </div>
      </div>

      {/* ── Action & Filter Controls (AntD Components) ── */}
      <div
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
        className="p-3 sm:p-4 rounded-2xl border flex flex-col sm:flex-row gap-3 items-center justify-between"
      >
        <div className="flex items-center gap-2.5 w-full sm:w-auto flex-1 max-w-2xl flex-wrap sm:flex-nowrap">
          {/* AntD Search Input */}
          <Input
            prefix={
              <SearchOutlined
                style={{ color: "var(--text-muted)" }}
                className="ml-1"
              />
            }
            placeholder="بحث بالاسم أو رقم الهاتف أو الفرع..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            className="h-10 text-xs sm:text-sm rounded-xl flex-1 min-w-[200px]"
          />

          {/* AntD Role Select Filter */}
          <Select
            value={roleFilter}
            onChange={(value) => setRoleFilter(value)}
            className="h-10 text-xs sm:text-sm min-w-[130px]"
            options={[
              { value: "ALL", label: "جميع الأدوار" },
              { value: "SUPER_ADMIN", label: "سوبر أدمن" },
              { value: "BRANCH_ADMIN", label: "أدمن فرع" },
            ]}
          />

          {/* AntD Branch Select Filter */}
          {branches.length > 0 && (
            <Select
              value={branchFilter}
              onChange={(value) => setBranchFilter(value)}
              className="h-10 text-xs sm:text-sm min-w-[140px]"
              options={[
                { value: "ALL", label: "جميع الفروع" },
                ...branches.map((b) => ({
                  value: b.id,
                  label: b.name,
                })),
              ]}
            />
          )}
        </div>

        {/* AntD Add Button with Glow */}
        <BorderGlow
          color="var(--accent-lilac, #8b5cf6)"
          borderRadius={14}
          glowIntensity={15}
          className="w-full sm:w-auto"
        >
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleOpenCreate}
            className="w-full sm:w-auto h-10 px-5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm"
          >
            إضافة مسؤول جديد
          </Button>
        </BorderGlow>
      </div>

      {/* ── AntD Table ── */}
      <div
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
        className="rounded-2xl border overflow-hidden"
      >
        <Table
          dataSource={filteredAdmins}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: false,
            className: "px-4 py-2",
          }}
          locale={{
            emptyText: (
              <div className="py-12 text-center">
                <SafetyCertificateOutlined
                  style={{
                    fontSize: "36px",
                    color: "var(--text-muted)",
                    marginBottom: "8px",
                  }}
                />
                <p
                  style={{ color: "var(--text-secondary)" }}
                  className="text-sm font-semibold"
                >
                  لا يوجد مسؤولين مطابقين
                </p>
              </div>
            ),
          }}
          className="custom-antd-table"
        />
      </div>

      {/* ── Modal Add / Edit ── */}
      <AdminModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setAdminToEdit(null);
        }}
        onSave={handleSave}
        adminToEdit={adminToEdit}
        branches={branches}
        loading={saving}
      />

      {/* ── Confirm Delete Modal ── */}
      <ConfirmModal
        open={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setAdminToDelete(null);
        }}
        onConfirm={handleDelete}
        loading={deleting}
        title="حذف المسؤول"
        message={`هل أنت متأكد من رغبتك في حذف المسؤول "${adminToDelete?.name}"؟ لن يتمكن من تسجيل الدخول بعد الآن.`}
      />
    </div>
  );
}
