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

const AcceptIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="m9 16.2l-3.5-3.5a.984.984 0 0 0-1.4 0a.984.984 0 0 0 0 1.4l4.19 4.19c.39.39 1.02.39 1.41 0L20.3 7.7a.984.984 0 0 0 0-1.4a.984.984 0 0 0-1.4 0z"
    />
  </svg>
);

const DoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 512 512"
  >
    <path d="M0 0h512v512H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="32"
      d="M464 128L240 384l-96-96m0 96l-96-96m320-160L232 284"
    />
  </svg>
);
const TimeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
      <path d="M18.756 7.534a8 8 0 0 0-1.088-.789q.23-.137.429-.319a4 4 0 0 0 .3-.439s.319-.499.329-.529l.13.09c.309.2.628.36.917.579a.342.342 0 1 0 .49-.48a8 8 0 0 0-.73-.937a3 3 0 0 0-.787-.609a4.8 4.8 0 0 0-1.128-.409a.3.3 0 0 0-.41.13a.32.32 0 0 0 .13.409c.22.17.45.459.779.768h.07q-.24.099-.45.25a2.7 2.7 0 0 0-.438.309q-.175.2-.31.429l-.16.3a12 12 0 0 0-3.212-.999c.12 0 .1-.349.12-.429a2 2 0 0 0 .07-.359a2 2 0 0 0 0-.539a8 8 0 0 0-.25-.997c.399 0 .808 0 1.257-.07c.352-.02.694-.122.998-.3a1 1 0 0 0 .38-.997a1.26 1.26 0 0 0-.53-.889A4 4 0 0 0 13.996.23A22 22 0 0 0 11.322 0a8.3 8.3 0 0 0-1.866.21a9 9 0 0 0-.898.21q-.238.068-.45.199a1.68 1.68 0 0 0-.797 1.746a1.1 1.1 0 0 0 1.137.808l1.806-.18v.08l-.12.4c0 .11-.06.209-.07.319q-.03.254 0 .509q.045.294.16.568v.16q-.611.027-1.217.12a7.5 7.5 0 0 0-2.764.998l-.09-.17a4 4 0 0 0-.29-.4a3.4 3.4 0 0 0-.438-.298l-.21-.1l.08-.06c.36-.33.648-.709.998-1.118a.3.3 0 0 0-.143-.536a.3.3 0 0 0-.226.057c-.44.22-.829.38-1.198.599a4 4 0 0 0-.469.34q-.225.192-.429.408q-.449.526-.808 1.118a.35.35 0 0 0 0 .489a.36.36 0 0 0 .489 0c.369-.31.728-.529 1.048-.768c-.06.08.17.319.19.349q.125.22.278.419q.192.17.41.31a8.54 8.54 0 0 0-2.744 4.19a11.07 11.07 0 0 0 .868 8.561a9.25 9.25 0 0 0 5.987 4.092c2.375.604 4.878.468 7.174-.39a.34.34 0 0 0 .2-.439a.35.35 0 0 0-.45-.19a10.4 10.4 0 0 1-3.741.62q.075-.292.12-.59q.014-.165 0-.329q.021-.165 0-.329a5 5 0 0 0-.3-.778a.32.32 0 0 0-.33-.27a.3.3 0 0 0-.269.33c-.07.309-.16.509-.2.758q-.015.165 0 .33c0 .1 0 .209.05.329q.067.263.16.518a12.3 12.3 0 0 1-2.185-.369a10.1 10.1 0 0 1-3.223-1.467c.17-.12.34-.23.49-.349q.23-.187.418-.419a4 4 0 0 0 .48-.998a.29.29 0 0 0-.06-.419a.3.3 0 0 0-.42.05c-.24.18-.489.29-.728.47a2 2 0 0 0-.32.258a4 4 0 0 0-.239.3c-.11.18-.21.37-.32.569a6.5 6.5 0 0 1-1.446-1.787a10 10 0 0 1-1.118-4.18c.21.05.41.1.609.13q.3.036.599 0q.516-.086.997-.29a.29.29 0 0 0 .27-.32a.3.3 0 0 0-.32-.279c-.299-.06-.548-.17-.848-.23a2 2 0 0 0-.369 0a2.4 2.4 0 0 0-.379 0q-.309.05-.609.14a10.2 10.2 0 0 1 .48-2.754a8.2 8.2 0 0 1 1.406-2.544c.19.24.31.479.5.718q.113.146.259.26q.14.13.309.22q.392.242.818.418a.34.34 0 0 0 .48-.06a.35.35 0 0 0-.07-.478c-.21-.26-.35-.5-.54-.709a2.4 2.4 0 0 0-.429-.409a4.4 4.4 0 0 0-.997-.449a6.36 6.36 0 0 1 3.771-1.896a12.7 12.7 0 0 1 2.515-.15a1 1 0 0 0 0 .13a2 2 0 0 0 0 .37q-.015.189 0 .379c0 .279.14.558.23.878a.35.35 0 0 0 .369.319a.35.35 0 0 0 .319-.37c0-.318.14-.588.17-.867q.043-.295 0-.589a1 1 0 0 0 0-.18a10.35 10.35 0 0 1 4.869 1.737l-.16.1q-.15.112-.28.249a2.4 2.4 0 0 0-.229.3q-.243.39-.439.807a.341.341 0 0 0 .53.43c.259-.2.508-.33.728-.52q.228-.163.419-.369q.11-.158.2-.329a8.2 8.2 0 0 1 2.514 5.708c-.27-.06-.51-.16-.789-.21a2 2 0 0 0-.369 0a1.6 1.6 0 0 0-.379 0q-.456.075-.898.21a.35.35 0 0 0-.33.359a.35.35 0 0 0 .36.33c.33.05.599.149.878.179q.3.036.599 0c.32-.043.632-.13.928-.26q.015.916-.07 1.826a7.1 7.1 0 0 1-.928 2.904q-.24.384-.519.738a.26.26 0 0 0-.1-.11c-.21-.259-.349-.498-.539-.708a2.4 2.4 0 0 0-.429-.409a4 4 0 0 0-.997-.449a.31.31 0 0 0-.43.06a.32.32 0 0 0 .07.43c.19.238.31.478.5.707q.11.154.259.27q.143.125.309.22q.394.24.818.418l.1.05a7.6 7.6 0 0 1-1.167.998a.303.303 0 0 0 .329.51a7.5 7.5 0 0 0 2.345-2.336a8 8 0 0 0 1.117-3.123c.619-4.65-.758-7.613-2.893-9.43M8.179 2.056a.76.76 0 0 1 .429-.55a1 1 0 0 1 .339-.109c.25 0 .499-.07.748-.11a8 8 0 0 1 1.627-.14q1.282.03 2.554.2q.508.025.998.16c.18.06.38.12.41.31c.03.189 0 .089-.09.109q-.215.07-.44.1c-.628.09-1.187.15-1.736.2c-1.996.169-3.612.129-4.49.129c-.26-.02-.36-.15-.35-.3m2.853 2.993l.06-.21c0-.14.07-.249.1-.389q.015-.13 0-.26a5 5 0 0 0-.08-.678c0-.538 0-.538 1.637-.499a6 6 0 0 0-.1.829a3 3 0 0 0 0 .519c0 .17.09.319.12.478c.03.16 0 .19.06.32a15 15 0 0 0-1.827-.11z" />
      <path d="M10.573 15.017a1.6 1.6 0 0 0 .819 1.597a1.79 1.79 0 0 0 1.816-.36c1.347-1.177 0-2.284-.36-2.504a1.5 1.5 0 0 0-1.147-.13c-.19-.419-.36-.828-.559-1.217c-.11-.21-.23-.4-.349-.589c-.12-.19-.27-.379-.41-.548a14 14 0 0 0-1.097-1.218a.34.34 0 0 0-.604.155a.34.34 0 0 0 .065.254c.23.4.45.878.739 1.397q.15.306.34.589q.18.292.398.559c.26.329.559.638.868.998a1.65 1.65 0 0 0-.519 1.017m1.946-.558c.34.11.998.558.15 1.077a.73.73 0 0 1-.759.08c-.18-.09-.209-.32-.199-.519c.01-.2 0-.459.26-.539a.62.62 0 0 1 .548-.1" />
    </g>
  </svg>
);

const DeliveryIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M19.5 17.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0Zm-10 0a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0Z" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.5 17.5h-5m10 0h.763c.22 0 .33 0 .422-.012a1.5 1.5 0 0 0 1.303-1.302c.012-.093.012-.203.012-.423V13a6.5 6.5 0 0 0-6.5-6.5M2 4h10c1.414 0 2.121 0 2.56.44C15 4.878 15 5.585 15 7v8.5M2 12.75V15c0 .935 0 1.402.201 1.75a1.5 1.5 0 0 0 .549.549c.348.201.815.201 1.75.201M2 7h6m-6 3h4"
      />
    </g>
  </svg>
);

const statusOptions = [
  { value: "PENDING", label: "قيد الانتظار", icon: <TimeIcon /> },
  { value: "ACCEPTED", label: "تم القبول", icon: <AcceptIcon /> },
  { value: "DELIVERED", label: "شركة توصيل", icon: <DeliveryIcon /> },
  { value: "COMPLETED", label: "مكتمل", icon: <DoneIcon /> },
  { value: "CANCELLED", label: "ملغي", icon: <CloseCircleOutlined /> },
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
      bg = "#ecff16";
      textCol = "#070900";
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

  const opt = statusOptions.find((o) => o.value === status);

  return (
    <span
      style={{
        color: textCol,
        fontWeight: "700",
        backgroundColor: bg,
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
      {opt?.icon && (
        <span className="flex items-center justify-center text-sm shrink-0">
          {opt.icon}
        </span>
      )}
      <span>{label}</span>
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
      title: "الإجراءات",
      key: "action",
      width: 290,
      render: (_, record) => (
        <div className="flex items-center justify-end gap-1.5">
          {/* View Button */}

          <Select
            value={record.status}
            size="small"
            style={{ minWidth: 140, borderRadius: "10px", height: "30px" }}
            loading={statusUpdating === record.id}
            onChange={(val) => handleStatusChange(record.id, val)}
            options={statusOptions.map(({ value, label, icon }) => ({
              value,
              label: (
                <div className="flex items-center gap-2">
                  <span className="flex items-center text-sm">{icon}</span>
                  <span>{label}</span>
                </div>
              ),
            }))}
          />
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
        padding: "0 0 32px 0",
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
          style={{ width: isMobile ? "100%" : 180, height: 40 }}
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
                        style={{ width: 135 }}
                        loading={statusUpdating === r.id}
                        onChange={(val) => handleStatusChange(r.id, val)}
                        options={statusOptions.map(
                          ({ value, label, icon }) => ({
                            value,
                            label: (
                              <div className="flex items-center gap-2">
                                <span className="flex items-center text-sm">
                                  {icon}
                                </span>
                                <span>{label}</span>
                              </div>
                            ),
                          })
                        )}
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
