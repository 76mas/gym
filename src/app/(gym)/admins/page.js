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
const ShopOutlined = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.8em"
    height="1.8em"
    viewBox="0 0 48 48"
    className="pb-1"
  >
    <path d="M0 0h48v48H0z" fill="none" />
    <defs>
      <mask id="SVGXzdaRc6H">
        <g
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4"
        >
          <path
            fill="#fff"
            fillRule="evenodd"
            stroke="#fff"
            d="m17 14l27 10v20H17z"
            clip-rule="evenodd"
          />
          <path stroke="#fff" d="M17 14L4 24v20h13" />
          <path stroke="#000" d="M35 44V32l-9-3v15" />
          <path stroke="#fff" d="M44 44H17" />
        </g>
      </mask>
    </defs>
    <path fill="currentColor" d="M0 0h48v48H0z" mask="url(#SVGXzdaRc6H)" />
  </svg>
);
const CrownOutlined = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21.609 13.5616L21.8382 11.1263C22.0182 9.2137 22.1082 8.25739 21.781 7.86207C21.604 7.64823 21.3633 7.5172 21.106 7.4946C20.6303 7.45282 20.0329 8.1329 18.8381 9.49307C18.2202 10.1965 17.9113 10.5482 17.5666 10.6027C17.3757 10.6328 17.1811 10.6018 17.0047 10.5131C16.6865 10.3529 16.4743 9.91812 16.0499 9.04851L13.8131 4.46485C13.0112 2.82162 12.6102 2 12 2C11.3898 2 10.9888 2.82162 10.1869 4.46486L7.95007 9.04852C7.5257 9.91812 7.31351 10.3529 6.99526 10.5131C6.81892 10.6018 6.62434 10.6328 6.43337 10.6027C6.08872 10.5482 5.77977 10.1965 5.16187 9.49307C3.96708 8.1329 3.36968 7.45282 2.89399 7.4946C2.63666 7.5172 2.39598 7.64823 2.21899 7.86207C1.8918 8.25739 1.9818 9.2137 2.16181 11.1263L2.391 13.5616C2.76865 17.5742 2.95748 19.5805 4.14009 20.7902C5.32271 22 7.09517 22 10.6401 22H13.3599C16.9048 22 18.6773 22 19.8599 20.7902C21.0425 19.5805 21.2313 17.5742 21.609 13.5616Z" />
      <path
        d="M11.1459 12.5225C11.5259 11.8408 11.7159 11.5 12 11.5C12.2841 11.5 12.4741 11.8408 12.8541 12.5225L12.9524 12.6989C13.0603 12.8926 13.1143 12.9894 13.1985 13.0533C13.2827 13.1172 13.3875 13.141 13.5972 13.1884L13.7881 13.2316C14.526 13.3986 14.895 13.482 14.9828 13.7643C15.0706 14.0466 14.819 14.3407 14.316 14.929L14.1858 15.0812C14.0429 15.2483 13.9714 15.3319 13.9392 15.4353C13.9071 15.5387 13.9179 15.6502 13.9395 15.8733L13.9592 16.0763C14.0352 16.8612 14.0733 17.2536 13.8435 17.4281C13.6136 17.6025 13.2682 17.4435 12.5773 17.1254L12.3986 17.0431C12.2022 16.9527 12.1041 16.9075 12 16.9075C11.8959 16.9075 11.7978 16.9527 11.6014 17.0431L11.4227 17.1254C10.7318 17.4435 10.3864 17.6025 10.1565 17.4281C9.92674 17.2536 9.96476 16.8612 10.0408 16.0763L10.0605 15.8733C10.0821 15.6502 10.0929 15.5387 10.0608 15.4353C10.0286 15.3319 9.95713 15.2483 9.81418 15.0812L9.68403 14.929C9.18097 14.3407 8.92945 14.0466 9.01723 13.7643C9.10501 13.482 9.47396 13.3986 10.2119 13.2316L10.4028 13.1884C10.6125 13.141 10.7173 13.1172 10.8015 13.0533C10.8857 12.9894 10.9397 12.8926 11.0476 12.6989L11.1459 12.5225Z"
        opacity=".5"
      />
    </g>
  </svg>
);

