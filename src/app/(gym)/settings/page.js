"use client";

import React, { useState, useEffect } from "react";
import { message } from "antd";
import { motion } from "framer-motion";
import { getSettings, saveSettings, saveGymImage } from "./action";
import SettingsLoading from "@/components/loadingpages/settings";

const UPLOADCARE_PUB_KEY = process.env.NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY;
const UPLOADCARE_CDN_BASE =
  process.env.NEXT_PUBLIC_UPLOADCARE_CDN_BASE ?? "https://ucarecdn.com";

// ─── Uploadcare thumbnail URL ─────────────────────────────
function ucThumb(url, size = "200x200") {
  if (!url) return url;
  const uuidRe =
    /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;
  const m = url.match(uuidRe);
  if (!m) return url;
  const idx = url.indexOf(m[1]) + m[1].length;
  return `${url.slice(0, idx)}/-/preview/${size}${url.slice(idx)}`;
}

// ─── Upload image to Uploadcare ────────────────────────
async function uploadToUploadcare(file) {
  const fd = new FormData();
  fd.append("UPLOADCARE_PUB_KEY", UPLOADCARE_PUB_KEY);
  fd.append("UPLOADCARE_STORE", "1");
  fd.append("file", file);

  const uploadRes = await fetch("https://upload.uploadcare.com/base/", {
    method: "POST",
    body: fd,
  });
  const uploadJson = await uploadRes.json();
  if (!uploadJson.file) throw new Error("فشل رفع الصورة");

  const uuid = uploadJson.file;

  const infoRes = await fetch(
    `https://upload.uploadcare.com/info/?pub_key=${UPLOADCARE_PUB_KEY}&file_id=${uuid}`
  );
  const infoJson = await infoRes.json();
  const filename = infoJson.filename ?? file.name ?? "";

  const encodedName = encodeURIComponent(filename);
  return `${UPLOADCARE_CDN_BASE}/${uuid}/${encodedName}`;
}

// === Icons ===
const GeneralIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    width="1.5em"
    height="1.5em"
    // className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z"
    />
  </svg>
);

const BrandingIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 48 48"
  >
    <path d="M0 0h48v48H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      d="M18.934 32.448h10.132"
    />
    <circle
      cx="12.581"
      cy="25.151"
      r="5.617"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeMiterlimit="10"
    />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      d="M6.534 19.534h9.958A1.91 1.91 0 0 0 17.51 16"
    />
    <circle
      cx="35.647"
      cy="25.151"
      r="5.617"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeMiterlimit="10"
    />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      d="M29.6 19.534h9.958A1.91 1.91 0 0 0 40.576 16"
    />
    <circle
      cx="24"
      cy="24"
      r="21.5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12.581" cy="25.151" r=".75" fill="currentColor" />
    <circle cx="35.647" cy="25.151" r=".75" fill="currentColor" />
  </svg>
);

const SecurityIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 28 32"
  >
    <path d="M0 0h28v32H0z" fill="none" />
    <path
      fill="currentColor"
      d="M14 0C8.486 0 4 4.486 4 10v3H2.5A2.503 2.503 0 0 0 0 15.5v14C0 30.878 1.122 32 2.5 32h23c1.378 0 2.5-1.122 2.5-2.5v-14c0-1.378-1.122-2.5-2.5-2.5H24v-3c0-5.514-4.486-10-10-10M5 10c0-4.962 4.038-9 9-9s9 4.038 9 9v3h-3v-3c0-3.309-2.691-6-6-6s-6 2.691-6 6v3H5zm14 3H9v-3c0-2.757 2.243-5 5-5s5 2.243 5 5zm-6.707 8l-5 5H2.707l5-5zm6 0l-5 5H8.707l5-5zm6 0l-5 5h-4.586l5-5zM27 21v5h-6.293l5-5zM1.293 26H1v-5h5.293zM25.5 31h-23c-.827 0-1.5-.673-1.5-1.5V27h26v2.5c0 .827-.673 1.5-1.5 1.5M27 15.5V20H1v-4.5c0-.827.673-1.5 1.5-1.5h23c.827 0 1.5.673 1.5 1.5"
    />
  </svg>
);

const PhoneIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 6.622c0-1.277.949-2.3 2.198-2.3h1.86a2.25 2.25 0 0 1 2.224 1.81c.204.9.497 1.77.868 2.593A2.25 2.25 0 0 1 8.878 11.14l-1.948 1.948a12.01 12.01 0 0 0 5.78 5.78l1.948-1.948a2.25 2.25 0 0 1 2.513-.48c.821.37 1.69.663 2.593.868a2.25 2.25 0 0 1 1.81 2.224v1.86c0 1.25-1.021 2.25-2.25 2.25h-.34c-11.75 0-21.25-9.5-21.25-21.25v-.34Z"
    />
  </svg>
);

const MapIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1 1 15 0Z"
    />
  </svg>
);

const LockIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
    />
  </svg>
);

const EyeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
    />
    <circle
      cx="12"
      cy="12"
      r="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const EyeSlashIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12c1.386 4.178 5.32 7.178 9.963 7.178 1.488 0 2.9-.308 4.185-.865m2.774-2.774a9.983 9.983 0 0 0 2.766-3.539c-1.386-4.178-5.32-7.178-9.963-7.178-1.488 0-2.9.308-4.185.865L12 12m0 0H8.25m3.75 0v3.75m9.75-9.75-16.5 16.5"
    />
  </svg>
);

const ShieldIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-6 h-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
    />
  </svg>
);

const CopyIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376A8.965 8.965 0 0 0 12 12.75c-.125 0-.25.004-.374.011m0 0A8.978 8.978 0 0 0 12 17.25c0 1.298-.274 2.532-.766 3.649m0 0A8.974 8.974 0 0 0 15.75 17.25M15.75 7.875v-.312c0-.621-.504-1.125-1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124M15.75 7.875A8.965 8.965 0 0 0 12 6.75c-.125 0-.25.004-.374.011"
    />
  </svg>
);

const RefreshIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
    />
  </svg>
);

// === Default initial configurations ===
const INITIAL_SETTINGS = {
  name: "الخشن",
  managerName: "الكابتن محمود",
  uniqueName: "alkhashen-gym",
  address: "بغداد، الكرادة، قرب ساحة التحريات",
  phone: "07701234567",
  logoUrl: "/images/logo.png",
  courseCoverUrl: "/workout-cover.png",
  password: "adminpassword123",
  expiresAt: "2027-12-31T23:59:59.000Z",
};

