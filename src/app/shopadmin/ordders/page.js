"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Table,
  Button,
  Space,
  Tag,
  Typography,
  Card,
  Row,
  Col,
  Avatar,
  Tooltip,
  Spin,
  Select,
  message,
  Input,
} from "antd";
import {
  EyeOutlined,
  PrinterOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  UserOutlined,
  ReloadOutlined,
  LoadingOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { getOrders, updateOrderStatus } from "./action";
import ShopOrdersLoading from "@/components/loadingpages/shoporders";

const { Title, Text } = Typography;

const statusOptions = [
  { value: "PENDING", label: "قيد الانتظار", color: "warning" },
  { value: "COMPLETED", label: "مكتمل", color: "success" },
  { value: "CANCELLED", label: "ملغي", color: "error" },
];

const getStatusTag = (status) => {
  switch (status) {
    case "PENDING":
      return (
        <Tag icon={<ClockCircleOutlined />} color="warning">
          قيد الانتظار
        </Tag>
      );
    case "COMPLETED":
      return (
        <Tag icon={<CheckCircleOutlined />} color="success">
          مكتمل
        </Tag>
      );
    case "CANCELLED":
      return (
        <Tag icon={<CloseCircleOutlined />} color="error">
          ملغي
        </Tag>
      );
    default:
      return <Tag>{status}</Tag>;
  }
};

const OrdersPage = () => {
  const router = useRouter();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [statusUpdating, setStatusUpdating] = useState(null); // id of the row being updated
  const [isMobile, setIsMobile] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchOrders = useCallback(async (search, status, isInitial = false) => {
    if (isInitial) {
      setInitialLoading(true);
    } else {
      setLoading(true);
    }
    const res = await getOrders(search, status);
    if (res.success) {
      const sorted = res.data
        .map((o) => ({ ...o, key: o.id }))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setData(sorted);
    } else {
      message.error(res.message || "حدث خطأ أثناء جلب الطلبات");
    }
    setInitialLoading(false);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchOrders("", "ALL", true);
  }, [fetchOrders]);

  const handleStatusChange = async (id, status) => {
    setStatusUpdating(id);
    const res = await updateOrderStatus(id, status);
    if (res.success) {
      message.success(res.message);
      setData((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    } else {
      message.error(res.message);
    }
    setStatusUpdating(null);
  };

  const columns = [
    // {
    //   title: "رقم الطلب",
    //   dataIndex: "id",
    //   key: "id",
    //   render: (id) => <Text strong>#{id}</Text>,
    // },
    {
      title: "الزبون",
      dataIndex: "name",
      key: "name",
      render: (name, record) => (
        <Space>
          {/* <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#f0f2f5', color: '#595959' }} /> */}
          <Text strong>#{record.id}</Text>
          <div>
            <img
              src="https://i.pinimg.com/736x/48/f4/c8/48f4c8f6cb4b46fe0bd687b1c3f019e9.jpg"
              alt={name}
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>
          <div>
            <Text strong>{name}</Text>
            <br />
            <Text type="secondary" style={{ fontSize: 12 }}>
              {record.phoneNumber}
            </Text>
          </div>
        </Space>
      ),
    },
    {
      title: "التاريخ",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => (
        <Text type="secondary">
          {new Date(date).toLocaleDateString("ar-IQ", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </Text>
      ),
    },
    {
      title: "المبلغ الإجمالي",
      dataIndex: "totalPrice",
      key: "totalPrice",
      render: (total) => (
        <Text strong style={{ color: "var(--accent-violet)" }}>
          {Number(total).toLocaleString()} د.ع
        </Text>
      ),
    },
    {
      title: "الحالة",
      dataIndex: "status",
      key: "status",
      render: (status, record) => (
        <Select
          value={status}
          size="small"
          style={{ minWidth: 140 }}
          loading={statusUpdating === record.id}
          onChange={(val) => handleStatusChange(record.id, val)}
          options={statusOptions.map(({ value, label }) => ({ value, label }))}
        />
      ),
    },
    {
      title: "الإجراءات",
      key: "action",
      render: (_, record) => (
        <button
          onClick={() => router.push(`/shopadmin/ordders/${record.id}`)}
          style={{
            background: "rgba(124, 58, 237, 0.08)",
            border: "1px solid rgba(124, 58, 237, 0.18)",
            color: "var(--accent-violet)",
            padding: "6px 14px",
            borderRadius: "10px",
            fontSize: "12px",
            fontWeight: "700",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--accent-violet)";
            e.currentTarget.style.color = "white";
            e.currentTarget.style.borderColor = "var(--accent-violet)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(124, 58, 237, 0.08)";
            e.currentTarget.style.color = "var(--accent-violet)";
            e.currentTarget.style.borderColor = "rgba(124, 58, 237, 0.18)";
          }}
          className="active:scale-[0.97]"
        >
          <EyeOutlined style={{ fontSize: "14px" }} />
          عرض التفاصيل
        </button>
      ),
    },
  ];

  if (initialLoading) {
    return <ShopOrdersLoading />;
  }

  return (
    <div
      style={{
        padding: isMobile ? "0 16px 32px 16px" : "0 0 32px 0",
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
            الطلبات
          </Title>
          <Text type="secondary">
            متابعة طلبات الزبائن وتغيير حالات التوصيل
          </Text>
        </div>
        <Button
          icon={<ReloadOutlined />}
          onClick={() => fetchOrders(searchText, statusFilter)}
          loading={loading}
          style={{ borderRadius: 10, height: 40 }}
        >
          {!isMobile && "تحديث"}
        </Button>
      </div>

      {/* Search and Filter Row */}
      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 24,
          flexDirection: isMobile ? "column" : "row",
        }}
      >
        <Input
          placeholder="ابحث باسم الزبون، رقم الهاتف، أو رقم الطلب واضغط Enter..."
          value={searchText}
          onChange={(e) => {
            const val = e.target.value;
            setSearchText(val);
            if (!val) {
              fetchOrders("", statusFilter);
            }
          }}
          onPressEnter={() => fetchOrders(searchText, statusFilter)}
          allowClear
          prefix={
            <SearchOutlined
              style={{ color: "var(--text-secondary)", marginLeft: 6 }}
            />
          }
          style={{
            flex: 1,
            borderRadius: 10,
            height: 40,
            border: "1px solid var(--border-color)",
            background: "var(--bg-glass)",
            color: "var(--text-primary)",
          }}
        />

        <Select
          value={statusFilter}
          onChange={(val) => {
            setStatusFilter(val);
            fetchOrders(searchText, val);
          }}
          style={{ width: isMobile ? "100%" : 180 }}
          className="status-filter-select"
          options={[
            { value: "ALL", label: "كل الحالات" },
            { value: "PENDING", label: "قيد الانتظار" },
            { value: "COMPLETED", label: "مكتمل" },
            { value: "CANCELLED", label: "ملغي" },
          ]}
        />
      </div>

      {/* Orders List */}
      <div>
        {isMobile ? (
          <Row gutter={[16, 16]}>
            {data.map((r) => (
              <Col xs={24} key={r.id}>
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
                      alignItems: "flex-start",
                      marginBottom: 12,
                    }}
                  >
                    <div>
                      <Text strong style={{ fontSize: 16, display: "block" }}>
                        طلب #{r.id}
                      </Text>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {new Date(r.createdAt).toLocaleDateString("ar-IQ", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </Text>
                    </div>
                    <Text
                      strong
                      style={{ color: "var(--accent-violet)", fontSize: 16 }}
                    >
                      {Number(r.totalPrice).toLocaleString()} د.ع
                    </Text>
                  </div>

                  <div
                    style={{
                      background: "var(--bg-primary)",
                      padding: "10px",
                      borderRadius: 12,
                      marginBottom: 12,
                    }}
                  >
                    <Space>
                      <Avatar
                        icon={<UserOutlined />}
                        size="small"
                        style={{
                          backgroundColor: "var(--bg-card)",
                          color: "var(--text-secondary)",
                        }}
                      />
                      <div>
                        <Text
                          strong
                          style={{
                            fontSize: 13,
                            display: "block",
                            lineHeight: 1,
                          }}
                        >
                          {r.name}
                        </Text>
                        <Text type="secondary" style={{ fontSize: 11 }}>
                          {r.phoneNumber}
                        </Text>
                      </div>
                    </Space>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Select
                      value={r.status}
                      size="middle"
                      style={{ width: 130 }}
                      loading={statusUpdating === r.id}
                      onChange={(val) => handleStatusChange(r.id, val)}
                      options={statusOptions.map(({ value, label }) => ({
                        value,
                        label,
                      }))}
                      className="mobile-status-select"
                    />
                    <button
                      onClick={() => router.push(`/shopadmin/ordders/${r.id}`)}
                      style={{
                        background: "rgba(124, 58, 237, 0.08)",
                        border: "1px solid rgba(124, 58, 237, 0.18)",
                        color: "var(--accent-violet)",
                        padding: "6px 14px",
                        borderRadius: "10px",
                        fontSize: "12px",
                        fontWeight: "700",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "var(--accent-violet)";
                        e.currentTarget.style.color = "white";
                        e.currentTarget.style.borderColor =
                          "var(--accent-violet)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                          "rgba(124, 58, 237, 0.08)";
                        e.currentTarget.style.color = "var(--accent-violet)";
                        e.currentTarget.style.borderColor =
                          "rgba(124, 58, 237, 0.18)";
                      }}
                      className="active:scale-[0.97]"
                    >
                      <EyeOutlined style={{ fontSize: "14px" }} />
                      عرض التفاصيل
                    </button>
                  </div>
                </Card>
              </Col>
            ))}
            {data.length === 0 && (
              <Col span={24}>
                <Card
                  variant="borderless"
                  style={{ textAlign: "center", padding: 40, borderRadius: 16 }}
                >
                  <Text type="secondary">
                    لا توجد طلبات تطابق معايير التصفية
                  </Text>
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
              loading={loading}
              columns={columns}
              dataSource={data}
              pagination={{ pageSize: 10 }}
              locale={{ emptyText: "لا توجد طلبات تطابق معايير التصفية" }}
            />
          </Card>
        )}
      </div>

      <style jsx global>{`
        .ant-table-thead > tr > th {
          background: var(--bg-elevated) !important;
          color: var(--text-primary) !important;
          border-bottom: 1px solid var(--border-color) !important;
          font-size: 12px !important;
          font-weight: 700 !important;
        }
      `}</style>
    </div>
  );
};

export default OrdersPage;
