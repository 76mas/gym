"use client";
import React, { useState, useEffect, useCallback } from "react";
import {
  Row,
  Col,
  Card,
  Typography,
  Table,
  Tag,
  Space,
  Button,
  Spin,
  Statistic,
  Avatar,
} from "antd";
import {
  ArrowUpOutlined,
  ShoppingCartOutlined,
  ShoppingOutlined,
  UserOutlined,
  LoadingOutlined,
  DollarOutlined,
  AppstoreOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  EyeOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { getDashboardStats } from "./action";
import ShopDashboardLoading from "@/components/loadingpages/shopdashboard";

const { Title, Text } = Typography;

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

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Handle responsiveness
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getDashboardStats();
      if (res.success) {
        setStats(res.data);
      } else {
        router.push("/login");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const statCards = stats
    ? [
        {
          title: "إجمالي المبيعات",
          value: stats.totalRevenue.toLocaleString(),
          suffix: "د.ع",
          icon: <DollarOutlined style={{ color: "#4f46e5" }} />,
          color: "#4f46e5",
          sub: `${stats.completedOrders} طلب مكتمل`,
        },
        {
          title: "الطلبات المعلقة",
          value: stats.pendingOrders,
          icon: <ShoppingCartOutlined style={{ color: "#faad14" }} />,
          color: "#faad14",
          sub: `${stats.totalOrders} إجمالي الطلبات`,
        },
        {
          title: "المنتجات النشطة",
          value: stats.totalProducts,
          icon: <ShoppingOutlined style={{ color: "#1677ff" }} />,
          color: "#1677ff",
          sub: `${stats.totalCategories} فئة`,
        },
      ]
    : [];

  const columns = [
    {
      title: "رقم الطلب",
      dataIndex: "id",
      key: "id",
      render: (id) => <Text strong>#{id}</Text>,
    },
    {
      title: "الزبون",
      dataIndex: "name",
      key: "name",
      render: (name) => <Text>{name}</Text>,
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
      title: "المبلغ",
      dataIndex: "totalPrice",
      key: "totalPrice",
      render: (v) => (
        <Text strong style={{ color: "var(--accent-violet)" }}>
          {Number(v).toLocaleString()} د.ع
        </Text>
      ),
    },
    {
      title: "الحالة",
      dataIndex: "status",
      key: "status",
      render: (status) => getStatusTag(status),
    },
    {
      title: "الإجراءات",
      key: "action",
      render: (_, record) => (
        <Button
          type="text"
          icon={<EyeOutlined />}
          onClick={() => router.push(`/shopadmin/ordders/${record.id}`)}
        />
      ),
    },
  ];

  if (loading || !stats) {
    return <ShopDashboardLoading />;
  }

  return (
    <div
      style={{
        padding: isMobile ? "0 16px 32px 16px" : "0 0 32px 0",
        direction: "rtl",
      }}
    >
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
            نظرة عامة
          </Title>
          <Text type="secondary">
            مرحباً بك مجدداً، إليك ملخص لأداء المتجر.
          </Text>
        </div>
        <Button
          icon={<ReloadOutlined />}
          onClick={fetchStats}
          loading={loading}
          style={{ borderRadius: 10, height: 40 }}
        >
          {!isMobile && "تحديث"}
        </Button>
      </div>

      <Row gutter={[16, 16]}>
        {statCards.map((stat, index) => (
          <Col xs={24} sm={12} lg={8} key={index}>
            <Card
              variant={false}
              style={{
                borderRadius: 16,
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                height: "100%",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div>
                  <Text type="secondary" style={{ fontSize: 14 }}>
                    {stat.title}
                  </Text>
                  <div
                    style={{
                      marginTop: 8,
                      display: "flex",
                      alignItems: "baseline",
                      gap: 4,
                      flexWrap: "wrap",
                    }}
                  >
                    <Title level={isMobile ? 4 : 3} style={{ margin: 0 }}>
                      {stat.value}
                    </Title>
                    {stat.suffix && (
                      <Text
                        type="secondary"
                        style={{ fontSize: isMobile ? 10 : 13 }}
                      >
                        {stat.suffix}
                      </Text>
                    )}
                  </div>
                  <Text
                    type="secondary"
                    style={{
                      fontSize: isMobile ? 10 : 12,
                      marginTop: 4,
                      display: "block",
                    }}
                  >
                    {stat.sub}
                  </Text>
                </div>
                {!isMobile && (
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      background: `${stat.color}18`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 24,
                    }}
                  >
                    {stat.icon}
                  </div>
                )}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Order Status Summary */}
      {stats && (
        <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
          <Col xs={8} sm={8}>
            <Card
              variant={false}
              style={{
                borderRadius: 16,
                textAlign: "center",
                boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
                padding: isMobile ? "8px 0" : "24px 0",
              }}
            >
              <ClockCircleOutlined
                style={{
                  fontSize: isMobile ? 20 : 28,
                  color: "#faad14",
                  marginBottom: 8,
                }}
              />
              <Statistic
                title={
                  <span style={{ fontSize: isMobile ? 11 : 14 }}>
                    قيد الانتظار
                  </span>
                }
                value={stats.pendingOrders}
                styles={{
                  content: {
                    color: "#faad14",
                    fontSize: isMobile ? 18 : 24,
                    fontWeight: 700,
                  },
                }}
              />
            </Card>
          </Col>
          <Col xs={8} sm={8}>
            <Card
              variant={false}
              style={{
                borderRadius: 16,
                textAlign: "center",
                boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
                padding: isMobile ? "8px 0" : "24px 0",
              }}
            >
              <CheckCircleOutlined
                style={{
                  fontSize: isMobile ? 20 : 28,
                  color: "#52c41a",
                  marginBottom: 8,
                }}
              />
              <Statistic
                title={
                  <span style={{ fontSize: isMobile ? 11 : 14 }}>مكتملة</span>
                }
                value={stats.completedOrders}
                styles={{
                  content: {
                    color: "#52c41a",
                    fontSize: isMobile ? 18 : 24,
                    fontWeight: 700,
                  },
                }}
              />
            </Card>
          </Col>
          <Col xs={8} sm={8}>
            <Card
              variant={false}
              style={{
                borderRadius: 16,
                textAlign: "center",
                boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
                padding: isMobile ? "8px 0" : "24px 0",
              }}
            >
              <CloseCircleOutlined
                style={{
                  fontSize: isMobile ? 20 : 28,
                  color: "#ff4d4f",
                  marginBottom: 8,
                }}
              />
              <Statistic
                title={
                  <span style={{ fontSize: isMobile ? 11 : 14 }}>ملغية</span>
                }
                value={stats.cancelledOrders}
                styles={{
                  content: {
                    color: "#ff4d4f",
                    fontSize: isMobile ? 18 : 24,
                    fontWeight: 700,
                  },
                }}
              />
            </Card>
          </Col>
        </Row>
      )}

      {/* Recent Orders Table */}
      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col span={24}>
          <Card
            title="آخر الطلبات"
            variant={false}
            style={{
              borderRadius: 16,
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
            }}
            extra={
              <Button
                type="link"
                onClick={() => router.push("/shopadmin/ordders")}
              >
                عرض الكل
              </Button>
            }
          >
            {isMobile ? (
              <div
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                {(stats?.recentOrders ?? []).map((order) => (
                  <div
                    key={order.id}
                    style={{
                      padding: 16,
                      background: "var(--bg-primary)",
                      borderRadius: 12,
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Text strong style={{ fontSize: 15 }}>
                        طلب #{order.id}
                      </Text>
                      <Text strong style={{ color: "var(--accent-violet)" }}>
                        {Number(order.totalPrice).toLocaleString()} د.ع
                      </Text>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Space>
                        <Avatar
                          size="small"
                          icon={<UserOutlined />}
                          style={{
                            background: "var(--bg-card)",
                            color: "var(--text-secondary)",
                          }}
                        />
                        <Text style={{ fontSize: 13 }}>{order.name}</Text>
                      </Space>
                      {getStatusTag(order.status)}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: 4,
                      }}
                    >
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {new Date(order.createdAt).toLocaleDateString("ar-IQ")}
                      </Text>
                      <Button
                        type="primary"
                        ghost
                        size="small"
                        icon={<EyeOutlined />}
                        onClick={() =>
                          router.push(`/shopadmin/ordders/${order.id}`)
                        }
                        style={{ borderRadius: 6 }}
                      >
                        عرض
                      </Button>
                    </div>
                  </div>
                ))}
                {stats?.recentOrders?.length === 0 && (
                  <Text
                    type="secondary"
                    style={{ textAlign: "center", padding: 20 }}
                  >
                    لا توجد طلبات
                  </Text>
                )}
              </div>
            ) : (
              <Table
                columns={columns}
                dataSource={(stats?.recentOrders ?? []).map((o) => ({
                  ...o,
                  key: o.id,
                }))}
                pagination={false}
                locale={{ emptyText: "لا يوجد طلبات حتى الآن" }}
              />
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
}
