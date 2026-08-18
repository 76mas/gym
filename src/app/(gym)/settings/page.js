"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { message } from "antd";
import { motion } from "framer-motion";

// Server Actions
import { getSettings, saveSettings, saveGymImage } from "./action";
import { getShopInfo, updateShopInfo } from "@/app/shopadmin/settings/action";

// Loading component
import SettingsLoading from "@/components/loadingpages/settings";

// Tab Components
import GeneralTab from "./tabs/GeneralTab";
import BrandingTab from "./tabs/BrandingTab";
import SecurityTab from "./tabs/SecurityTab";
import ShopInfoTab from "./tabs/ShopInfoTab";
import ShippingTab from "./tabs/ShippingTab";
import SocialTab from "./tabs/SocialTab";

const UPLOADCARE_PUB_KEY = process.env.NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY;
const UPLOADCARE_CDN_BASE =
  process.env.NEXT_PUBLIC_UPLOADCARE_CDN_BASE ?? "https://ucarecdn.com";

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
    className="w-5 h-5"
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
    className="w-5 h-5"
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
    className="w-5 h-5"
    viewBox="0 0 28 32"
  >
    <path d="M0 0h28v32H0z" fill="none" />
    <path
      fill="currentColor"
      d="M14 0C8.486 0 4 4.486 4 10v3H2.5A2.503 2.503 0 0 0 0 15.5v14C0 30.878 1.122 32 2.5 32h23c1.378 0 2.5-1.122 2.5-2.5v-14c0-1.378-1.122-2.5-2.5-2.5H24v-3c0-5.514-4.486-10-10-10M5 10c0-4.962 4.038-9 9-9s9 4.038 9 9v3h-3v-3c0-3.309-2.691-6-6-6s-6 2.691-6 6v3H5zm14 3H9v-3c0-2.757 2.243-5 5-5s5 2.243 5 5zm-6.707 8l-5 5H2.707l5-5zm6 0l-5 5H8.707l5-5zm6 0l-5 5h-4.586l5-5zM27 21v5h-6.293l5-5zM1.293 26H1v-5h5.293zM25.5 31h-23c-.827 0-1.5-.673-1.5-1.5V27h26v2.5c0 .827-.673 1.5-1.5 1.5M27 15.5V20H1v-4.5c0-.827.673-1.5 1.5-1.5h23c.827 0 1.5.673 1.5 1.5"
    />
  </svg>
);

const ShopIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={"1.4em"}
    height={"1.4em"}
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
      <path d="M23.948 7.466A10.2 10.2 0 0 0 22.27 2.99a9.7 9.7 0 0 0-1.439-1.359c-.879-.639-14.024-.589-17.21-.09a.34.34 0 0 0 .1.67c.759-.1 1.877-.17 3.166-.21a19.4 19.4 0 0 0-1 4.635l-1.507.35c-1.15.1-2.218-.18-3.407.07c.43-1.5.985-2.96 1.659-4.366a.3.3 0 0 0-.19-.35c-.25-.09-.43.09-.78.91C.855 5.119-.114 6.986.075 8.914c.28 2.917 3.826 3.556 5.574 1.13l.24-.36a2.647 2.647 0 0 0 2.827 2.547a3.89 3.89 0 0 0 3.336-2.168c1.159 2.697 4.775 3.536 5.904 0a3.356 3.356 0 0 0 5.993-2.597m-7.352-5.354c.019 1.531.14 3.06.36 4.575c-.81 0-3.716-.07-4.355-.1a31 31 0 0 0 0-4.605c1.418.01 2.796.07 3.995.13m-8.99-.12h4.355a28 28 0 0 0-.42 4.555c-2.576-.17-3.366-.36-4.524-.13c.17-.899.589-4.425.589-4.425M5.608 8.445c-.62.939-.999 1.768-1.998 2.138a1.998 1.998 0 0 1-2.806-1.75q-.075-.584 0-1.168a.2.2 0 0 0 .08 0c1.068-.19 2.387.19 3.556.12l1.358-.17a1.8 1.8 0 0 1-.15.819zm5.354 1.338c-.849 1.489-2.996 1.928-3.766.7a5.1 5.1 0 0 1-.409-2.997c1.798-.23 2.108.06 4.775.15c.05.849.16.44-.6 2.147m4.615 1.459a2.6 2.6 0 0 1-2.427-1.479c-.23-.41-.32-1.058-.73-1.448c-.09-.05-.09.07 0-.63c1.529 0 2.678 0 4.675-.11c.23 1.2-.409 3.497-1.528 3.667zm7.062-2.258a2.258 2.258 0 0 1-3.506.69a3.2 3.2 0 0 1-1.109-2.148l2.358-.1a.34.34 0 1 0 0-.68h-2.377a25 25 0 0 0-.69-4.554c1 .06 1.768.12 2.328.19c.29 0 .57.22.629.13a5.26 5.26 0 0 1 1.998 2.696c.42 1.23.889 2.558.37 3.776M3.021 14.428a.38.38 0 0 0-.58.27c0 .08-.279 2.757-.239 3.486c0 .42 0 .85.37 1.069c1.678.909 3.696.32 5.354.51c.769.07 1.868.289 2.327-.39c.32-.47.06-1.269.05-1.678c0-1.609.27-4.126-.999-4.276c0 0-2.997.06-3.915-.07c-.73-.01-1.46.051-2.178.18a.31.31 0 0 0-.2.34c.08.65 1.199 0 2.258.25c.27 0 .539.08.809.11c-.07.469-.16 1.268-.18 1.847a16 16 0 0 0-2.927.25v-.32c.08-1.678.11-1.488.05-1.578m6.333 4.345c-.05.14-1.129-.13-1.318-.15h-1.21q.116-.714.14-1.438c2.068-.14 2.058-.06 2.208-.09c-.06.566.001 1.138.18 1.678m-.21-4.345a9 9 0 0 1 .08 1.948a10 10 0 0 0-2.257-.25a16 16 0 0 0-.29-1.848c2.208.15 2.288.33 2.467.15m-3.176 2.787c0 .23.06.47.08.7c.12.759.12.699.1.789a6.76 6.76 0 0 1-3.177-.21v-1.558c.09.04 2.467.26 2.997.28m8.69 1.118c-.869-.41-.999 2.098-.25 2.098a.34.34 0 0 0 .34-.34c.36-1.119-.01-1.718-.09-1.758" />
      <path d="M13.03 20.821c.09-.999.19-2.247.36-3.246a2.547 2.547 0 0 1 2.567-2.188c2.297-.07 2.367 2.507 2.657 4.585c.13 1.049 1.089 1.289.999 0s-.31-2.088-.36-2.277a5.6 5.6 0 0 0-1.298-2.667a3.386 3.386 0 0 0-4.436.12c-1.148.998-1.278 2.167-1.428 3.606c-.08.749.07.819 0 1.388c-.13 1.049.68 1.528.939.68" />
      <path d="M23.538 16.296c-.08-1.828-.37-2.917-.39-4.765a.34.34 0 0 0-.678 0c0 1.878.709 7.202.06 9.29c0 .14-.32.55-.2.66c-.1 0-14.604.28-16.562.29c-.999 0-3.906 0-4.775-.12c-.27-4.436-.31-1.619-.27-10.51a.3.3 0 1 0-.599 0c0 1.859-.28 7.303 0 8.99c0 .38-.06 1.779.22 2.169c.82 1.128 21.736.14 21.886.13c1.119-.1.999-.74 1.189-1.33c.18-.818.25-1.727.12-4.804" />
    </g>
  </svg>
);

const DeliveryIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 20 20"
  >
    <path d="M0 0h20v20H0z" fill="none" />
    <path
      fill="currentColor"
      d="M1.36 17.23c.752 0 1.362.62 1.362 1.386s-.61 1.386-1.361 1.386c-.752 0-1.361-.62-1.361-1.386s.61-1.385 1.36-1.385m15.423 0c.752 0 1.36.62 1.36 1.386s-.608 1.386-1.36 1.386c-.751 0-1.36-.62-1.36-1.386s.609-1.385 1.36-1.385M19.972.498a.695.695 0 0 1-.46.86c-.714.215-1.178.486-1.405.783c-.239.313-.37.696-.393 1.131v9.561c-.04 1.114-.297 1.992-.798 2.62c-.521.656-1.321 1.025-2.424 1.132H3.55c-.977 0-1.784-.255-2.396-.782s-.99-1.29-1.145-2.26L0 13.432v-5.94c.046-1.03.369-1.88.977-2.516c.619-.645 1.483-.975 2.573-1.005h9.518c.376 0 .68.31.68.692a.687.687 0 0 1-.68.693h-9.5c-.74.02-1.266.221-1.617.588c-.36.376-.56.901-.59 1.579v5.85c.11.634.336 1.081.672 1.37c.345.298.842.455 1.517.455l10.875.003c.701-.07 1.166-.284 1.434-.622c.29-.364.464-.96.494-1.773v-9.57c.038-.747.264-1.403.68-1.948c.429-.56 1.131-.97 2.094-1.26a.68.68 0 0 1 .845.468m-6.904 11.04c.376 0 .68.31.68.692a.687.687 0 0 1-.68.693H4.759a.687.687 0 0 1-.68-.693c0-.383.305-.693.68-.693zm0-3.696c.376 0 .68.31.68.693a.687.687 0 0 1-.68.693H4.759a.687.687 0 0 1-.68-.693c0-.382.305-.693.68-.693z"
    />
  </svg>
);

const SocialIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-5 h-5"
    viewBox="0 0 512 512"
  >
    <path d="M0 0h512v512H0z" fill="none" />
    <path
      fill="currentColor"
      d="M378 324a69.78 69.78 0 0 0-48.83 19.91L202 272.41a69.7 69.7 0 0 0 0-32.82l127.13-71.5A69.76 69.76 0 1 0 308.87 129l-130.13 73.2a70 70 0 1 0 0 107.56L308.87 383A70 70 0 1 0 378 324"
    />
  </svg>
);

function SettingsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [settings, setSettings] = useState(null);
  const [shopSettings, setShopSettings] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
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

  // Load settings on mount
  useEffect(() => {
    async function loadAllSettings() {
      try {
        const gymRes = await getSettings();

        if (gymRes.success) {
          setSettings(gymRes.settings);
          setCurrentUser(gymRes.currentUser);
          localStorage.setItem("gym-settings", JSON.stringify(gymRes.settings));

          if (gymRes.currentUser?.isAdmin) {
            setActiveTab("security");
            setShopSettings({}); // dummy for admin to pass loading check
          } else {
            // Gym owner: load shop settings as well
            const shopRes = await getShopInfo();
            if (shopRes.success && shopRes.data) {
              setShopSettings(shopRes.data);
            } else {
              setShopSettings({});
            }
          }
        } else {
          message.error(gymRes.error || "فشل تحميل الإعدادات");
        }
      } catch (err) {
        console.error("Settings load error:", err);
      }
    }
    loadAllSettings();
  }, []);

  // Set active tab from query param if available (only if not admin)
  useEffect(() => {
    if (currentUser?.isAdmin) {
      setActiveTab("security");
      return;
    }
    const tabParam = searchParams.get("tab");
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [searchParams, currentUser]);

  if (!settings || !shopSettings) {
    return <SettingsLoading />;
  }

  const isAdmin = currentUser?.isAdmin;

  // Days count for expiry
  const expiryDate = settings.expiresAt
    ? new Date(settings.expiresAt)
    : new Date();
  const today = new Date();
  const timeDiff = expiryDate.getTime() - today.getTime();
  const daysRemaining = Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24)));

  // Handlers for Gym settings
  const handleInputChange = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handlers for Shop settings
  const handleShopChange = (field, value) => {
    setShopSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSocialChange = (index, value) => {
    setShopSettings((prev) => {
      const currentLinks = Array.isArray(prev.soicalLinks)
        ? [...prev.soicalLinks]
        : ["", "", "", ""];
      currentLinks[index] = value;
      return {
        ...prev,
        soicalLinks: currentLinks,
      };
    });
  };

  // Image Upload / Reset
  const handleFileUpload = async (field, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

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

        const saved = localStorage.getItem("gym-settings");
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            parsed[field] = url;
            localStorage.setItem("gym-settings", JSON.stringify(parsed));
          } catch (err) {
            console.error(err);
          }
        }

        message.success("تم رفع وحفظ الصورة بنجاح.");
        window.dispatchEvent(new CustomEvent("gymSettingsUpdated"));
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

        const saved = localStorage.getItem("gym-settings");
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            parsed[field] = defaultValue;
            localStorage.setItem("gym-settings", JSON.stringify(parsed));
          } catch (err) {
            console.error(err);
          }
        }

        message.success("تمت استعادة الصورة الافتراضية وحفظها.");
        window.dispatchEvent(new CustomEvent("gymSettingsUpdated"));
      } else {
        message.error(res.error || "فشل حفظ الصورة في قاعدة البيانات.");
      }
    } catch (err) {
      console.error("Reset error:", err);
      message.error("حدث خطأ أثناء استعادة الصورة.");
    }
  };

  // Unified Save All
  const handleSaveAll = async () => {
    const { currentPassword, newPassword, confirmPassword } = passwordForm;

    // في حال كان الحساب أدمن: تغيير كلمة المرور فقط
    if (isAdmin) {
      if (!currentPassword || !newPassword || !confirmPassword) {
        message.error("يرجى ملء كافة حقول كلمة المرور (الحالية، الجديدة، وتأكيدها).");
        return;
      }
      if (newPassword.length < 6) {
        message.error("يجب أن تكون كلمة المرور الجديدة مكونة من 6 أحرف على الأقل.");
        return;
      }
      if (newPassword !== confirmPassword) {
        message.error("كلمة المرور الجديدة وتأكيد كلمة المرور غير متطابقتين.");
        return;
      }

      setIsSaving(true);
      try {
        const res = await saveSettings({
          currentPassword,
          newPassword,
        });

        if (res.success) {
          message.success(res.message || "تم تغيير كلمة المرور بنجاح!");
          setPasswordForm({
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
          });
        } else {
          message.error(res.error || "فشل تغيير كلمة المرور");
        }
      } catch (err) {
        console.error("Admin save password error:", err);
        message.error("حدث خطأ أثناء حفظ كلمة المرور.");
      } finally {
        setIsSaving(false);
      }
      return;
    }

    // للمالك / Super Admin: حفظ كامل الإعدادات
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
      // Save Gym settings & Shop settings in parallel
      const [gymRes, shopRes] = await Promise.all([
        saveSettings({
          ...settings,
          currentPassword,
          newPassword,
        }),
        updateShopInfo({
          name: shopSettings.name,
          description: shopSettings.description,
          phoneNumbers: shopSettings.phoneNumbers,
          deliveryPrice: shopSettings.deliveryPrice,
          acceptOrders: shopSettings.acceptOrders,
          soicalLinks: shopSettings.soicalLinks,
          countUp: shopSettings.countUp,
        }),
      ]);

      let errorEncountered = false;

      if (gymRes.success) {
        if (gymRes.settings) {
          localStorage.setItem("gym-settings", JSON.stringify(gymRes.settings));
          setSettings(gymRes.settings);
        }
        setPasswordForm({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
        window.dispatchEvent(new CustomEvent("gymSettingsUpdated"));
      } else {
        errorEncountered = true;
        message.error(gymRes.error || "فشل حفظ إعدادات الصالة");
      }

      if (shopRes.success) {
        if (shopRes.data) setShopSettings(shopRes.data);
      } else {
        errorEncountered = true;
        message.error(shopRes.message || "فشل حفظ إعدادات المتجر");
      }

      if (!errorEncountered) {
        message.success("تم حفظ كافة الإعدادات (الصالة والمتجر) بنجاح!");
      }
    } catch (err) {
      console.error("Save all settings error:", err);
      message.error("حدث خطأ أثناء الحفظ. يرجى المحاولة لاحقاً.");
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = isAdmin
    ? [{ id: "security", label: "تغيير كلمة المرور", icon: <SecurityIcon /> }]
    : [
        { id: "general", label: "البيانات العامة", icon: <GeneralIcon /> },
        { id: "branding", label: "الهوية البصرية", icon: <BrandingIcon /> },
        { id: "security", label: "الحماية والنظام", icon: <SecurityIcon /> },
        { id: "shop-info", label: "معلومات المتجر", icon: <ShopIcon /> },
        { id: "shipping", label: "الشحن والطلبات", icon: <DeliveryIcon /> },
        { id: "social", label: "التواصل الاجتماعي", icon: <SocialIcon /> },
      ];

  return (
    <div className="w-full pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="text-2xl font-black"
          >
            {isAdmin ? "إعدادات الحساب" : "إعدادات النظام والخدمات"}
          </h1>
          <p
            style={{ color: "var(--text-secondary)" }}
            className="text-sm mt-1"
          >
            {isAdmin
              ? "تغيير كلمة المرور وتأمين حساب المشرف الخاص بك"
              : "إدارة البيانات الأساسية للنادي، الهوية البصرية، وإعدادات المتجر الإلكتروني"}
          </p>
        </div>

        <button
          onClick={handleSaveAll}
          disabled={isSaving || logoUploading || coverUploading}
          style={{
            background: "var(--accent-violet)",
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
            <span>{isAdmin ? "تحديث كلمة المرور" : "حفظ التغييرات"}</span>
          )}
        </button>
      </div>

      <div className={`grid grid-cols-1 ${isAdmin ? "" : "lg:grid-cols-4"} gap-8 items-start`}>
        {/* Sidebar Nav Tabs */}
        {!isAdmin && (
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
                  onClick={() => {
                    setActiveTab(tab.id);
                    router.replace(`/settings?tab=${tab.id}`, { scroll: false });
                  }}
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
        )}

        {/* Form Panel container */}
        <div
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            borderRadius: "28px",
            boxShadow: "var(--shadow-main)",
          }}
          className={`p-4 sm:p-6 md:p-8 ${isAdmin ? "w-full" : "lg:col-span-3"} min-h-[480px] flex flex-col`}
        >
          {activeTab === "general" && !isAdmin && (
            <GeneralTab
              settings={settings}
              handleInputChange={handleInputChange}
            />
          )}

          {activeTab === "branding" && !isAdmin && (
            <BrandingTab
              settings={settings}
              logoUploading={logoUploading}
              coverUploading={coverUploading}
              handleFileUpload={handleFileUpload}
              handleResetImage={handleResetImage}
            />
          )}

          {activeTab === "security" && (
            <SecurityTab
              settings={settings}
              passwordForm={passwordForm}
              setPasswordForm={setPasswordForm}
              showCurrentPassword={showCurrentPassword}
              setShowCurrentPassword={setShowCurrentPassword}
              showNewPassword={showNewPassword}
              setShowNewPassword={setShowNewPassword}
              showConfirmPassword={showConfirmPassword}
              setShowConfirmPassword={setShowConfirmPassword}
              daysRemaining={daysRemaining}
              currentUser={currentUser}
            />
          )}

          {activeTab === "shop-info" && !isAdmin && (
            <ShopInfoTab
              shopSettings={shopSettings}
              handleShopChange={handleShopChange}
            />
          )}

          {activeTab === "shipping" && !isAdmin && (
            <ShippingTab
              shopSettings={shopSettings}
              handleShopChange={handleShopChange}
            />
          )}

          {activeTab === "social" && !isAdmin && (
            <SocialTab
              shopSettings={shopSettings}
              handleSocialChange={handleSocialChange}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<SettingsLoading />}>
      <SettingsContent />
    </Suspense>
  );
}
