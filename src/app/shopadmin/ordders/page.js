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
  Pagination,
} from "antd";
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  UserOutlined,
  ReloadOutlined,
  SearchOutlined,
} from "@ant-design/icons";

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <path d="M0 0h24v24H0z" fill="none" />
    <g
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <path d="M12 17c4.227 0 6.334-3.491 6.913-4.64a.8.8 0 0 0 0-.722C18.334 10.49 16.227 7 12 7s-6.334 3.49-6.913 4.638a.8.8 0 0 0 0 .723C5.666 13.509 7.773 17 12 17" />
      <circle cx="12" cy="11.999" r="2" />
      <path d="M21.5 7.5c-.091-1.846-.365-2.997-1.184-3.816c-.819-.818-1.97-1.092-3.816-1.184m-14 5c.092-1.847.365-2.998 1.184-3.816c.819-.82 1.97-1.093 3.816-1.184m14 14c-.091 1.846-.365 2.997-1.184 3.816s-1.97 1.092-3.816 1.184m-14-5c.092 1.847.365 2.998 1.184 3.817c.819.818 1.97 1.092 3.816 1.184" />
    </g>
  </svg>
);
import { useRouter } from "next/navigation";
import { getOrders, updateOrderStatus } from "./action";
import ShopOrdersLoading from "@/components/loadingpages/shoporders";

const { Title, Text } = Typography;

const statusOptions = [
  { value: "PENDING", label: "قيد الانتظار" },
  { value: "ACCEPTED", label: "تم القبول" },
  { value: "DELIVERED", label: "شركة توصيل" },
  { value: "COMPLETED", label: "مكتمل" },
  { value: "CANCELLED", label: "ملغي" },
];

