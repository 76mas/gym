"use client";

import { useState, useEffect, useMemo } from "react";
import { Table, Tag, message, Tooltip } from "antd";
import {
  PlusOutlined,
  SearchOutlined,
  ShopOutlined,
  EnvironmentOutlined,
  ClockCircleOutlined,
  CompassOutlined,
  GlobalOutlined,
} from "@ant-design/icons";
import BranchModal from "./modal";
import ConfirmModal from "@/components/ConfirmModal";
import BorderGlow from "@/components/BorderGlow";
import GymBranchesMap from "@/components/gym/GymBranchesMap";
import {
  getBranches,
  createBranch,
  updateBranch,
  deleteBranch,
} from "./action";

// ─── Custom Icons ────────────────────────────────────────────────────────────

const EditIcon = (className = "w-4 h-4") => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM21.41 6.34l-3.75-3.75l-2.53 2.54l3.75 3.75z"
    />
  </svg>
);

const TrashIcon = (className = "w-4 h-4") => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
    />
  </svg>
);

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

async function fetchReverseGeocode(lat, lng) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=ar`,
      {
        headers: {
          "Accept-Language": "ar,en",
        },
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || !data.address) return null;

    console.log("data", data);

    const addr = data.address;
    const area =
      addr.subdistrict ||
      addr.town ||
      addr.suburb ||
      addr.neighbourhood ||
      addr.quarter ||
      addr.city_district ||
      addr.district ||
      addr.town ||
      addr.village ||
      addr.city ||
      "";

    const cleanArea = area ? area.replace(/حي |منطقة /g, "").trim() : "";
    const suggestedName = cleanArea ? `فرع ${cleanArea}` : "";

    let fullAddress = "";

    if (addr.city || addr.state) {
      fullAddress += `${addr.city || addr.state} - `;
    }
    if (cleanArea) {
      fullAddress += `${cleanArea} - `;
    }
    // if (addr.road || addr.street) {
    //   fullAddress += `${addr.road || addr.street} - `;
    // }

    if (!fullAddress.trim()) {
      fullAddress = data.display_name || "";
    }

    return {
      area: cleanArea,
      suggestedName: suggestedName,
      fullAddress: fullAddress.trim(),
    };
  } catch (err) {
    console.error("Reverse geocoding error:", err);
    return null;
  }
}

export default function BranchesPage() {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [branchToEdit, setBranchToEdit] = useState(null);
  const [selectedBranchId, setSelectedBranchId] = useState(null);

  // Map Location Picker State
  const [isPickingLocation, setIsPickingLocation] = useState(false);
  const [pickedCoords, setPickedCoords] = useState(null);

  // Confirm Delete Modal state
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [branchToDelete, setBranchToDelete] = useState(null);

  // 1. Fetch branches on mount
  const fetchBranchData = async () => {
    setLoading(true);
    try {
      const res = await getBranches();
      if (res.success) {
        setBranches(res.branches);
      } else {
        message.error(res.error || "فشل في تحميل قائمة الأفرع");
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ أثناء الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBranchData();
  }, []);

  // 2. Filtered list based on search query
  const filteredBranches = useMemo(() => {
    if (!searchQuery.trim()) return branches;
    const q = searchQuery.toLowerCase().trim();
    return branches.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q) ||
        b.workTime.toLowerCase().includes(q)
    );
  }, [branches, searchQuery]);

  // 3. Location Picker Handlers
  const handleTogglePickMode = () => {
    const nextState = !isPickingLocation;
    setIsPickingLocation(nextState);
    if (nextState) {
      message.info("📍 انقر على أي نقطة على الخريطة لتحديد موقع الفرع الجديد");
    }
  };

  const handleMapPickLocation = async (lat, lng) => {
    setIsPickingLocation(false);
    const hide = message.loading(
      "جاري جلب اسم المنطقة والعنوان تلقائياً...",
      0
    );
    let geoData = null;
    try {
      geoData = await fetchReverseGeocode(lat, lng);
    } catch (e) {
      console.error(e);
    } finally {
      hide();
    }

    setPickedCoords({
      lat,
      lng,
      suggestedName: geoData?.suggestedName || "",
      suggestedAddress: geoData?.fullAddress || "",
    });

    setBranchToEdit(null);
    setModalOpen(true);

    if (geoData?.area) {
      message.success(
        `تم التحديد: منطقة "${geoData.area}" وتعبئة اسم الفرع والعنوان تلقائياً 🎉`
      );
    } else {
      message.success(`تم اختيار الموقع (${lat}, ${lng})`);
    }
  };

  const handleSelectFromMapInsideModal = () => {
    setModalOpen(false);
    setIsPickingLocation(true);
    message.info("📍 اختر موقع الفرع بالنقر على الخريطة");
  };

  // 4. Handlers for Create / Edit
  const handleOpenAddModal = () => {
    setBranchToEdit(null);
    setPickedCoords(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (branch) => {
    setBranchToEdit(branch);
    setPickedCoords(null);
    setModalOpen(true);
  };

  const handleSaveBranch = async (values) => {
    setActionLoading(true);
    try {
      if (branchToEdit) {
        const res = await updateBranch(branchToEdit.id, values);
        if (res.success) {
          message.success("تم تحديث بيانات الفرع بنجاح");
          setBranches((prev) =>
            prev.map((b) => (b.id === branchToEdit.id ? res.branch : b))
          );
          setModalOpen(false);
          setBranchToEdit(null);
          setPickedCoords(null);
        } else {
          message.error(res.error || "فشل في تحديث الفرع");
        }
      } else {
        const res = await createBranch(values);
        if (res.success) {
          message.success("تم إضافة الفرع بنجاح");
          setBranches((prev) => [res.branch, ...prev]);
          setModalOpen(false);
          setPickedCoords(null);
        } else {
          message.error(res.error || "فشل في إضافة الفرع");
        }
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ أثناء حفظ الفرع");
    } finally {
      setActionLoading(false);
    }
  };

  // 5. Handler for Delete Modal Confirmation
  const handleDeleteClick = (branch) => {
    setBranchToDelete(branch);
    setDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!branchToDelete) return;
    setActionLoading(true);
    try {
      const res = await deleteBranch(branchToDelete.id);
      if (res.success) {
        message.success("تم حذف الفرع بنجاح");
        setBranches((prev) => prev.filter((b) => b.id !== branchToDelete.id));
        setDeleteOpen(false);
        setBranchToDelete(null);
        if (selectedBranchId === branchToDelete.id) {
          setSelectedBranchId(null);
        }
      } else {
        message.error(res.error || "فشل في حذف الفرع");
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ أثناء حذف الفرع");
    } finally {
      setActionLoading(false);
    }
  };

  // 6. Ant Design Table Columns Definition
  const columns = [
    {
      title: "#",
      key: "index",
      width: 60,
      align: "center",
      render: (_, __, index) => (
        <span
          style={{ color: "var(--text-secondary)" }}
          className="font-bold text-xs"
        >
          {index + 1}
        </span>
      ),
    },
    {
      title: "اسم الفرع",
      dataIndex: "name",
      key: "name",
      render: (name, record) => (
        <div className="flex items-center gap-2.5">
          <div
            style={{
              background:
                record.id === selectedBranchId
                  ? "var(--accent-violet)"
                  : "var(--avatar-bg)",
              color:
                record.id === selectedBranchId
                  ? "var(--accent-text-solid)"
                  : "var(--avatar-text)",
              border: "1px solid var(--avatar-border)",
            }}
            className="w-8 h-8 rounded-xl flex items-center justify-center font-bold shrink-0 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="1.8em"
              height="1.8em"
              viewBox="0 0 48 48"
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
                      clipRule="evenodd"
                    />
                    <path stroke="#fff" d="M17 14L4 24v20h13" />
                    <path stroke="#000" d="M35 44V32l-9-3v15" />
                    <path stroke="#fff" d="M44 44H17" />
                  </g>
                </mask>
              </defs>
              <path
                fill="currentColor"
                d="M0 0h48v48H0z"
                mask="url(#SVGXzdaRc6H)"
              />
            </svg>
          </div>
          <span
            style={{ color: "var(--text-primary)" }}
            className="font-extrabold text-sm"
          >
            {name}
          </span>
        </div>
      ),
    },
    {
      title: "العنوان",
      dataIndex: "address",
      key: "address",
      render: (address) => (
        <div
          style={{ color: "var(--text-secondary)" }}
          className="flex items-center gap-2 text-xs sm:text-sm font-medium"
        >
          <EnvironmentOutlined className="text-red-500 shrink-0" />
          <span>{address}</span>
        </div>
      ),
    },
    {
      title: "أوقات العمل",
      dataIndex: "workTime",
      key: "workTime",
      render: (workTime) => (
        <span
          style={{
            color: "#070900",
            backgroundColor: "#00e5ff",
            padding: "4px 10px",
            borderRadius: "8px",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "12px",
            fontWeight: "700",
            boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
            whiteSpace: "nowrap",
          }}
        >
          <ClockCircleOutlined className="text-xs shrink-0" />
          <span>{workTime || "6:00 ص - 12:00 م"}</span>
        </span>
      ),
    },

    {
      title: "الإجراءات",
      key: "actions",
      align: "center",
      width: "17%",
      render: (_, record) => (
        <div className="flex items-center justify-center gap-2">
          {/* Animated Edit Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleOpenEditModal(record);
            }}
            className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-[var(--accent-violet)] hover:border-transparent overflow-hidden transition-[width,border-radius,background-color] duration-300 cursor-pointer select-none"
          >
            <span className="w-[16px] h-[16px] group-hover:w-[30px] group-hover:mt-[5px] group-hover:rotate-[180deg] group-hover:text-[var(--accent-text-solid)] transition-transform duration-300 group-hover:translate-y-[11px] flex items-center justify-center flex-shrink-0">
              <EditIcon
                className={"group-hover:w-[1.4em] group-hover:h-[1.4em]"}
              />
            </span>
            <span className="absolute -top-5 text-[11px] font-black group-hover:text-[var(--accent-text-solid)] text-white transition-[top,opacity] duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
              تعديل
            </span>
          </button>

          {/* Animated Delete Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteClick(record);
            }}
            className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-red-500 hover:border-transparent overflow-hidden transition-[width,border-radius,background-color] duration-300 cursor-pointer select-none"
          >
            <span className="w-[16px] group-hover:rotate-[360deg] h-[16px] group-hover:w-[30px] group-hover:mt-[10px] flex justify-center items-center text-red-600 group-hover:text-white transition-transform duration-300 group-hover:translate-y-[11px] flex-shrink-0">
              <TrashIcon className="group-hover:w-[1.4em] group-hover:h-[1.4em]" />
            </span>
            <span className="absolute -top-5 text-[11px] font-black text-white transition-[top,opacity] duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
              حذف
            </span>
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16">
      {/* 1. Header Section */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="text-2xl sm:text-3xl font-black tracking-tight"
          >
            إدارة أفرع الجيم
          </h1>
          <p
            style={{ color: "var(--text-secondary)" }}
            className="text-xs sm:text-sm font-medium mt-1"
          >
            إضافة وتعديل وإدارة أفرع الصالة الرياضية ومواقعها المباشرة على
            الخريطة
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          style={{
            background: "var(--accent-violet)",
            color: "var(--accent-text-solid)",
            border: "none",
            padding: "10px 20px",
            borderRadius: "14px",
            fontSize: "13px",
            fontWeight: "700",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          <PlusOutlined />
          <span>إضافة فرع جديد</span>
        </button>
      </div>

      <GymBranchesMap
        branches={branches}
        selectedBranchId={selectedBranchId}
        onSelectBranch={(id) => setSelectedBranchId(id)}
        isPickingLocation={isPickingLocation}
        pickedCoords={pickedCoords}
        onTogglePickMode={handleTogglePickMode}
        onPickLocation={handleMapPickLocation}
      />

      {/* 4. Ant Design Table Section */}
      <Table
        columns={columns}
        dataSource={filteredBranches}
        rowKey="id"
        loading={loading}
        rowClassName={(record) =>
          record.id === selectedBranchId
            ? "bg-purple-500/10 font-bold cursor-pointer"
            : "cursor-pointer"
        }
        onRow={(record) => ({
          onClick: () => setSelectedBranchId(record.id),
        })}
        pagination={{
          pageSize: 8,
          showSizeChanger: false,
          hideOnSinglePage: true,
        }}
        scroll={{ x: 800 }}
        className="rtl-table"
      />

      {/* 5. Branch Add/Edit Modal */}
      <BranchModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setBranchToEdit(null);
          setPickedCoords(null);
        }}
        onSave={handleSaveBranch}
        branchToEdit={branchToEdit}
        loading={actionLoading}
        initialCoords={pickedCoords}
        onSelectFromMap={handleSelectFromMapInsideModal}
      />

      {/* 6. Delete Confirmation Modal */}
      <ConfirmModal
        open={deleteOpen}
        onClose={() => {
          setDeleteOpen(false);
          setBranchToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="حذف فرع"
        description={
          branchToDelete
            ? `هل أنت متأكد من رغبتك في حذف فرع "${branchToDelete.name}"؟ لا يمكن التراجع عن هذا الإجراء.`
            : ""
        }
        loading={actionLoading}
      />
    </div>
  );
}
