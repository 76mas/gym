"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  Card,
  Space,
  Button,
  Typography,
  Row,
  Col,
  ColorPicker,
  Image,
  Upload,
  message,
  Tag,
} from "antd";
import {
  PlusOutlined,
  MinusCircleOutlined,
  LoadingOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { useUnsavedChanges } from "@/context/UnsavedChangesContext";

const { Title, Text } = Typography;
const { TextArea } = Input;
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

// ─── رفع صورة إلى Uploadcare ──────────────────────────────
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

// ─── مكوّن الرفع الفرعي ───────────────────────────────────
const ImageUploader = ({ value = [], onChange, max = 5 }) => {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async ({ file }) => {
    try {
      setUploading(true);
      const url = await uploadToUploadcare(file);
      onChange([
        ...value,
        {
          uid: url,
          url,
          thumbUrl: ucThumb(url),
          status: "done",
          name: file.name,
        },
      ]);
    } catch {
      message.error("فشل رفع الصورة");
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = (file) => {
    onChange(value.filter((f) => f.uid !== file.uid));
  };

  return (
    <Upload
      listType="picture-card"
      fileList={value}
      customRequest={handleUpload}
      onRemove={handleRemove}
      accept="image/*"
      disabled={uploading || value.length >= max}
    >
      {value.length < max && (
        <div>
          {uploading ? <LoadingOutlined /> : <PlusOutlined />}
          <div style={{ marginTop: 4, fontSize: 12 }}>رفع</div>
        </div>
      )}
    </Upload>
  );
};

// ─── المكوّن الرئيسي للفورم ─────────────────────────────────
export default function ProductsForm({
  editing,
  categories,
  onCancel,
  onFinish,
  isPending,
}) {
  const [form] = Form.useForm();
  const [existingImages, setExistingImages] = useState([]);
  const [removedImageIds, setRemovedImageIds] = useState([]);

  const { isDirty, setIsDirty, confirmNavigation } = useUnsavedChanges();
  const isInitialized = useRef(false);

  const markDirty = () => {
    if (isInitialized.current) {
      setIsDirty(true);
    }
  };

  useEffect(() => {
    isInitialized.current = false;
    setIsDirty(false);

    if (editing) {
      const imgs = editing.productImages ?? [];
      setExistingImages(imgs);
      setRemovedImageIds([]);
      form.setFieldsValue({
        name: editing.name,
        description: editing.description ?? "",
        price: Number(editing.price),
        endPrice: Number(editing.endPrice),
        stock: editing.stock,
        isAvailable: editing.isAvailable,
        categoryId: editing.categoryId ?? undefined,
        sizes: (editing.sizes ?? []).map((s) => ({
          name: s.name,
          price: Number(s.price),
        })),
        flavors: (editing.flavors ?? []).map((f) => ({
          name: f.name,
          color: f.color ?? "#000000",
        })),
        images: [],
      });
    } else {
      setExistingImages([]);
      setRemovedImageIds([]);
      form.resetFields();
      form.setFieldsValue({ isAvailable: true, images: [] });
    }

    const timer = setTimeout(() => {
      isInitialized.current = true;
      setIsDirty(false);
    }, 100);

    return () => {
      clearTimeout(timer);
      setIsDirty(false);
    };
  }, [editing, form, setIsDirty]);

  const handleCancelClick = () => {
    confirmNavigation(() => {
      setIsDirty(false);
      onCancel();
    });
  };

  const handleSubmit = (values) => {
    // إرسال القيم مع الصور المحذوفة والجديدة
    setIsDirty(false);
    onFinish(values, removedImageIds);
  };

  return (
    <div style={{ direction: "rtl", maxWidth: 1200, margin: "0 auto" }}>
      {/* Back button and title bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <button
          onClick={handleCancelClick}
          style={{
            background: "var(--bg-glass)",
            border: "1px solid var(--border-color)",
            color: "var(--text-secondary)",
            padding: "8px 16px",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: "700",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--text-muted)";
            e.currentTarget.style.color = "var(--text-primary)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--border-color)";
            e.currentTarget.style.color = "var(--text-secondary)";
          }}
        >
          <ArrowRightOutlined />
          الرجوع للمنتجات
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Title level={3} style={{ margin: 0 }}>
            {editing ? "تعديل بيانات المنتج" : "إضافة منتج جديد"}
          </Title>
          {isDirty && (
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11.5px] font-bold bg-amber-500 text-black border border-amber-500/20  select-none">
              <span className="w-2 h-2 rounded-full bg-black animate-ping" />
              تغييرات غير محفوظة
            </span>
          )}
        </div>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        onValuesChange={markDirty}
        initialValues={{ isAvailable: true, images: [] }}
      >
        <Row gutter={[20, 20]}>
          {/* Column 1: Main product information */}
          <Col xs={24} lg={16}>
            <Card
              style={{
                borderRadius: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                marginBottom: 20,
                border: "1px solid var(--border-color)",
              }}
              title="معلومات المنتج الأساسية"
            >
              <Form.Item
                name="name"
                label="اسم المنتج"
                rules={[{ required: true, message: "يرجى إدخال اسم المنتج" }]}
              >
                <Input placeholder="مثال: Whey Gold Standard" size="large" />
              </Form.Item>

              <Form.Item name="description" label="وصف المنتج">
                <TextArea
                  rows={4}
                  placeholder="اكتب وصفاً تفصيلياً للمنتج ومميزاته..."
                />
              </Form.Item>
            </Card>

            <Card
              style={{
                borderRadius: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                marginBottom: 20,
                border: "1px solid var(--border-color)",
              }}
              title="التسعير والمخزون"
            >
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={8}>
                  <Form.Item
                    name="price"
                    label="السعر الأساسي"
                    help="السعر الأصلي للمنتج قبل الخصم"
                    rules={[{ required: true, message: "يرجى إدخال السعر" }]}
                  >
                    <InputNumber
                      style={{ width: "100%" }}
                      size="large"
                      min={0}
                      formatter={(v) =>
                        `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                      }
                      parser={(v) => v.replace(/,*/g, "")}
                      addonAfter="د.ع"
                    />
                  </Form.Item>
                </Col>

                <Col xs={24} sm={8}>
                  <Form.Item
                    name="endPrice"
                    label="سعر البيع الفعلي"
                    help="السعر الذي يدفعه الزبون حالياً"
                    rules={[
                      { required: true, message: "يرجى إدخال سعر البيع" },
                    ]}
                  >
                    <InputNumber
                      style={{ width: "100%" }}
                      size="large"
                      min={0}
                      formatter={(v) =>
                        `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                      }
                      parser={(v) => v.replace(/,*/g, "")}
                      addonAfter="د.ع"
                    />
                  </Form.Item>
                </Col>

                <Col xs={24} sm={8}>
                  <Form.Item
                    name="stock"
                    label="المخزون المتوفر"
                    help="عدد القطع المتوفرة في المخزن"
                    rules={[{ required: true, message: "يرجى إدخال الكمية" }]}
                  >
                    <InputNumber
                      style={{ width: "100%" }}
                      size="large"
                      min={0}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Card>

            {/* صور المنتج */}
            <Card
              style={{
                borderRadius: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                marginBottom: 20,
                border: "1px solid var(--border-color)",
              }}
              title="صور المنتج"
            >
              {existingImages.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <Text
                    type="secondary"
                    style={{ fontSize: 12, display: "block", marginBottom: 8 }}
                  >
                    الصور الحالية للمنتج (اضغط على ✕ لحذف الصورة)
                  </Text>
                  <Space wrap>
                    {existingImages.map((img) => {
                      const isRemoved = removedImageIds.includes(img.id);
                      return (
                        <div
                          key={img.id}
                          style={{
                            position: "relative",
                            display: "inline-block",
                          }}
                        >
                          <Image
                            src={ucThumb(img.image, "120x120")}
                            preview={{ src: img.image }}
                            width={80}
                            height={80}
                            style={{
                              objectFit: "cover",
                              borderRadius: 12,
                              opacity: isRemoved ? 0.35 : 1,
                              display: "block",
                              border: "1px solid var(--border-color)",
                            }}
                          />
                          {!isRemoved ? (
                            <Button
                              size="small"
                              danger
                              shape="circle"
                              style={{
                                position: "absolute",
                                top: -7,
                                insetInlineStart: -7,
                                minWidth: 22,
                                width: 22,
                                height: 22,
                                fontSize: 11,
                                padding: 0,
                                lineHeight: "22px",
                              }}
                              onClick={() => {
                                markDirty();
                                setRemovedImageIds((p) => [...p, img.id]);
                              }}
                            >
                              ✕
                            </Button>
                          ) : (
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                              }}
                              onClick={() => {
                                markDirty();
                                setRemovedImageIds((p) =>
                                  p.filter((x) => x !== img.id)
                                );
                              }}
                            >
                              <Tag
                                color="red"
                                style={{
                                  margin: 0,
                                  fontSize: 10,
                                  borderRadius: 4,
                                }}
                              >
                                تراجع
                              </Tag>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </Space>
                </div>
              )}
              <Form.Item name="images" label="رفع صور جديدة">
                <ImageUploader
                  max={8 - existingImages.length + removedImageIds.length}
                />
              </Form.Item>
            </Card>
          </Col>

          {/* Column 2: Categories, attributes & controls */}
          <Col xs={24} lg={8}>
            {/* Action Bar inside Card */}
            <Card
              style={{
                borderRadius: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                border: "1px solid var(--border-color)",
                background: "var(--bg-glass)",
              }}
            >
              <Space direction="vertical" style={{ width: "100%" }} size={10}>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  loading={isPending}
                  block
                  style={{
                    height: 45,
                    borderRadius: 12,
                    fontWeight: 700,
                  }}
                >
                  {editing ? "حفظ التغييرات" : "حفظ ونشر المنتج"}
                </Button>
                <Button
                  size="large"
                  onClick={handleCancelClick}
                  block
                  style={{
                    height: 45,
                    borderRadius: 12,
                  }}
                >
                  إلغاء
                </Button>
              </Space>
            </Card>

            {/* Categories */}
            <Card
              style={{
                borderRadius: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                margin: "20px 0",
                border: "1px solid var(--border-color)",
              }}
              title="تصنيف وحالة المنتج"
            >
              <Form.Item name="categoryId" label="الفئة (Category)">
                <Select placeholder="اختر الفئة" size="large" allowClear>
                  {categories.map((c) => (
                    <Select.Option key={c.id} value={c.id}>
                      {c.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item
                name="isAvailable"
                label="حالة التوفر للزبائن"
                valuePropName="checked"
              >
                <Switch
                  checkedChildren="متوفر للبيع"
                  unCheckedChildren="غير متوفر حالياً"
                />
              </Form.Item>
            </Card>

            {/* الأحجام */}
            <Card
              style={{
                borderRadius: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                marginBottom: 20,
                border: "1px solid var(--border-color)",
              }}
              title="الأحجام الإضافية (Sizes)"
            >
              <div
                style={{
                  marginBottom: 12,
                  padding: "8px 12px",
                  background: "rgba(245, 158, 11, 0.08)",
                  border: "1px solid rgba(245, 158, 11, 0.2)",
                  borderRadius: 8,
                }}
              >
                <Text
                  type="warning"
                  strong
                  style={{ fontSize: 11, lineHeight: 1.4, display: "block" }}
                >
                  ملاحظة: السعر هنا يمثل قيمة مضافة (Addon) على سعر البيع. اجعل
                  السعر 0 للحجم الأساسي.
                </Text>
              </div>

              <Form.List name="sizes">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...rest }) => (
                      <div
                        key={key}
                        style={{
                          display: "flex",
                          gap: 8,
                          marginBottom: 8,
                          alignItems: "center",
                        }}
                      >
                        <Form.Item
                          {...rest}
                          name={[name, "name"]}
                          rules={[{ required: true, message: "الاسم" }]}
                          style={{ margin: 0, flex: 1 }}
                        >
                          <Input placeholder="الحجم (مثال: 2 كجم)" />
                        </Form.Item>
                        <Form.Item
                          {...rest}
                          name={[name, "price"]}
                          rules={[{ required: true, message: "السعر" }]}
                          style={{ margin: 0, width: 110 }}
                        >
                          <InputNumber
                            placeholder="+ السعر"
                            style={{ width: "100%" }}
                            min={0}
                          />
                        </Form.Item>
                        <MinusCircleOutlined
                          style={{
                            color: "#ff4d4f",
                            fontSize: 16,
                            cursor: "pointer",
                          }}
                          onClick={() => remove(name)}
                        />
                      </div>
                    ))}
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                      style={{ marginTop: 8 }}
                    >
                      إضافة حجم
                    </Button>
                  </>
                )}
              </Form.List>
            </Card>

            {/* النكهات */}
            <Card
              style={{
                borderRadius: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                marginBottom: 20,
                border: "1px solid var(--border-color)",
              }}
              title="النكهات والألوان"
            >
              <Form.List name="flavors">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...rest }) => (
                      <div
                        key={key}
                        style={{
                          display: "flex",
                          gap: 8,
                          marginBottom: 8,
                          alignItems: "center",
                        }}
                      >
                        <Form.Item
                          {...rest}
                          name={[name, "name"]}
                          rules={[{ required: true, message: "النكهة" }]}
                          style={{ margin: 0, flex: 1 }}
                        >
                          <Input placeholder="النكهة (مثال: شوكولاتة)" />
                        </Form.Item>
                        <Form.Item
                          {...rest}
                          name={[name, "color"]}
                          style={{ margin: 0 }}
                        >
                          <ColorPicker size="small" />
                        </Form.Item>
                        <MinusCircleOutlined
                          style={{
                            color: "#ff4d4f",
                            fontSize: 16,
                            cursor: "pointer",
                          }}
                          onClick={() => remove(name)}
                        />
                      </div>
                    ))}
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                      style={{ marginTop: 8 }}
                    >
                      إضافة نكهة
                    </Button>
                  </>
                )}
              </Form.List>
            </Card>
          </Col>
        </Row>
      </Form>

      <style jsx global>{`
        .ant-form-item-label {
          padding-bottom: 4px !important;
        }
        .ant-form-item-label label {
          font-weight: 700 !important;
          font-size: 13px !important;
          color: var(--text-primary) !important;
        }
        .ant-card-head-title {
          font-weight: 800 !important;
          font-size: 15px !important;
        }
      `}</style>
    </div>
  );
}
