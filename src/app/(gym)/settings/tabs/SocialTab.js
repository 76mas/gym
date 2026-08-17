"use client";
import React from "react";
import { Form, Input, Row, Col } from "antd";
import {
  WhatsAppOutlined,
  InstagramOutlined,
  FacebookOutlined,
  TikTokOutlined,
  ShareAltOutlined,
} from "@ant-design/icons";

export default function SocialTab({ shopSettings, handleSocialChange }) {
  if (!shopSettings) return null;

  const socialLinks = Array.isArray(shopSettings.soicalLinks)
    ? shopSettings.soicalLinks
    : [];

  const whatsapp = socialLinks[0] || "";
  const instagram = socialLinks[1] || "";
  const facebook = socialLinks[2] || "";
  const tiktok = socialLinks[3] || "";

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      <div className="border-b border-[var(--border-color)] pb-4">
        <h3 className="text-[17px] font-black text-[var(--text-primary)] flex items-center gap-2">
          <ShareAltOutlined className="text-[var(--accent-violet)]" />
          <span>التواصل الاجتماعي</span>
        </h3>
        <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
          إدارة روابط التواصل الاجتماعي ورقم الواتساب الخاص بالمتجر
        </p>
      </div>

      <Form layout="vertical" className="w-full">
        <Row gutter={[20, 16]}>
          {/* WhatsApp */}
          <Col xs={24} md={12}>
            <Form.Item
              label={
                <span className="font-bold text-[13px] text-[var(--text-secondary)] flex items-center gap-1.5">
                  <WhatsAppOutlined style={{ color: "#25D366" }} />
                  <span>رابط الواتساب</span>
                </span>
              }
            >
              <Input
                size="large"
                prefix={<WhatsAppOutlined style={{ color: "#25D366" }} />}
                value={whatsapp}
                onChange={(e) => handleSocialChange(0, e.target.value)}
                placeholder="https://wa.me/9647700000000"
                style={{ direction: "ltr", textAlign: "right" }}
                className="rounded-xl"
              />
            </Form.Item>
          </Col>

          {/* Instagram */}
          <Col xs={24} md={12}>
            <Form.Item
              label={
                <span className="font-bold text-[13px] text-[var(--text-secondary)] flex items-center gap-1.5">
                  <InstagramOutlined style={{ color: "#E1306C" }} />
                  <span>رابط الانستغرام</span>
                </span>
              }
            >
              <Input
                size="large"
                prefix={<InstagramOutlined style={{ color: "#E1306C" }} />}
                value={instagram}
                onChange={(e) => handleSocialChange(1, e.target.value)}
                placeholder="https://instagram.com/store"
                style={{ direction: "ltr", textAlign: "right" }}
                className="rounded-xl"
              />
            </Form.Item>
          </Col>

          {/* Facebook */}
          <Col xs={24} md={12}>
            <Form.Item
              label={
                <span className="font-bold text-[13px] text-[var(--text-secondary)] flex items-center gap-1.5">
                  <FacebookOutlined style={{ color: "#1877F2" }} />
                  <span>رابط الفيسبوك</span>
                </span>
              }
            >
              <Input
                size="large"
                prefix={<FacebookOutlined style={{ color: "#1877F2" }} />}
                value={facebook}
                onChange={(e) => handleSocialChange(2, e.target.value)}
                placeholder="https://facebook.com/store"
                style={{ direction: "ltr", textAlign: "right" }}
                className="rounded-xl"
              />
            </Form.Item>
          </Col>

          {/* TikTok */}
          <Col xs={24} md={12}>
            <Form.Item
              label={
                <span className="font-bold text-[13px] text-[var(--text-secondary)] flex items-center gap-1.5">
                  <TikTokOutlined style={{ color: "var(--text-primary)" }} />
                  <span>رابط التيك توك</span>
                </span>
              }
            >
              <Input
                size="large"
                prefix={<TikTokOutlined style={{ color: "var(--text-muted)" }} />}
                value={tiktok}
                onChange={(e) => handleSocialChange(3, e.target.value)}
                placeholder="https://tiktok.com/@store"
                style={{ direction: "ltr", textAlign: "right" }}
                className="rounded-xl"
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </div>
  );
}