const renderOrderStatusTag = (status) => {
  let label = "—";
  let bg = "var(--text-muted)";
  let textCol = "#fff";

  switch (status) {
    case "PENDING":
      label = "قيد الانتظار";
      bg = "#ffcc00";
      textCol = "#070900";
      break;
    case "ACCEPTED":
      label = "تم القبول";
      bg = "#00e5ff";
      textCol = "#070900";
      break;
    case "DELIVERED":
      label = "شركة توصيل";
      bg = "#a855f7";
      textCol = "#ffffff";
      break;
    case "COMPLETED":
      label = "مكتمل";
      bg = "#00e676";
      textCol = "#070900";
      break;
    case "CANCELLED":
      label = "ملغي";
      bg = "#ff0055";
      textCol = "#ffffff";
      break;
    default:
      label = status || "—";
  }

  return (
    <span
      style={{
        color: textCol,
        fontWeight: "700",
        backgroundColor: bg,
        padding: "3px 10px",
        borderRadius: "6px",
        display: "inline-block",
        width: "fit-content",
        height: "fit-content",
        fontSize: "12px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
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
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalOrders, setTotalOrders] = useState(0);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchOrders = useCallback(
    async (search, status, page = 1, limit = 10, isInitial = false) => {
      if (isInitial) {
        setInitialLoading(true);
      } else {
        setLoading(true);
      }
      const res = await getOrders(search, status, page, limit);
      if (res.success) {
        const formatted = res.data.map((o) => ({ ...o, key: o.id }));
        setData(formatted);
        setTotalOrders(res.totalCount || 0);
      } else {
        message.error(res.message || "حدث خطأ أثناء جلب الطلبات");
      }
      setInitialLoading(false);
      setLoading(false);
    },
    []
  );

  useEffect(() => {
    fetchOrders("", "ALL", 1, 10, true);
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
        <Space style={{ position: "relative" }}>
          {/* <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#f0f2f5', color: '#595959' }} /> */}
          <Text strong>#{record.id}</Text>
          {!record.isRead && (
            <span
              style={{
                position: "absolute",
                top: "-6px",
                right: "-6px",
                background: "linear-gradient(135deg, #ff1a1a, #ff5e3a)",
                color: "#fff",
                fontSize: "9px",
                fontWeight: "bold",
                padding: "2px 6px",
                borderRadius: "4px",
                transform: "rotate(45deg)",
                animation: "pulseGlow 1.8s infinite ease-in-out",
                zIndex: 10,
                boxShadow: "0 2px 6px rgba(255, 26, 26, 0.4)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
              }}
            >
              جديد
            </span>
          )}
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
      title: "وسم الحالة",
      dataIndex: "status",
      key: "statusTag",
      render: (status) => renderOrderStatusTag(status),
    },
    {
      title: "تغيير الحالة",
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
      width: 140,
      render: (_, record) => (
        <div className="flex items-center justify-center gap-1.5">
          {/* View Button */}
          <button
            onClick={() => router.push(`/shopadmin/ordders/${record.id}`)}
            className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-[var(--accent-violet)] hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
          >
            <span className="w-[16px] h-[16px] group-hover:w-[30px] group-hover:mt-[8px] group-hover:rotate-[180deg] group-hover:text-[var(--accent-text-solid)] transition-all duration-300 group-hover:translate-y-[11px] flex items-center justify-center flex-shrink-0">
              <EyeIcon />
            </span>
            <span className="absolute -top-5 text-[11px] font-black group-hover:text-[var(--accent-text-solid)] text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
              عرض
            </span>
          </button>
        </div>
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
          onClick={() =>
            fetchOrders(searchText, statusFilter, currentPage, pageSize)
          }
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
              setCurrentPage(1);
              fetchOrders("", statusFilter, 1, pageSize);
            }
          }}
          onPressEnter={() => {
            setCurrentPage(1);
            fetchOrders(searchText, statusFilter, 1, pageSize);
          }}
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
            setCurrentPage(1);
            fetchOrders(searchText, val, 1, pageSize);
          }}
          style={{ width: isMobile ? "100%" : 180 }}
          className="status-filter-select"
          options={[
            { value: "ALL", label: "كل الحالات" },
            { value: "PENDING", label: "قيد الانتظار" },
            { value: "ACCEPTED", label: "تم القبول" },
            { value: "DELIVERED", label: "شركة توصيل" },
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
                    position: "relative",
                  }}
                  bodyStyle={{ padding: "16px" }}
                >
                  {!r.isRead && (
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        background: "linear-gradient(135deg, #ff1a1a, #ff5e3a)",
                        color: "#fff",
                        fontSize: "9px",
                        fontWeight: "bold",
                        padding: "2px 6px",
                        borderRadius: "4px",
                        transform: "rotate(45deg)",
                        animation: "pulseGlow 1.8s infinite ease-in-out",
                        zIndex: 10,
                        boxShadow: "0 2px 6px rgba(255, 26, 26, 0.4)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                      }}
                    >
                      جديد
                    </span>
                  )}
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
                      gap: 8,
                      flexWrap: "wrap",
                    }}
                  >
                    <Space size={8} align="center">
                      {renderOrderStatusTag(r.status)}
                      <Select
                        value={r.status}
                        size="small"
                        style={{ width: 120 }}
                        loading={statusUpdating === r.id}
                        onChange={(val) => handleStatusChange(r.id, val)}
                        options={statusOptions.map(({ value, label }) => ({
                          value,
                          label,
                        }))}
                        className="mobile-status-select"
                      />
                    </Space>
                    <button
                      onClick={() => router.push(`/shopadmin/ordders/${r.id}`)}
                      className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-[var(--accent-violet)] hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
                    >
                      <span className="w-[16px] h-[16px] group-hover:w-[30px] group-hover:mt-[8px] group-hover:rotate-[180deg] group-hover:text-[var(--accent-text-solid)] transition-all duration-300 group-hover:translate-y-[11px] flex items-center justify-center flex-shrink-0">
                        <EyeIcon />
                      </span>
                      <span className="absolute -top-5 text-[11px] font-black group-hover:text-[var(--accent-text-solid)] text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
                        عرض
                      </span>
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
            {data.length > 0 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: 24,
                  width: "100%",
                }}
              >
                <Pagination
                  current={currentPage}
                  pageSize={pageSize}
                  total={totalOrders}
                  simple={isMobile}
                  onChange={(page, size) => {
                    setCurrentPage(page);
                    setPageSize(size);
                    fetchOrders(searchText, statusFilter, page, size);
                  }}
                  locale={{
                    prev_page: "الصفحة السابقة",
                    next_page: "الصفحة التالية",
                  }}
                />
              </div>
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
              pagination={{
                current: currentPage,
                pageSize: pageSize,
                total: totalOrders,
                showSizeChanger: true,
                pageSizeOptions: ["5", "10", "20", "50"],
                onChange: (page, size) => {
                  setCurrentPage(page);
                  setPageSize(size);
                  fetchOrders(searchText, statusFilter, page, size);
                },
                locale: {
                  items_per_page: "/ الصفحة",
                  jump_to: "الذهاب إلى",
                  jump_to_confirm: "تأكيد",
                  page: "",
                  prev_page: "الصفحة السابقة",
                  next_page: "الصفحة التالية",
                  prev_5: "5 صفحات سابقة",
                  next_5: "5 صفحات تالية",
                  prev_3: "3 صفحات سابقة",
                  next_3: "3 صفحات تالية",
                },
              }}
              locale={{
                emptyText: () => (
                  <div
                    style={{
                      gridColumn: "1 / -1",

                      borderRadius: "22px",
                      minHeight: "350px",
                      padding: "48px",
                      textAlign: "center",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "flex-start",
                    }}
                    className="overflow-hidden relative animate-fadeIn"
                  >
                    <div
                      style={{
                        marginTop: "20px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "8px",
                        zIndex: 2,
                      }}
                    >
                      <h3
                        style={{
                          color: "var(--text-primary)",
                          fontSize: "19px",
                          fontWeight: "400",
                          margin: 0,
                        }}
                      >
                        لا توجد طلبات تطابق بحثك
                      </h3>
                    </div>

                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -40%)",
                        zIndex: 1,
                        pointerEvents: "none",
                      }}
                    >
                      <img
                        src="https://3mh43jqkxu.ucarecd.net/16fe3c0e-4a97-4a8c-b616-b9bf1311149c/-/preview/562x1000/"
                        alt="No plans found"
                        style={{
                          width: "300px",
                        }}
                        className=" opacity-25"
                      />
                    </div>
                  </div>
                ),
              }}
            />
          </Card>
        )}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .ant-table-thead > tr > th {
          background: var(--bg-elevated) !important;
          color: var(--text-primary) !important;
          border-bottom: 1px solid var(--border-color) !important;
          font-size: 12px !important;
          font-weight: 700 !important;
        }
        @keyframes pulseGlow {
          0% {
            transform: rotate(45deg) scale(0.92);
            box-shadow: 0 0 0 0 rgba(255, 26, 26, 0.7);
          }
          70% {
            transform: rotate(45deg) scale(1.08);
            box-shadow: 0 0 0 8px rgba(255, 26, 26, 0);
          }
          100% {
            transform: rotate(45deg) scale(0.92);
            box-shadow: 0 0 0 0 rgba(255, 26, 26, 0);
          }
        }
      `,
        }}
      />
    </div>
  );
};

export default OrdersPage;