function MemberAvatar({ name }) {
  return (
    <div>
      <img
        src={
          "https://i.pinimg.com/736x/d3/29/07/d3290730464f232887fbad77020fbb98.jpg"
        }
        alt={name}
        className="w-12 h-12 rounded-2xl object-cover"
      />
    </div>
  );
}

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
  const [currentUser, setCurrentUser] = useState(null);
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
        if (res.currentUser) {
          setCurrentUser(res.currentUser);
        }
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
    if (admin.id === currentUser?.adminId) {
      message.warning("لا يمكنك تعديل بيانات حسابك الحالي من هنا");
      return;
    }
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
          <MemberAvatar name={record.name} />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span
                style={{ color: "var(--text-primary)" }}
                className="text-sm font-bold"
              >
                {record.name}
              </span>
              {record.id === currentUser?.adminId && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 text-[10px] font-black tracking-wide">
                  أنت
                </span>
              )}
            </div>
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
      render: (_, record) => (
        <span
          style={{
            color: record.role === "SUPER_ADMIN" ? "#070900" : "#070900",
            fontWeight: "700",
            backgroundColor:
              record.role === "SUPER_ADMIN" ? "#00ffff" : "#ecff16",
            padding: "4px 10px",
            borderRadius: "8px",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            width: "fit-content",
            height: "fit-content",
            fontSize: "12px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
            whiteSpace: "nowrap",
          }}
        >
          {record.role === "SUPER_ADMIN" ? (
            <>
              <CrownOutlined />
              <span>سوبر أدمن</span>
            </>
          ) : (
            <>
              <ShopOutlined />
              <span>مشرف فرع</span>
            </>
          )}
        </span>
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
              className="text-xs font-bold flex justify-center items-center gap-1"
            >
              <ShopOutlined style={{ color: "var(--accent-lilac)" }} />
              <span className="text-center block">
                {record.branchName || "غير محدد"}
              </span>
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
        <Switch
          checked={record.isActive}
          onChange={(checked) => handleToggleStatus(record, checked)}
          checkedChildren="فعال"
          unCheckedChildren="معطل"
          disabled={
            record.id === currentUser?.adminId ||
            (!currentUser?.isPrimaryOwner && record.role === "SUPER_ADMIN")
          }
        />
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
      width: 180,
      render: (_, record) => (
        <div className="flex items-center gap-1.5 justify-center">
          {/* Edit Button */}
          {record.id === currentUser?.adminId ? (
            <Tooltip title="لا يمكنك تعديل حسابك من هذه الصفحة">
              <button
                disabled
                className="relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] opacity-35 cursor-not-allowed select-none"
              >
                <span className="w-[16px] h-[16px] flex items-center justify-center flex-shrink-0 text-[var(--text-muted)]">
                  <EditIcon />
                </span>
              </button>
            </Tooltip>
          ) : (
            <button
              onClick={() => handleOpenEdit(record)}
              className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-[var(--accent-violet)] hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
            >
              <span className="w-[16px] h-[16px] group-hover:w-[30px] group-hover:mt-[5px] group-hover:rotate-[180deg] group-hover:text-[var(--accent-text-solid)] transition-all duration-300 group-hover:translate-y-[11px] flex items-center justify-center flex-shrink-0">
                <EditIcon />
              </span>
              <span className="absolute -top-5 text-[11px] font-black group-hover:text-[var(--accent-text-solid)] text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
                تعديل
              </span>
            </button>
          )}

          {/* Delete Button */}
          {record.id !== currentUser?.adminId &&
            (currentUser?.isPrimaryOwner || record.role !== "SUPER_ADMIN") && (
              <button
                onClick={() => {
                  setAdminToDelete(record);
                  setDeleteModalOpen(true);
                }}
                className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-red-500 hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
              >
                <span className="w-[16px] group-hover:rotate-[360deg] h-[16px] group-hover:w-[30px] group-hover:mt-[10px] flex justify-center items-center text-red-600 group-hover:text-white transition-all duration-300 group-hover:translate-y-[11px] flex-shrink-0">
                  <TrashIcon />
                </span>

                <span className="absolute -top-5 text-[11px] font-black text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
                  حذف
                </span>
              </button>
            )}
        </div>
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
