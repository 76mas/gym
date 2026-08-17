"use client";
import React from "react";
import { Button, Row, Col, Typography } from "antd";
import {
  PictureOutlined,
  UploadOutlined,
  ReloadOutlined,
  FileImageOutlined,
  LoadingOutlined,
} from "@ant-design/icons";

const { Text } = Typography;

export default function BrandingTab({
  settings,
  logoUploading,
  coverUploading,
  handleFileUpload,
  handleResetImage,
}) {
  if (!settings) return null;

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-[var(--border-color)] pb-4">
        <h3 className="text-[17px] font-black text-[var(--text-primary)] flex items-center gap-2">
          <PictureOutlined className="text-[var(--accent-violet)]" />
          <span>الهوية البصرية واللوغو</span>
        </h3>
        <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
          تخصيص شعار النادي وصور الأغلفة للتقارير والطباعة والواجهات
        </p>
      </div>

      <Row gutter={[24, 24]}>
        {/* Logo Uploader */}
        <Col xs={24} md={12}>
          <div
            style={{
              background: "var(--bg-primary)",
              border: "1px solid var(--border-color)",
              borderRadius: "20px",
            }}
            className="p-5 flex flex-col gap-4 items-center text-center relative h-full"
          >
            <span className="text-[13px] font-bold text-[var(--text-secondary)] self-start flex items-center gap-1.5">
              <PictureOutlined />
              <span>شعار النادي (لوغو دائري)</span>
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
                <Text type="secondary" className="text-[12px] font-bold">
                  بلا شعار
                </Text>
              )}
              {!logoUploading && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all cursor-pointer">
                  <label
                    htmlFor="logo-file"
                    className="text-white text-[12px] font-black cursor-pointer w-full h-full flex items-center justify-center gap-1"
                  >
                    <UploadOutlined />
                    <span>تعديل الصورة</span>
                  </label>
                </div>
              )}
              {logoUploading && (
                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center z-10 text-white">
                  <LoadingOutlined className="text-xl" />
                  <span className="text-[10px] mt-1 font-bold">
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

            <div className="flex gap-2 w-full mt-auto pt-2">
              <label
                htmlFor="logo-file"
                className="flex-1"
              >
                <Button
                  type="default"
                  icon={logoUploading ? <LoadingOutlined /> : <UploadOutlined />}
                  loading={logoUploading}
                  block
                  size="large"
                  className="rounded-xl font-bold text-[13px] border-[var(--border-color)] bg-[var(--bg-glass-bright)] cursor-pointer"
                  onClick={() => document.getElementById("logo-file")?.click()}
                >
                  {logoUploading ? "جاري الرفع..." : "رفع صورة جديدة"}
                </Button>
              </label>

              <Button
                type="primary"
                danger
                ghost
                icon={<ReloadOutlined />}
                disabled={logoUploading}
                size="large"
                className="rounded-xl flex items-center justify-center cursor-pointer"
                onClick={() => handleResetImage("logoUrl")}
                title="استعادة الافتراضي"
              />
            </div>
          </div>
        </Col>

        {/* Course Cover Uploader */}
        <Col xs={24} md={12}>
          <div
            style={{
              background: "var(--bg-primary)",
              border: "1px solid var(--border-color)",
              borderRadius: "20px",
            }}
            className="p-5 flex flex-col gap-4 items-center text-center relative h-full"
          >
            <span className="text-[13px] font-bold text-[var(--text-secondary)] self-start flex items-center gap-1.5">
              <FileImageOutlined />
              <span>صورة غلاف الكورسات والمناهج</span>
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
                <Text type="secondary" className="text-[12px] font-bold">
                  بلا غلاف
                </Text>
              )}
              {!coverUploading && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all cursor-pointer">
                  <label
                    htmlFor="cover-file"
                    className="text-white text-[12px] font-black cursor-pointer w-full h-full flex items-center justify-center gap-1"
                  >
                    <UploadOutlined />
                    <span>تعديل الغلاف</span>
                  </label>
                </div>
              )}
              {coverUploading && (
                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center z-10 text-white">
                  <LoadingOutlined className="text-xl" />
                  <span className="text-[10px] mt-1 font-bold">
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

            <div className="flex gap-2 w-full mt-auto pt-2">
              <label
                htmlFor="cover-file"
                className="flex-1"
              >
                <Button
                  type="default"
                  icon={coverUploading ? <LoadingOutlined /> : <UploadOutlined />}
                  loading={coverUploading}
                  block
                  size="large"
                  className="rounded-xl font-bold text-[13px] border-[var(--border-color)] bg-[var(--bg-glass-bright)] cursor-pointer"
                  onClick={() => document.getElementById("cover-file")?.click()}
                >
                  {coverUploading ? "جاري الرفع..." : "رفع صورة جديدة"}
                </Button>
              </label>

              <Button
                type="primary"
                danger
                ghost
                icon={<ReloadOutlined />}
                disabled={coverUploading}
                size="large"
                className="rounded-xl flex items-center justify-center cursor-pointer"
                onClick={() => handleResetImage("courseCoverUrl")}
                title="استعادة الافتراضي"
              />
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
}
