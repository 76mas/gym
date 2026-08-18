"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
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
  LockOutlined,
  HomeOutlined,
  SafetyOutlined,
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

const HomeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M2 12.204c0-2.289 0-3.433.52-4.381c.518-.949 1.467-1.537 3.364-2.715l2-1.241C9.889 2.622 10.892 2 12 2s2.11.622 4.116 1.867l2 1.241c1.897 1.178 2.846 1.766 3.365 2.715S22 9.915 22 12.203v1.522c0 3.9 0 5.851-1.172 7.063S17.771 22 14 22h-4c-3.771 0-5.657 0-6.828-1.212S2 17.626 2 13.725z"
      opacity=".5"
    />
    <path
      fill="currentColor"
      d="M9.447 15.398a.75.75 0 0 0-.894 1.205A5.77 5.77 0 0 0 12 17.75a5.77 5.77 0 0 0 3.447-1.147a.75.75 0 0 0-.894-1.206A4.27 4.27 0 0 1 12 16.25a4.27 4.27 0 0 1-2.553-.852"
    />
  </svg>
);
const UsersIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M15.5 7.5a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0"
    />
    <path
      fill="currentColor"
      d="M19.5 7.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0m-15 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 0 0-5 0"
      opacity=".4"
    />
    <path
      fill="currentColor"
      d="M18 16.5c0 1.933-2.686 3.5-6 3.5s-6-1.567-6-3.5S8.686 13 12 13s6 1.567 6 3.5"
    />
    <path
      fill="currentColor"
      d="M22 16.5c0 1.38-1.79 2.5-4 2.5s-4-1.12-4-2.5s1.79-2.5 4-2.5s4 1.12 4 2.5m-20 0C2 17.88 3.79 19 6 19s4-1.12 4-2.5S8.21 14 6 14s-4 1.12-4 2.5"
      opacity=".4"
    />
  </svg>
);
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

function AdminBlockedScreen({ gymInfo }) {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4 py-10 select-none">
      <BorderGlow
        edgeSensitivity={30}
        glowColor="270 85 65"
        backgroundColor="var(--bg-glass)"
        borderRadius={32}
        glowRadius={45}
        glowIntensity={0.95}
        coneSpread={35}
        animated={false}
        colors={["#8b5cf6", "#6366f1", "#a855f7"]}
        className="w-full max-w-md shadow-2xl overflow-hidden"
      >
        <div className="p-8 sm:p-10 flex flex-col items-center text-center gap-6 relative">
          {/* لوغو الجيم الكبير والأنيق */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-3xl  blur-md transition-all duration-500 group-hover:blur-lg" />
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-3xl overflow-hidden border-2 border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center p-1.5">
                {gymInfo?.logoUrl || gymInfo?.logoImage ? (
                  <img
                    src={gymInfo.logoUrl || gymInfo.logoImage}
                    alt={gymInfo?.name || "Gym Logo"}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-[var(--accent-violet)]/15 to-indigo-500/10 flex items-center justify-center text-4xl text-[var(--accent-violet)] font-black">
                    <ShopOutlined />
                  </div>
                )}
              </div>
            </div>

            <h3 className="text-base sm:text-lg font-black text-[var(--text-primary)] mt-1">
              {gymInfo?.name || "نظام إدارة النادي"}
            </h3>
          </div>

          {/* النصوص والتوضيح */}
          <div className="flex flex-col gap-2 -mt-1">
            <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)] tracking-tight">
              غير مصرح لك بالدخول
            </h2>

            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed max-w-xs mx-auto">
              صفحة إدارة المسؤولين مخصصة لمالك النادي ومسؤولي النظام فقط، ولا
              تتوفر صلاحية تعديلها لحسابك الحالي.
            </p>
          </div>

          {/* أزرار التوجيه */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full pt-1">
            <Button
              type="primary"
              icon={<HomeIcon />}
              onClick={() => router.push("/")}
              className="w-full h-11 rounded-xl font-bold text-md bg-[var(--accent-violet)] hover:bg-[var(--accent-violet-light)] shadow-md flex items-center justify-center gap-2"
            >
              العودة للرئيسية
            </Button>

            <Button
              icon={<UsersIcon />}
              onClick={() => router.push("/members")}
              className="w-full h-11 rounded-xl font-bold text-md border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-violet)] hover:text-[var(--accent-violet)] flex items-center justify-center gap-2"
            >
              إدارة المشتركين
            </Button>
          </div>
        </div>
      </BorderGlow>
    </div>
  );
}

export default function AdminsPage() {
  const [admins, setAdmins] = useState([]);
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isBlocked, setIsBlocked] = useState(false);
  const [gymInfo, setGymInfo] = useState(null);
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
        setIsBlocked(false);
      } else if (res.isBlocked || res.unauthorized) {
        setIsBlocked(true);
        setGymInfo(res.gymInfo || null);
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-9 h-9 rounded-full border-2 border-[var(--accent-violet)] border-t-transparent animate-spin" />
          <span className="text-xs font-bold text-[var(--text-muted)]">
            جاري التحقق من الصلاحيات...
          </span>
        </div>
      </div>
    );
  }

  if (isBlocked) {
    return <AdminBlockedScreen gymInfo={gymInfo} />;
  }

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