export default function SettingsPage() {
  const [settings, setSettings] = useState(null);
  const [activeTab, setActiveTab] = useState("general");
  const [isSaving, setIsSaving] = useState(false);
  const [logoUploading, setLogoUploading] = useState(false);
  const [coverUploading, setCoverUploading] = useState(false);

  // Password change states
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Load from database on mount
  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await getSettings();
        if (res.success) {
          setSettings(res.settings);
          localStorage.setItem("gym-settings", JSON.stringify(res.settings));
        } else {
          message.error(res.error || "فشل تحميل الإعدادات من الخادم");
        }
      } catch (err) {
        console.error("Settings load error:", err);
      }
    }
    loadSettings();
  }, []);

  if (!settings) {
    return <SettingsLoading />;
  }

  // Days count for expiry
  const expiryDate = new Date(settings.expiresAt);
  const today = new Date();
  const timeDiff = expiryDate.getTime() - today.getTime();
  const daysRemaining = Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24)));

  const handleInputChange = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFileUpload = async (field, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit (e.g. 10MB)
    if (file.size > 10 * 1024 * 1024) {
      message.error("حجم الصورة كبير جداً. يجب أن يكون أقل من 10 ميغابايت.");
      return;
    }

    const isLogo = field === "logoUrl";
    if (isLogo) setLogoUploading(true);
    else setCoverUploading(true);

    try {
      const url = await uploadToUploadcare(file);
      const res = await saveGymImage(field, url);
      if (res.success) {
        handleInputChange(field, url);

        // Update localStorage to instantly reflect changes in Sidebar/Header
        const saved = localStorage.getItem("gym-settings");
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            parsed[field] = url;
            localStorage.setItem("gym-settings", JSON.stringify(parsed));
          } catch (e) {
            console.error(e);
          }
        }

        message.success("تم رفع وحفظ الصورة بنجاح.");
        // Dispatch custom event to notify Sidebar/Header branding
        const event = new CustomEvent("gymSettingsUpdated");
        window.dispatchEvent(event);
      } else {
        message.error(res.error || "فشل حفظ الصورة في قاعدة البيانات.");
      }
    } catch (err) {
      console.error("Upload error:", err);
      message.error("فشل رفع الصورة. يرجى المحاولة مرة أخرى.");
    } finally {
      if (isLogo) setLogoUploading(false);
      else setCoverUploading(false);
    }
  };

  const handleResetImage = async (field) => {
    const defaultValue =
      field === "logoUrl" ? "/images/logo.png" : "/workout-cover.png";
    try {
      const res = await saveGymImage(field, defaultValue);
      if (res.success) {
        handleInputChange(field, defaultValue);

        // Update localStorage to instantly reflect changes in Sidebar/Header
        const saved = localStorage.getItem("gym-settings");
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            parsed[field] = defaultValue;
            localStorage.setItem("gym-settings", JSON.stringify(parsed));
          } catch (e) {
            console.error(e);
          }
        }

        message.success("تمت استعادة الصورة الافتراضية وحفظها.");
        // Dispatch custom event to notify Sidebar/Header branding
        const event = new CustomEvent("gymSettingsUpdated");
        window.dispatchEvent(event);
      } else {
        message.error(res.error || "فشل حفظ الصورة في قاعدة البيانات.");
      }
    } catch (err) {
      console.error("Reset error:", err);
      message.error("حدث خطأ أثناء استعادة الصورة.");
    }
  };

  const handleSave = async () => {
    const { currentPassword, newPassword, confirmPassword } = passwordForm;

    if (currentPassword || newPassword || confirmPassword) {
      if (!currentPassword || !newPassword || !confirmPassword) {
        message.error(
          "لتغيير كلمة المرور، يرجى ملء كافة حقول كلمة المرور (الحالية، الجديدة، وتأكيدها)."
        );
        return;
      }
      if (newPassword.length < 6) {
        message.error(
          "يجب أن تكون كلمة المرور الجديدة مكونة من 6 أحرف على الأقل."
        );
        return;
      }
      if (newPassword !== confirmPassword) {
        message.error("كلمة المرور الجديدة وتأكيد كلمة المرور غير متطابقتين.");
        return;
      }
    }

    setIsSaving(true);
    try {
      const res = await saveSettings({
        ...settings,
        currentPassword,
        newPassword,
      });

      if (res.success) {
        localStorage.setItem("gym-settings", JSON.stringify(res.settings));
        setSettings(res.settings);
        setPasswordForm({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
        message.success("تم حفظ إعدادات الصالة بنجاح!");

        // Dispatch custom event to notify Sidebar/Header branding
        const event = new CustomEvent("gymSettingsUpdated");
        window.dispatchEvent(event);
      } else {
        message.error(res.error || "فشل حفظ الإعدادات");
      }
    } catch (err) {
      console.error("Save settings error:", err);
      message.error("حدث خطأ أثناء الحفظ. يرجى المحاولة لاحقاً.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopySubdomain = () => {
    const link = `${settings.uniqueName}.alkhashen.com`;
    navigator.clipboard.writeText(link);
    message.success("تم نسخ رابط النادي إلى الحافظة!");
  };

  const tabs = [
    { id: "general", label: "البيانات العامة", icon: <GeneralIcon /> },
    { id: "branding", label: "الهوية البصرية", icon: <BrandingIcon /> },
    { id: "security", label: "الحماية والنظام", icon: <SecurityIcon /> },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="text-2xl font-black"
          >
            إعدادات الصالة الرياضية
          </h1>
          <p
            style={{ color: "var(--text-secondary)" }}
            className="text-sm mt-1"
          >
            إدارة البيانات الأساسية، وتصميم الهوية البصرية، ومراقبة اشتراك الـ
            SaaS
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving || logoUploading || coverUploading}
          style={{
            background: "var(--accent-violet)",
            // boxShadow: "0 6px 20px rgba(124, 58, 237, 0.35)",
            opacity: isSaving || logoUploading || coverUploading ? 0.7 : 1,
          }}
          className="w-full md:w-auto justify-center px-8 py-3 text-[var(--accent-text-solid)] rounded-2xl text-[14px] font-black cursor-pointer hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 select-none"
        >
          {isSaving ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
              <span>جاري الحفظ...</span>
            </>
          ) : logoUploading || coverUploading ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
              <span>جاري رفع الصور...</span>
            </>
          ) : (
            <span>حفظ التغييرات</span>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Sidebar Nav Tabs */}
        <div
          style={{
            background: "var(--bg-glass-bright)",
            border: "1px solid var(--border-color)",
            borderRadius: "20px",
            boxShadow: "var(--shadow-main)",
          }}
          className="p-1.5 sm:p-2.5 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 lg:gap-1.5 lg:col-span-1 custom-scroll select-none w-full"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: "transparent",
                  border: "none",
                  position: "relative",
                }}
                className={`flex-shrink-0 lg:w-full flex items-center justify-center lg:justify-start gap-2 sm:gap-3 px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-[13.5px] sm:text-[15px] font-bold transition-all text-right cursor-pointer select-none outline-none ${
                  isActive
                    ? "text-[var(--accent-text-solid)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSettingsTab"
                    style={{ background: "var(--accent-violet)" }}
                    className="absolute inset-0 rounded-xl sm:rounded-2xl z-0"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
                <span
                  style={{ position: "relative", zIndex: 10 }}
                  className="flex items-center gap-2 sm:gap-3 w-full"
                >
                  <span
                    className={
                      isActive
                        ? "text-[var(--accent-text-solid)]"
                        : "text-[var(--text-muted)]"
                    }
                  >
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Form Panel container */}
        <div
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            borderRadius: "28px",
            boxShadow: "var(--shadow-main)",
          }}
          className="p-4 sm:p-6 md:p-8 lg:col-span-3 min-h-[480px] flex flex-col"
        >
          {/* TAB 1: General Info */}
          {activeTab === "general" && (
            <div className="flex flex-col gap-6 animate-fadeIn">
              <div className="border-b border-[var(--border-color)] pb-4">
                <h3 className="text-[17px] font-black text-[var(--text-primary)]">
                  البيانات العامة للنادي
                </h3>
                <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
                  المعلومات التي تظهر للاعبين في لوحة التحكم وتقارير التدريب
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Gym Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-bold text-[var(--text-secondary)]">
                    اسم النادي الرياضي
                  </label>
                  <input
                    type="text"
                    value={settings.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    style={{
                      background: "var(--bg-primary)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                    className="h-12 px-4 rounded-xl text-[14px] font-semibold focus:outline-none focus:border-[var(--accent-violet)] focus:ring-1 focus:ring-[var(--accent-violet)] transition-all"
                    placeholder="مثال: نادي الذهب للياقة البدنية"
                  />
                </div>

                {/* Captain Manager Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-bold text-[var(--text-secondary)]">
                    اسم المدير أو الكابتن المسؤول
                  </label>
                  <input
                    type="text"
                    value={settings.managerName}
                    onChange={(e) =>
                      handleInputChange("managerName", e.target.value)
                    }
                    style={{
                      background: "var(--bg-primary)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                    className="h-12 px-4 rounded-xl text-[14px] font-semibold focus:outline-none focus:border-[var(--accent-violet)] focus:ring-1 focus:ring-[var(--accent-violet)] transition-all"
                    placeholder="مثال: الكابتن محمود السعدي"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-bold text-[var(--text-secondary)] flex items-center gap-1.5">
                    <PhoneIcon />
                    <span>رقم الهاتف المعتمد</span>
                  </label>
                  <input
                    type="tel"
                    value={settings.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    style={{
                      background: "var(--bg-primary)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-primary)",
                      direction: "ltr",
                      textAlign: "right",
                    }}
                    className="h-12 px-4 rounded-xl text-[14px] font-semibold focus:outline-none focus:border-[var(--accent-violet)] focus:ring-1 focus:ring-[var(--accent-violet)] transition-all"
                    placeholder="077XXXXXXXX"
                  />
                </div>

                {/* Address */}
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-bold text-[var(--text-secondary)] flex items-center gap-1.5">
                    <MapIcon />
                    <span>عنوان النادي</span>
                  </label>
                  <input
                    type="text"
                    value={settings.address}
                    onChange={(e) =>
                      handleInputChange("address", e.target.value)
                    }
                    style={{
                      background: "var(--bg-primary)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                    className="h-12 px-4 rounded-xl text-[14px] font-semibold focus:outline-none focus:border-[var(--accent-violet)] focus:ring-1 focus:ring-[var(--accent-violet)] transition-all"
                    placeholder="المحافظة، المنطقة، أقرب نقطة دالة"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Visual Branding */}
          {activeTab === "branding" && (
            <div className="flex flex-col gap-6 animate-fadeIn">
              <div className="border-b border-[var(--border-color)] pb-4">
                <h3 className="text-[17px] font-black text-[var(--text-primary)]">
                  الهوية البصرية واللوغو
                </h3>
                <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
                  تخصيص شعار النادي وصور الأغلفة للتقارير والطباعة والواجهات
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Logo Uploader */}
                <div
                  style={{
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "20px",
                  }}
                  className="p-5 flex flex-col gap-4 items-center text-center relative"
                >
                  <span className="text-[12.5px] font-bold text-[var(--text-secondary)] self-start">
                    شعار النادي (لوغو دائري)
                  </span>

                  <div
                    style={{
                      border: "2px dashed var(--border-bright)",
                      background: "var(--bg-secondary)",
                    }}
                    className="w-32 h-32 rounded-full overflow-hidden flex items-center justify-center relative group shadow-sm transition-all"
                  >
                    {settings.logoUrl ? (
                      <img
                        src={settings.logoUrl}
                        alt="Logo"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-[var(--text-muted)] text-[12px] font-bold">
                        بلا شعار
                      </span>
                    )}
                    {!logoUploading && (
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all cursor-pointer">
                        <label
                          htmlFor="logo-file"
                          className="text-white text-[12px] font-black cursor-pointer w-full h-full flex items-center justify-center"
                        >
                          تعديل الصورة
                        </label>
                      </div>
                    )}
                    {logoUploading && (
                      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center z-10">
                        <div className="w-6 h-6 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                        <span className="text-white text-[10px] mt-1 font-bold">
                          جاري الرفع...
                        </span>
                      </div>
                    )}
                  </div>

                  <input
                    type="file"
                    id="logo-file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload("logoUrl", e)}
                    disabled={logoUploading}
                    className="hidden"
                  />

                  <div className="flex gap-2 w-full mt-2">
                    <label
                      htmlFor="logo-file"
                      style={{
                        background: "var(--bg-glass-bright)",
                        border: "1px solid var(--border-color)",
                        color: "var(--text-primary)",
                        pointerEvents: logoUploading ? "none" : "auto",
                        opacity: logoUploading ? 0.6 : 1,
                      }}
                      className="flex-1 py-2.5 rounded-xl text-[12px] font-bold cursor-pointer text-center hover:bg-white/5 active:scale-95 transition-all select-none"
                    >
                      {logoUploading ? "جاري الرفع..." : "رفع صورة جديدة"}
                    </label>
                    <button
                      onClick={() => handleResetImage("logoUrl")}
                      disabled={logoUploading}
                      style={{
                        background: "rgba(239, 68, 68, 0.08)",
                        color: "#ef4444",
                        border: "1px solid rgba(239, 68, 68, 0.15)",
                        opacity: logoUploading ? 0.5 : 1,
                        cursor: logoUploading ? "not-allowed" : "pointer",
                      }}
                      className="px-3 py-2.5 rounded-xl hover:bg-red-500 hover:text-white transition-all active:scale-95 flex items-center justify-center"
                      title="استعادة الافتراضي"
                    >
                      <RefreshIcon />
                    </button>
                  </div>
                </div>

                {/* Course Cover Uploader */}
                <div
                  style={{
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "20px",
                  }}
                  className="p-5 flex flex-col gap-4 items-center text-center relative"
                >
                  <span className="text-[12.5px] font-bold text-[var(--text-secondary)] self-start">
                    صورة غلاف الكورسات والمناهج
                  </span>

                  <div
                    style={{
                      border: "2px dashed var(--border-bright)",
                      background: "var(--bg-secondary)",
                      borderRadius: "16px",
                    }}
                    className="w-full h-32 overflow-hidden flex items-center justify-center relative group shadow-sm transition-all"
                  >
                    {settings.courseCoverUrl ? (
                      <img
                        src={settings.courseCoverUrl}
                        alt="Cover"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-[var(--text-muted)] text-[12px] font-bold">
                        بلا غلاف
                      </span>
                    )}
                    {!coverUploading && (
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all cursor-pointer">
                        <label
                          htmlFor="cover-file"
                          className="text-white text-[12px] font-black cursor-pointer w-full h-full flex items-center justify-center"
                        >
                          تعديل الغلاف
                        </label>
                      </div>
                    )}
                    {coverUploading && (
                      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center z-10">
                        <div className="w-6 h-6 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                        <span className="text-white text-[10px] mt-1 font-bold">
                          جاري الرفع...
                        </span>
                      </div>
                    )}
                  </div>

                  <input
                    type="file"
                    id="cover-file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload("courseCoverUrl", e)}
                    disabled={coverUploading}
                    className="hidden"
                  />

                  <div className="flex gap-2 w-full mt-2">
                    <label
                      htmlFor="cover-file"
                      style={{
                        background: "var(--bg-glass-bright)",
                        border: "1px solid var(--border-color)",
                        color: "var(--text-primary)",
                        pointerEvents: coverUploading ? "none" : "auto",
                        opacity: coverUploading ? 0.6 : 1,
                      }}
                      className="flex-1 py-2.5 rounded-xl text-[12px] font-bold cursor-pointer text-center hover:bg-white/5 active:scale-95 transition-all select-none"
                    >
                      {coverUploading ? "جاري الرفع..." : "رفع صورة جديدة"}
                    </label>
                    <button
                      onClick={() => handleResetImage("courseCoverUrl")}
                      disabled={coverUploading}
                      style={{
                        background: "rgba(239, 68, 68, 0.08)",
                        color: "#ef4444",
                        border: "1px solid rgba(239, 68, 68, 0.15)",
                        opacity: coverUploading ? 0.5 : 1,
                        cursor: coverUploading ? "not-allowed" : "pointer",
                      }}
                      className="px-3 py-2.5 rounded-xl hover:bg-red-500 hover:text-white transition-all active:scale-95 flex items-center justify-center"
                      title="استعادة الافتراضي"
                    >
                      <RefreshIcon />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Security & Subscription */}
          {activeTab === "security" && (
            <div className="flex flex-col gap-6 animate-fadeIn">
              <div className="border-b border-[var(--border-color)] pb-4">
                <h3 className="text-[17px] font-black text-[var(--text-primary)]">
                  الحماية والاشتراك بالنظام
                </h3>
                <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
                  تأمين لوحة التحكم، وإظهار معلومات النطاق الفريد واشتراك الـ
                  SaaS
                </p>
              </div>

              {/* Subdomain (Read Only!) */}
              {/* <div className="flex flex-col gap-2">
                <label className="text-[13px] font-bold text-[var(--text-secondary)] flex items-center gap-1.5">
                  <LockIcon />
                  <span>الاسم الفريد بالنظام (النطاق الفرعي)</span>
                  <span className="text-[11px] font-semibold text-[#ef4444] bg-red-500/10 px-2 py-0.5 rounded-md">(غير قابل للتعديل)</span>
                </label>
                <div
                  style={{
                    background: "var(--bg-elevated)",
                    border: "1px solid var(--border-color)",
                  }}
                  className="flex items-center h-12 px-4 rounded-xl justify-between gap-3 text-[14px]"
                >
                  <span style={{ color: "var(--text-muted)" }} className="font-mono font-bold select-all">
                    {settings.uniqueName}.alkhashen.com
                  </span>
                  <button
                    onClick={handleCopySubdomain}
                    style={{
                      background: "var(--bg-secondary)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-secondary)",
                    }}
                    className="p-1.5 rounded-lg hover:text-[var(--accent-violet)] transition-colors active:scale-95 flex items-center justify-center cursor-pointer"
                    title="نسخ الرابط"
                  >
                    <CopyIcon />
                  </button>
                </div>
              </div> */}

              {/* Password Change Fields */}
              <div
                className="flex flex-col gap-4 mt-2 p-5 rounded-2xl"
                style={{
                  background: "var(--bg-primary)",
                  border: "1px solid var(--border-color)",
                }}
              >
                <h4 className="text-[14.5px] font-black text-[var(--text-primary)] mb-1">
                  تغيير كلمة مرور لوحة التحكم
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Current Password */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[12.5px] font-bold text-[var(--text-secondary)]">
                      كلمة المرور الحالية
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? "text" : "password"}
                        value={passwordForm.currentPassword}
                        onChange={(e) =>
                          setPasswordForm((prev) => ({
                            ...prev,
                            currentPassword: e.target.value,
                          }))
                        }
                        style={{
                          background: "var(--bg-secondary)",
                          border: "1px solid var(--border-color)",
                          color: "var(--text-primary)",
                          direction: "ltr",
                          textAlign: "right",
                        }}
                        className="w-full h-11 pl-10 pr-3 rounded-lg text-[13px] font-semibold focus:outline-none focus:border-[var(--accent-violet)] transition-all"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowCurrentPassword(!showCurrentPassword)
                        }
                        style={{ color: "var(--text-muted)" }}
                        className="absolute left-3 top-1/2 -translate-y-1/2 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                      >
                        {showCurrentPassword ? <EyeSlashIcon /> : <EyeIcon />}
                      </button>
                    </div>
                  </div>

                  {/* New Password */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[12.5px] font-bold text-[var(--text-secondary)]">
                      كلمة المرور الجديدة
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? "text" : "password"}
                        value={passwordForm.newPassword}
                        onChange={(e) =>
                          setPasswordForm((prev) => ({
                            ...prev,
                            newPassword: e.target.value,
                          }))
                        }
                        style={{
                          background: "var(--bg-secondary)",
                          border: "1px solid var(--border-color)",
                          color: "var(--text-primary)",
                          direction: "ltr",
                          textAlign: "right",
                        }}
                        className="w-full h-11 pl-10 pr-3 rounded-lg text-[13px] font-semibold focus:outline-none focus:border-[var(--accent-violet)] transition-all"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        style={{ color: "var(--text-muted)" }}
                        className="absolute left-3 top-1/2 -translate-y-1/2 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                      >
                        {showNewPassword ? <EyeSlashIcon /> : <EyeIcon />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm New Password */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[12.5px] font-bold text-[var(--text-secondary)]">
                      تأكيد كلمة المرور الجديدة
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={passwordForm.confirmPassword}
                        onChange={(e) =>
                          setPasswordForm((prev) => ({
                            ...prev,
                            confirmPassword: e.target.value,
                          }))
                        }
                        style={{
                          background: "var(--bg-secondary)",
                          border: "1px solid var(--border-color)",
                          color: "var(--text-primary)",
                          direction: "ltr",
                          textAlign: "right",
                        }}
                        className="w-full h-11 pl-10 pr-3 rounded-lg text-[13px] font-semibold focus:outline-none focus:border-[var(--accent-violet)] transition-all"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        style={{ color: "var(--text-muted)" }}
                        className="absolute left-3 top-1/2 -translate-y-1/2 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                      >
                        {showConfirmPassword ? <EyeSlashIcon /> : <EyeIcon />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subscription info (Read Only!) */}
              <div
                style={{
                  background:
                    "linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(124, 58, 237, 0.05) 100%)",
                  border: "1px solid rgba(16, 185, 129, 0.2)",
                  borderRadius: "20px",
                }}
                className="p-5 flex items-start gap-4 mt-4"
              >
                <div
                  style={{
                    background: "rgba(16, 185, 129, 0.15)",
                    color: "var(--accent-emerald)",
                  }}
                  className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                >
                  <ShieldIcon />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-[15px] font-black text-[var(--text-primary)]">
                      حالة اشتراك الصالة بالنظام
                    </h4>
                    <span className="text-[10px] font-extrabold text-white bg-[var(--accent-emerald)] px-2 py-0.5 rounded-full uppercase tracking-wider">
                      نشط (VIP)
                    </span>
                  </div>

                  <p className="text-[12.5px] text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                    ينتهي اشتراك الصالة المعتمد في نظام الـ SaaS بتاريخ{" "}
                    <strong style={{ color: "var(--text-primary)" }}>
                      {new Date(settings.expiresAt).toLocaleDateString(
                        "ar-IQ",
                        {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        }
                      )}
                    </strong>
                    .
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <span
                      style={{
                        background: "rgba(16, 185, 129, 0.1)",
                        color: "var(--accent-emerald)",
                        border: "1px solid rgba(16, 185, 129, 0.2)",
                      }}
                      className="text-[11.5px] font-black px-3 py-1 rounded-lg"
                    >
                      متبقي {daysRemaining} يوم على التجديد
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
