"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Table,
  Button,
  Space,
  Tag,
  Typography,
  Card,
  Row,
  Col,
  Divider,
  Avatar,
  Select,
  Input,
  InputNumber,
  message,
  Breadcrumb,
  Popconfirm,
  Spin,
  Modal,
  Form,
} from "antd";
import {
  ArrowRightOutlined,
  SaveOutlined,
  PrinterOutlined,
  DeleteOutlined,
  ClockCircleOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import {
  getOrderById,
  updateOrderStatus,
  updateOrder,
  addOrderItem,
  removeOrderItem,
  updateOrderItems,
  markOrderAsRead,
} from "../action";
import { getProducts } from "@/app/shopadmin/products/action";
import ShopOrderDetailsLoading from "@/components/loadingpages/shoporderdetails";

const TotalMoneyIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.6em"
    height="1.6em"
    viewBox="0 0 64 64"
  >
    <path d="M0 0h64v64H0z" fill="none" />
    <ellipse cx="10.97" cy="52.578" fill="currentColor" rx="1.742" ry="1.188" />
    <path
      fill="currentColor"
      d="m62 46.669l-.654-.384c-.05-.029-5.047-2.994-6.289-6.592l-.277-.797l-.512.669c-.016.021-.726.899-2.713 1.929c-1.471-8.373-6.475-18.369-13.051-22.631c1.88.152 3.766-.004 5.586-.666c1.096-.398.623-2.184-.483-1.78c-1.492.543-2.987.691-4.479.615c3.663-3.357 6.539-8.502 6.539-12.264c0-.904 0-2.587-1.34-2.587c-.538 0-.973.336-1.574.8c-.922.711-2.314 1.787-4.359 1.787c-.779 0-2.205-.822-3.351-1.482C33.658 2.489 32.773 2 32.029 2c-1.232 0-3.043.996-4.641 1.875c-.65.357-1.539.847-1.723.894c-2.316 0-3.661-1.068-4.553-1.775c-.52-.414-.897-.714-1.4-.714c-1.318 0-1.318 1.581-1.318 3.412c0 3.534 2.692 8.199 6.217 11.334c-2.221.159-4.411.83-5.95 2.321c-.85.822.438 2.126 1.285 1.306c1.279-1.24 2.956-1.771 4.75-1.874q.076.274.189.54C17.369 24.72 12.03 37.545 12.03 46.203c0 .854.066 1.627.168 2.355c-1.938-.861-2.645-1.616-2.659-1.633l-.516-.595l-.254.75c-1.123 3.304-6.005 6.17-6.054 6.199L2 53.694l.727.393c.255.138.508.259.763.39l-.46.319l.243 3.04L22.326 62l7.224-4.621q1.093.006 2.218.006L40.212 62l19.089-6v-3.209l-.505-.303q.378-.24.755-.491l.669-.447l-.147-.072l.851-.233l.144-3.336l-.492-.349q.393-.235.785-.483zM20.213 5.692c0-.444.006-.79.015-1.059c.153.12.331.251.521.386c.583 1.396 1.686 3.406 3.556 4.672c2.272 1.54 1.97-.23 3.182-1.846c1.212-1.615 2.032-2.461 4.062 1.693c.885 1.811 2.36-3.25 3.762-3.989c.371.202.741.39 1.104.55c2.514 4.088 3.679 2.813 5.912-.585c.614-.36 1.118-.746 1.519-1.055q.003.139.004.311c0 3.21-2.623 7.814-5.835 10.817a3.6 3.6 0 0 0-.642-1.053c-1.297-1.469-3.324.16-4.285 1.229c-1.705-.548-4.483-2.057-6.293-1.193a4.6 4.6 0 0 0-1.226.831c-2.96-2.698-5.356-6.593-5.356-9.709m16.204 10.974a27 27 0 0 1-1.337-.32c.558-.481 1.07-.649 1.285.066c.023.078.037.167.052.254m-7.6.621q-.496-.096-1.021-.165a14 14 0 0 1-.779-.525c.914-.613 2.49-.287 3.996.224c-.743.075-1.476.237-2.196.466m.454 2.64c-.56.14-1.17.084-1.697-.126c.214-.113.43-.211.646-.31c.35.169.7.31 1.051.436M10.774 56.379a39.3 39.3 0 0 1-6.912-2.733c1.357-.892 4.313-3.049 5.515-5.641c.824.647 2.726 1.827 6.43 2.733c-.063.102-.14.211-.214.318c-3.162-.828-4.96-1.875-4.989-1.893l-.436-.26l-.209.467c-.275.612-.92.704-1.279.704c-.1 0-.167-.007-.176-.008l-.357-.052l-.13.342c-.266.698-1.358 1.61-1.758 1.903l-.668.49l.764.313c.284.116.361.223.365.251c.01.069-.111.251-.24.356l-.582.469l.677.313c1.387.64 2.958 1.17 4.529 1.607q-.186.183-.33.321m8.064-3.726c1.398.196 2.947.32 4.639.32h.001q.527 0 1.073-.017a1 1 0 0 0 .103.213q.133.203.361.334l-2.552 2.181l-.146-.003c-1.137 0-1.985.418-2.392 1.162a69 69 0 0 1-4.602-.747a51 51 0 0 0 3.515-3.443M7.489 53.85c.1-.189.165-.418.13-.668a1 1 0 0 0-.307-.59c.449-.385 1.068-.979 1.408-1.594c.773-.011 1.411-.304 1.813-.822c.677.354 2.202 1.069 4.455 1.689c-.921 1.155-2.162 2.465-3.127 3.439c-1.504-.398-3.019-.878-4.372-1.454m14.251 4.209l-.205.001c-.861 0-3.714-.07-7.483-.855c.132-.112.269-.227.396-.337c3.058.639 5.524.913 5.709.934l.366.039l.113-.355c.247-.766 1.158-.879 1.68-.879c.143 0 .238.009.249.01l.194.021l4.433-3.788l-1.185-.039c-.396-.014-.563-.103-.604-.164l.251-.657l-.694.029q-.759.033-1.483.033h-.001c-1.396 0-2.691-.092-3.888-.237l.278-.328c2.416.323 5.309.522 8.802.497c-.834 1.17-2.914 3.657-6.928 6.075m10.024-4.345v1.825q-.853 0-1.665-.006l-.163-2.054l-1.354.11c.912-1.078 1.301-1.797 1.336-1.862l.367-.694l-.775.014c-7.418.136-12.256-.748-15.31-1.73c-.223-.902-.352-1.922-.352-3.113c0-8.123 5.191-20.401 12.083-25.377c1.221 1.181 3.073 1.698 4.833.549c.386-.252.722-.582 1.037-.933c.075.002.152.019.228.019c.252 0 .508-.021.763-.053c.323.129.639.259.932.388c1.403.618 2.601.234 3.419-.618c6.313 3.82 11.371 13.925 12.702 22.093c-2.886 1.154-7.464 2.28-14.49 2.478c1.386-.792 2.426-2.124 2.052-3.874c-.393-1.85-1.939-2.37-3.54-2.455q-.007-1.302.002-2.605c.491.217.962.467 1.39.734c.756.475 1.44-.756.689-1.231a10.3 10.3 0 0 0-2.072-.999q.015-1.508.015-3.014c.001-.92-1.366-.92-1.366 0q-.001 1.325-.014 2.646a7.1 7.1 0 0 0-2.202-.037a27 27 0 0 0-.432-1.97c-.226-.886-1.546-.511-1.317.378c.168.639.305 1.275.418 1.92c-.058.022-.121.033-.178.059c-1.852.733-2.982 2.602-1.627 4.345c.631.812 1.456 1.14 2.359 1.249c.049 1.203.08 2.407.115 3.609c-.605-.393-1.156-.897-1.655-1.43c-.618-.652-1.583.355-.966 1.006c.839.893 1.72 1.568 2.675 2c.043 1.027.104 2.057.204 3.079c.088.907 1.456.912 1.367 0a54 54 0 0 1-.187-2.657c.52.09 1.066.113 1.646.058c.065.946.141 1.892.249 2.838c.062.542.58.755.962.645l-.085 1.964c-.602.054-1.216.104-1.856.146l-.762.05l.406.656c.041.066.502.795 1.531 1.856h-1.412zm24.888-6.582c-1.257.591-2.847 1.133-4.467 1.606c-.996-1.029-2.27-2.402-3.221-3.62c2.119-.642 3.305-1.304 3.84-1.661c.423.373.983.567 1.646.566c.22 0 .415-.021.565-.045c.48.622 1.254 1.34 1.738 1.769q-.344.353-.331.776c.008.24.104.444.23.609m-7.155 3.286q.307.27.63.55c-4.054 1.075-7.071 1.192-7.728 1.203c-4.198-2.561-6.374-5.271-7.213-6.491c3.513-.088 6.417-.406 8.839-.844a24 24 0 0 0 .299.36a53 53 0 0 1-5.877.583l-.807.034l.444.679c-.001.001-.091.169-.687.285l-.969.189l4.764 3.857l.222-.06c.005-.001.425-.114.933-.114c.733 0 1.234.223 1.486.659l.16.276l.311-.055a87 87 0 0 0 5.193-1.111M35.4 47.479l-1.138-.062c-.053-.568-.106-1.136-.146-1.704c.2.332.61.956 1.284 1.766m-1.408-3.661a105 105 0 0 1-.119-4.041q.248.01.48.043c1.768.268 2.23 2.234.85 3.34c-.36.285-.775.494-1.211.658m10.439 6.752c-.448-.553-1.161-.843-2.083-.843c-.385 0-.724.052-.938.094l-2.995-2.427q.372-.214.509-.546a1 1 0 0 0 .052-.171c2.374-.13 4.374-.367 6.065-.657c.82.915 2.025 2.177 3.623 3.644c-1.963.467-3.6.787-4.233.906M32.505 39.813c.019 1.449.055 2.902.132 4.35c-.129.02-.256.045-.383.058c-.43.049-.838.013-1.226-.085c-.049-1.4-.081-2.803-.134-4.204c.538-.025 1.083-.078 1.611-.119m-1.68-1.265a44 44 0 0 0-.31-3.286a5.3 5.3 0 0 1 1.987.101a285 285 0 0 0-.005 3.067c-.439.024-.856.066-1.223.099a6 6 0 0 1-.449.019m-1.372-.175c-.085-.023-.169-.041-.256-.07a2.7 2.7 0 0 1-1.057-.667c-.854-.797.318-1.579 1.057-1.95c.116.89.196 1.788.256 2.687M40.49 57.839c-4.341-2.218-6.67-4.683-7.595-5.825c.665-.05 1.294-.11 1.917-.173l7.118 4.62l15.61-4.288c-8.05 4.852-16.003 5.591-17.05 5.666m12.892-7.89l-.462-.463c1.776-.538 3.494-1.162 4.775-1.848l.779-.419l-.79-.402c-.177-.091-.35-.258-.353-.321c.002-.024.072-.152.375-.326l.578-.332l-.514-.428c-.016-.013-1.619-1.344-2.182-2.201l-.186-.28l-.319.093c-.003 0-.277.079-.633.079c-.55.001-.962-.179-1.226-.533l-.292-.387l-.366.315c-.019.016-1.152.945-4.191 1.823a10 10 0 0 1-.289-.44c3.685-1.117 5.568-2.469 6.384-3.209c1.31 2.834 4.429 5.117 5.783 6.012a38 38 0 0 1-6.871 3.267"
    />
    <path
      fill="currentColor"
      d="M44.38 47.117c-.997-.271-2.122-.086-2.516.409c-.391.497.103 1.123 1.099 1.396c.998.271 2.122.085 2.516-.411c.391-.497-.101-1.121-1.099-1.394"
    />
  </svg>
);

const DeliveryIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.6em"
    height="1.6em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 17.972c-1.097-.054-1.78-.217-2.268-.704s-.65-1.171-.704-2.268M9 18h6m4-.028c1.097-.054 1.78-.217 2.268-.704C22 16.535 22 15.357 22 13v-2h-4.7c-.745 0-1.117 0-1.418-.098a2 2 0 0 1-1.284-1.284C14.5 9.317 14.5 8.945 14.5 8.2c0-1.117 0-1.675-.147-2.127a3 3 0 0 0-1.926-1.926C11.975 4 11.417 4 10.3 4H2m0 4h6m-6 3h4"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.5 6h1.821c1.456 0 2.183 0 2.775.354c.593.353.938.994 1.628 2.276L22 11"
      />
    </g>
  </svg>
);

const MoneyIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.6em"
    height="1.6em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M23.62 3.058c.51-2.2-3.709-3.519-5.838-2.909c-1.66.52-2.16 1.76-1.7 2.799a2.81 2.81 0 0 0 1.06 3.049a5.11 5.11 0 0 0 5.578-.07a1.93 1.93 0 0 1-.93 1.18c-.402.313-.86.547-1.35.689a.302.302 0 1 0 .08.6a3.5 3.5 0 0 0 2.35-.67a2.31 2.31 0 0 0 .59-2.58a2.36 2.36 0 0 0 .16-2.088m-5.498-1.87a5.7 5.7 0 0 1 3.208.07c2.34.69 2 2.09.22 2.49c-3.148.72-6.107-1.62-3.428-2.56m1.999 4.459a5.2 5.2 0 0 1-2.4-.49a1.61 1.61 0 0 1-.919-1.32a5.7 5.7 0 0 0 6.198.16c-.17 1.25-1.61 1.62-2.92 1.65zm-13.385.18c.87 2.259 4.998 2.559 6.818.86a2.42 2.42 0 0 0 .6-2.69c.51-2.199-3.71-3.518-5.848-2.908c-1.65.52-2.15 1.759-1.69 2.798a3.77 3.77 0 0 0 .12 1.94m6.208.17c-1.25 1-4.938.87-5.548-.75a3 3 0 0 1-.1-.44a5.7 5.7 0 0 0 6.257.13a1.53 1.53 0 0 1-.61 1.06m-1.08-3.769c2.35.69 2 2.09.22 2.5a5.4 5.4 0 0 1-3.638-.47c-2.24-1.35.32-2.94 3.418-2.03M1.718 12.194c.08 0 2.8-.87 2.88-.9a.33.33 0 0 0 0 .5c.26.28-.33 1-.49 1.19c-.3.489-.67.93-1.1 1.31c-.32.21-.33-.12-.44-.18s-.42-.64-.59-.7s-.52.2-.3.53s.44.59.7.929c1.76 3.349 1.91 3.788 2.4 4.258a1.2 1.2 0 0 0 .999.37c1.53-.09 13.864-4.148 15.743-4.998a1 1 0 0 0 .59-.6c.15-.93-4.768-6.137-6.297-6.327c-1-.12-11.496 2.919-14.115 3.998a.35.35 0 0 0 .02.62m16.394 2.35a8.8 8.8 0 0 1 1.769-2.11c.332.335.614.715.84 1.13c-.72.3-1.87.71-2.61.98m-8.107-4.709c.09 0 5.228-1.32 5.668-1.26c.76.11 2.998 2.57 3.558 3.15c-1.53.709-2.159 2.368-1.879 3.078c-.89.32-7.817 2.739-9.396 3.269c-.47-2.22-4.119-2.17-3.719-1.27a.27.27 0 0 0 .11.15s.63.06.87.17c.753.228 1.44.637 2 1.19a6.3 6.3 0 0 1-1.71.38c-.4-.1-.72-.79-2.38-3.72c2.07-.399 3-2.998 1.88-3.708c-.09-.11-.94.11 4.998-1.429"
    />
    <path
      fill="currentColor"
      d="M9.435 13.324c.43.63 1.25.5 2 .39c1.209-.19 1.279.34.24.69a2.9 2.9 0 0 1-1 .16a.342.342 0 1 0-.07.679c.467.073.944.046 1.4-.08c0 .33.809.91 1.089.74s0-1.06 0-1.14v-.07c.92-.76.27-1.91-.72-2.13a11.6 11.6 0 0 0-2 .11c-.27-.309-.869-.809 1.31-.639a.303.303 0 1 0 .09-.6a6 6 0 0 0-1.17-.16c-.21-.55-.999-.92-1.249-.78s0 .9.14 1.12a1.4 1.4 0 0 0-.36.63c-.13.35.11.75.3 1.08m3.789-3.259a4.26 4.26 0 0 0 3.998 1.13a.34.34 0 1 0 0-.68a14.6 14.6 0 0 1-3.688-1.2c-.33-.2-1.01.33-.31.75"
    />
    <path
      fill="currentColor"
      d="M3.188 19.661c.437.652.97 1.235 1.58 1.73c1.997 1.109 14.992-4.1 17.142-4.93a.35.35 0 0 0-.24-.65c-1 .37-15.473 5.169-16.443 4.689c-.5-.397-.95-.854-1.34-1.36c-1.06-1.34-2.129-3.898-2.638-3.838a.3.3 0 0 0-.28.38a45 45 0 0 0 2.219 3.978"
    />
    <path
      fill="currentColor"
      d="M22 18.062c-1.11.4-16.223 5.367-17.343 4.878a8 8 0 0 1-1.41-1.35C2.189 20.33 1.3 18.491.79 17.922c-.23-.26-.65-.12-.57.25c0 .18.45.62.7 1.11c.13.23.23.479.34.719a13.1 13.1 0 0 0 2.279 3.239a1.73 1.73 0 0 0 1.699.74c3.998-.23 13.305-3.84 16.993-5.269a.35.35 0 0 0-.23-.65"
    />
  </svg>
);

const { Title, Text } = Typography;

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

const OrderDetailsPage = () => {
  const params = useParams();
  const router = useRouter();
  const orderId = params.orderId;

  const [order, setOrder] = useState(null);
  const [backupOrder, setBackupOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: "",
    phoneNumber: "",
    address: "",
  });
  const [isMobile, setIsMobile] = useState(false);

  const startEditing = () => {
    setBackupOrder(JSON.parse(JSON.stringify(order)));
    setIsEditing(true);
  };

  const cancelEditing = () => {
    if (backupOrder) {
      setOrder(backupOrder);
      setEditData({
        name: backupOrder.name,
        phoneNumber: backupOrder.phoneNumber,
        address: backupOrder.address,
      });
    }
    setIsEditing(false);
  };

  // Handle responsiveness
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ── Add-item modal ────────────────────────────────────
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [addForm] = Form.useForm();
  const [addingItem, setAddingItem] = useState(false);
  const [selectedProductInModal, setSelectedProductInModal] = useState(null);

  // ── Fetch order ───────────────────────────────────────
  const fetchOrder = useCallback(async () => {
    setLoading(true);
    const res = await getOrderById(orderId);
    if (res.success) {
      setOrder(res.data);
      setEditData({
        name: res.data.name,
        phoneNumber: res.data.phoneNumber,
        address: res.data.address,
      });
      if (!res.data.isRead) {
        markOrderAsRead(orderId).then((readRes) => {
          if (readRes.success) {
            setOrder((prev) => (prev ? { ...prev, isRead: true } : null));
          }
        });
      }
    } else {
      message.error(res.message);
    }
    setLoading(false);
  }, [orderId]);

  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  // ── Load products for the modal ───────────────────────
  const openAddModal = async () => {
    setAddModalOpen(true);
    if (allProducts.length === 0) {
      const res = await getProducts();
      if (res.success) setAllProducts(res.data);
    }
  };

  // ── Computed totals ───────────────────────────────────
  const subtotal =
    order?.items?.reduce(
      (acc, item) => acc + Number(item.price) * item.quantity,
      0
    ) ?? 0;
  const shipping = Number(order?.totalPrice ?? 0) - subtotal; // يستخدم قيمة DB
  const total = Number(order?.totalPrice ?? 0);

  // ── Status change ─────────────────────────────────────
  const handleStatusChange = async (value) => {
    const res = await updateOrderStatus(orderId, value);
    if (res.success) {
      setOrder((prev) => ({ ...prev, status: value }));
      message.success(res.message);
    } else {
      message.error(res.message);
    }
  };

  // ── Remove item ───────────────────────────────────────
  const handleRemoveItem = async (itemId) => {
    const res = await removeOrderItem(orderId, itemId);
    if (res.success) {
      message.success(res.message);
      // نعيد جلب الطلب من DB ليتحدث totalPrice + shipping بشكل صحيح
      fetchOrder();
    } else {
      message.error(res.message);
    }
  };

  // ── Add item ──────────────────────────────────────────
  const handleAddItem = async (values) => {
    // Check if the item already exists in the order (same productId, flavor, and size)
    const exists = order?.items?.some(
      (item) =>
        item.productId === values.productId &&
        (item.flavor || "") === (values.flavor || "") &&
        (item.size || "") === (values.size || "")
    );

    if (exists) {
      message.warning(
        "هذا المنتج مضاف بالفعل للطلب بنفس الحجم والنكهة. يمكنك زيادة الكمية مباشرة من الجدول."
      );
      return;
    }

    setAddingItem(true);
    const res = await addOrderItem(orderId, {
      productId: values.productId,
      quantity: values.quantity,
      flavor: values.flavor,
      size: values.size,
    });
    if (res.success) {
      setOrder((prev) => ({ ...prev, items: [...prev.items, res.item] }));
      message.success(res.message);
      setAddModalOpen(false);
      addForm.resetFields();
      setSelectedProductInModal(null);
      // أعد جلب الطلب لتحديث الإجمالي
      fetchOrder();
    } else {
      message.error(res.message);
    }
    setAddingItem(false);
  };

  // ── Save customer info & item quantities ──────────────────
  const handleSave = async () => {
    setSaving(true);
    try {
      // 1. تحديث بيانات العميل
      const resDetails = await updateOrder(orderId, editData);
      if (!resDetails.success) {
        message.error(resDetails.message);
        setSaving(false);
        return;
      }

      // 2. تحديث كميات المواد
      const itemsToUpdate = order.items.map((item) => ({
        id: item.id,
        quantity: item.quantity,
      }));
      const resItems = await updateOrderItems(orderId, itemsToUpdate);
      if (resItems.success) {
        setOrder((prev) => ({ ...prev, ...editData }));
        setIsEditing(false);
        setBackupOrder(null);
        message.success("تم حفظ جميع التعديلات بنجاح");
        fetchOrder(); // إعادة جلب الطلب لتحديث التوتال من قاعدة البيانات
      } else {
        message.error(resItems.message);
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ أثناء حفظ التعديلات");
    } finally {
      setSaving(false);
    }
  };

  // ── Table columns ─────────────────────────────────────
  const columns = [
    {
      title: "المنتج",
      key: "product",
      render: (_, record) => {
        const img = record.product?.productImages?.[0]?.image;
        const name = record.product?.name ?? "—";
        return (
          <Space>
            <Avatar
              src={img}
              shape="square"
              size={56}
              style={{ borderRadius: 8, background: "#f0f0f0", flexShrink: 0 }}
            />
            <div>
              <Text strong style={{ display: "block" }}>
                {name}
              </Text>
              {(record.flavor || record.size) && (
                <div style={{ marginTop: 4 }}>
                  {record.flavor && (
                    <Tag
                      size="small"
                      color="blue"
                      style={{ borderRadius: 4, fontSize: 10 }}
                    >
                      {record.flavor}
                    </Tag>
                  )}
                  {record.size && (
                    <Tag
                      size="small"
                      color="orange"
                      style={{ borderRadius: 4, fontSize: 10 }}
                    >
                      {record.size}
                    </Tag>
                  )}
                </div>
              )}
            </div>
          </Space>
        );
      },
    },
    {
      title: "السعر",
      dataIndex: "price",
      key: "price",
      render: (p) => <Text>{Number(p).toLocaleString()} د.ع</Text>,
    },
    {
      title: "الكمية",
      dataIndex: "quantity",
      key: "quantity",
      render: (q, record) => (
        <InputNumber
          min={1}
          value={q}
          disabled={!isEditing}
          onChange={(val) =>
            setOrder((prev) => ({
              ...prev,
              items: prev.items.map((item) =>
                item.id === record.id ? { ...item, quantity: val } : item
              ),
            }))
          }
          style={{ width: 70 }}
        />
      ),
    },
    {
      title: "المجموع",
      key: "total",
      render: (_, record) => (
        <Text strong>
          {(Number(record.price) * record.quantity).toLocaleString()} د.ع
        </Text>
      ),
    },
    {
      title: "",
      key: "action",
      render: (_, record) => (
        <Popconfirm
          title="هل أنت متأكد من حذف هذا المنتج؟"
          onConfirm={() => handleRemoveItem(record.id)}
          okText="نعم"
          cancelText="لا"
        >
          <Button type="text" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      ),
    },
  ];

  if (loading) return <ShopOrderDetailsLoading />;
  if (!order)
    return (
      <div style={{ textAlign: "center", padding: 80 }}>الطلب غير موجود</div>
    );

  return (
    <div
      style={{
        padding: isMobile ? "0 16px 50px 16px" : "0 0 50px 0",
        direction: "rtl",
      }}
    >
      {/* ── Header ──────────────────────────────────── */}
      {/* ── Header ──────────────────────────────────── */}
      <Row
        gutter={[16, 16]}
        align="middle"
        style={{ marginBottom: 24 }}
        className="no-print"
      >
        <Col span={24}>
          <Breadcrumb
            items={[
              { title: <Link href="/shopadmin">لوحة التحكم</Link> },
              { title: <Link href="/shopadmin/ordders">الطلبات</Link> },
              { title: `طلب #${orderId}` },
            ]}
            style={{ marginBottom: 16 }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              justifyContent: "space-between",
              alignItems: isMobile ? "flex-start" : "center",
              gap: 16,
            }}
          >
            <Space size={16} wrap>
              <Button
                icon={<ArrowRightOutlined />}
                onClick={() => router.back()}
                style={{ borderRadius: 10 }}
              />
              <Title level={isMobile ? 3 : 2} style={{ margin: 0 }}>
                تفاصيل الطلب #{orderId}
              </Title>
              {renderOrderStatusTag(order.status)}
            </Space>
            <Space
              wrap
              style={{
                width: isMobile ? "100%" : "auto",
                justifyContent: isMobile ? "flex-start" : "flex-end",
              }}
            >
              {!isEditing ? (
                <Button type="primary" ghost onClick={startEditing}>
                  تعديل الطلب
                </Button>
              ) : (
                <Space>
                  <Button
                    type="primary"
                    icon={<SaveOutlined />}
                    loading={saving}
                    onClick={handleSave}
                  >
                    حفظ التعديلات
                  </Button>
                  <Button onClick={cancelEditing} disabled={saving}>
                    إلغاء التعديل
                  </Button>
                </Space>
              )}
              <Button icon={<PrinterOutlined />} onClick={() => window.print()}>
                طباعة الوصل
              </Button>
            </Space>
          </div>
        </Col>
      </Row>

      {/* ── Printable Receipt ───────────────────────── */}
      <div className="print-only" style={{ display: "none" }}>
        <div
          style={{
            padding: "24px",
            direction: "rtl",
            fontFamily: "Tajawal, sans-serif, system-ui",
            color: "#1a1a1a",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          {/* Top Header Card */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "30px",
              borderBottom: "2px solid #e8e8e8",
              paddingBottom: "20px",
            }}
          >
            <div>
              <h1
                style={{
                  margin: 0,
                  fontSize: "26px",
                  fontWeight: 900,
                  color: "#111",
                }}
              >
                {order.gym?.name || "متجر المكملات"}
              </h1>
              <p
                style={{ margin: "6px 0 0 0", color: "#666", fontSize: "14px" }}
              >
                وصل استلام طلب وتفاصيل الفاتورة
              </p>
            </div>
            <div style={{ textAlign: "left" }}>
              <div
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#473aed",
                }}
              >
                طلب رقم #{orderId}
              </div>
              <p
                style={{ margin: "6px 0 0 0", color: "#666", fontSize: "13px" }}
              >
                التاريخ:{" "}
                {new Date(order.createdAt).toLocaleDateString("ar-IQ", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          {/* Info Columns */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                border: "1px solid #e8e8e8",
                padding: "16px",
                borderRadius: "12px",
                backgroundColor: "#fafafa",
              }}
            >
              <h3
                style={{
                  margin: "0 0 10px 0",
                  fontSize: "14px",
                  fontWeight: 800,
                  color: "#555",
                  borderBottom: "1px solid #e8e8e8",
                  paddingBottom: "6px",
                }}
              >
                معلومات الزبون
              </h3>
              <p style={{ margin: "6px 0", fontSize: "13px" }}>
                <strong>الاسم:</strong> {order.name}
              </p>
              <p style={{ margin: "6px 0", fontSize: "13px" }}>
                <strong>الهاتف:</strong> {order.phoneNumber}
              </p>
              <p style={{ margin: "6px 0", fontSize: "13px" }}>
                <strong>العنوان:</strong> {order.address}
              </p>
            </div>

            <div
              style={{
                border: "1px solid #e8e8e8",
                padding: "16px",
                borderRadius: "12px",
                backgroundColor: "#fafafa",
              }}
            >
              <h3
                style={{
                  margin: "0 0 10px 0",
                  fontSize: "14px",
                  fontWeight: 800,
                  color: "#555",
                  borderBottom: "1px solid #e8e8e8",
                  paddingBottom: "6px",
                }}
              >
                تفاصيل الشحن والدفع
              </h3>
              <p style={{ margin: "6px 0", fontSize: "13px" }}>
                <strong>طريقة الدفع:</strong> الدفع عند الاستلام (COD)
              </p>
              <p
                style={{
                  margin: "6px 0",
                  fontSize: "13px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <strong>حالة الطلب:</strong>{" "}
                {renderOrderStatusTag(order.status)}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginBottom: "30px",
              fontSize: "13px",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#fafafa",
                  borderBottom: "2px solid #e8e8e8",
                }}
              >
                <th
                  style={{
                    textAlign: "right",
                    padding: "12px 8px",
                    fontWeight: "bold",
                    color: "#333",
                  }}
                >
                  المنتج
                </th>
                <th
                  style={{
                    textAlign: "center",
                    padding: "12px 8px",
                    fontWeight: "bold",
                    color: "#333",
                  }}
                >
                  سعر الوحدة
                </th>
                <th
                  style={{
                    textAlign: "center",
                    padding: "12px 8px",
                    fontWeight: "bold",
                    color: "#333",
                  }}
                >
                  الكمية
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "12px 8px",
                    fontWeight: "bold",
                    color: "#333",
                  }}
                >
                  المجموع
                </th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr
                  key={item.id}
                  style={{
                    borderBottom: "1px solid #f0f0f0",
                  }}
                >
                  <td style={{ padding: "12px 8px" }}>
                    <div style={{ fontWeight: "bold", color: "#222" }}>
                      {item.product?.name ?? "—"}
                    </div>
                    {(item.flavor || item.size) && (
                      <div
                        style={{
                          fontSize: "11px",
                          color: "#777",
                          marginTop: "4px",
                          display: "flex",
                          gap: "8px",
                        }}
                      >
                        {item.flavor && <span>النكهة: {item.flavor}</span>}
                        {item.size && <span>الحجم: {item.size}</span>}
                      </div>
                    )}
                  </td>
                  <td
                    style={{
                      textAlign: "center",
                      padding: "12px 8px",
                      color: "#444",
                    }}
                  >
                    {Number(item.price).toLocaleString()} د.ع
                  </td>
                  <td
                    style={{
                      textAlign: "center",
                      padding: "12px 8px",
                      color: "#444",
                      fontWeight: "bold",
                    }}
                  >
                    {item.quantity}
                  </td>
                  <td
                    style={{
                      textAlign: "left",
                      padding: "12px 8px",
                      fontWeight: "bold",
                      color: "#111",
                    }}
                  >
                    {(Number(item.price) * item.quantity).toLocaleString()} د.ع
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pricing Totals Card */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              marginTop: "10px",
            }}
          >
            <div
              style={{
                width: "280px",
                border: "1px solid #e8e8e8",
                padding: "16px",
                borderRadius: "12px",
                backgroundColor: "#fafafa",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                  fontSize: "13px",
                }}
              >
                <span style={{ color: "#666" }}>
                  المجموع الفرعي (بدون توصيل) :{" "}
                </span>
                <span style={{ fontWeight: 600 }}>
                  {subtotal.toLocaleString()} د.ع
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                  fontSize: "13px",
                }}
              >
                <span style={{ color: "#666" }}>أجور التوصيل:</span>
                <span style={{ fontWeight: 600 }}>
                  {shipping > 0 ? `${shipping.toLocaleString()} د.ع` : "مجاني"}
                </span>
              </div>
              <div
                style={{
                  borderTop: "1px solid #e8e8e8",
                  marginTop: "12px",
                  paddingTop: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: "14px",
                    color: "#111",
                  }}
                >
                  المجموع الكلي:
                </span>
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: "17px",
                    color: "#473aed",
                  }}
                >
                  {total.toLocaleString()} د.ع
                </span>
              </div>
            </div>
          </div>

          {/* Footer Receipt Note */}
          <div
            style={{
              marginTop: "50px",
              textAlign: "center",
              borderTop: "1px dashed #e8e8e8",
              paddingTop: "20px",
              color: "#888",
              fontSize: "12px",
            }}
          >
            <p style={{ margin: "4px 0" }}>شكراً لتسوقكم وثقتكم بنا!</p>
            <p style={{ margin: "4px 0", fontSize: "10px", color: "#aaa" }}>
              تم توليد هذا الوصل إلكترونياً
            </p>
          </div>
        </div>
      </div>

      {/* ── Main Content ────────────────────────────── */}
      <Row gutter={[24, 24]} className="no-print">
        {/* Items Table */}
        <Col xs={24} lg={16}>
          <Card
            title="المنتجات"
            variant={false}
            style={{
              borderRadius: 16,
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
            }}
            extra={
              <Button
                type="dashed"
                icon={<PlusOutlined />}
                onClick={openAddModal}
              >
                إضافة منتج
              </Button>
            }
          >
            {isMobile ? (
              <div
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                {order.items.map((item) => {
                  const img = item.product?.productImages?.[0]?.image;
                  return (
                    <div
                      key={item.id}
                      style={{
                        padding: 16,
                        background: "var(--bg-primary)",
                        borderRadius: 12,
                        display: "flex",
                        gap: 12,
                        position: "relative",
                      }}
                    >
                      <Avatar
                        src={img}
                        shape="square"
                        size={64}
                        style={{
                          borderRadius: 8,
                          background: "var(--bg-card)",
                          flexShrink: 0,
                        }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <Text strong style={{ display: "block", fontSize: 14 }}>
                          {item.product?.name ?? "—"}
                        </Text>
                        {(item.flavor || item.size) && (
                          <div
                            style={{
                              marginTop: 4,
                              display: "flex",
                              gap: 4,
                              flexWrap: "wrap",
                            }}
                          >
                            {item.flavor && (
                              <Tag
                                size="small"
                                color="blue"
                                style={{
                                  borderRadius: 4,
                                  fontSize: 10,
                                  margin: 0,
                                }}
                              >
                                {item.flavor}
                              </Tag>
                            )}
                            {item.size && (
                              <Tag
                                size="small"
                                color="orange"
                                style={{
                                  borderRadius: 4,
                                  fontSize: 10,
                                  margin: 0,
                                }}
                              >
                                {item.size}
                              </Tag>
                            )}
                          </div>
                        )}
                        <div
                          style={{
                            marginTop: 8,
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <div>
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              الكمية:{" "}
                            </Text>
                            <InputNumber
                              min={1}
                              value={item.quantity}
                              disabled={!isEditing}
                              onChange={(val) =>
                                setOrder((prev) => ({
                                  ...prev,
                                  items: prev.items.map((it) =>
                                    it.id === item.id
                                      ? { ...it, quantity: val }
                                      : it
                                  ),
                                }))
                              }
                              size="small"
                              style={{ width: 60 }}
                            />
                          </div>
                          <Text strong style={{ fontSize: 14 }}>
                            {(
                              Number(item.price) * item.quantity
                            ).toLocaleString()}{" "}
                            د.ع
                          </Text>
                        </div>
                      </div>
                      <Popconfirm
                        title="حذف المنتج؟"
                        onConfirm={() => handleRemoveItem(item.id)}
                        okText="نعم"
                        cancelText="لا"
                      >
                        <Button
                          type="text"
                          danger
                          icon={<DeleteOutlined />}
                          style={{ position: "absolute", top: 8, left: 8 }}
                        />
                      </Popconfirm>
                    </div>
                  );
                })}
                {order.items.length === 0 && (
                  <Text
                    type="secondary"
                    style={{ textAlign: "center", padding: 20 }}
                  >
                    لا توجد منتجات
                  </Text>
                )}
              </div>
            ) : (
              <Table
                dataSource={order.items}
                columns={columns}
                pagination={false}
                rowKey="id"
                locale={{ emptyText: "لا توجد منتجات في هذا الطلب" }}
              />
            )}

            <div
              style={{
                marginTop: 32,
                padding: 24,
                background: "var(--bg-primary)",
                borderRadius: 16,
              }}
            >
              <Row justify="space-between" gutter={[0, 12]}>
                <Col span={12}>
                  <Text
                    className="flex gap-4"
                    type="secondary"
                    style={{ fontSize: 16 }}
                  >
                    المجموع الفرعي (بدون توصيل) <MoneyIcon />
                  </Text>
                </Col>
                <Col span={8} style={{ textAlign: "left" }}>
                  <Text strong style={{ fontSize: 16 }}>
                    {subtotal.toLocaleString()} د.ع
                  </Text>
                </Col>
                <Col span={12}>
                  <Text
                    type="secondary"
                    style={{ fontSize: 16 }}
                    className="flex gap-4"
                  >
                    أجور التوصيل <DeliveryIcon />
                  </Text>
                </Col>
                <Col span={8} style={{ textAlign: "left" }}>
                  <Text strong style={{ fontSize: 16 }}>
                    {shipping > 0 ? shipping.toLocaleString() : "—"}{" "}
                    {shipping > 0 ? "د.ع" : ""}
                  </Text>
                </Col>
                <Col span={24}>
                  <Divider style={{ margin: "12px 0" }} />
                </Col>

                <Col span={12}>
                  <Text
                    type="secondary"
                    style={{ fontSize: 20 }}
                    className="flex items-center gap-4"
                  >
                    المجموع الكلي <TotalMoneyIcon />
                  </Text>
                </Col>
                <Col span={8} style={{ textAlign: "left" }}>
                  <Text
                    strong
                    style={{ fontSize: 24, color: "var(--accent-violet)" }}
                  >
                    {total.toLocaleString()} د.ع
                  </Text>
                </Col>
              </Row>
            </div>
          </Card>
        </Col>

        {/* Sidebar */}
        <Col xs={24} lg={8}>
          <Space orientation="vertical" style={{ width: "100%" }} size={24}>
            {/* Status */}
            <Card
              title="إدارة الحالة"
              variant={false}
              style={{
                borderRadius: 16,
                boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
              }}
            >
              <Text
                type="secondary"
                style={{ display: "block", marginBottom: 8 }}
              >
                تحديث حالة الطلب الحالية:
              </Text>
              <Select
                style={{ width: "100%" }}
                size="large"
                value={order.status}
                onChange={handleStatusChange}
              >
                <Select.Option value="PENDING">قيد الانتظار</Select.Option>
                <Select.Option value="ACCEPTED">تم القبول</Select.Option>
                <Select.Option value="DELIVERED">شركة توصيل</Select.Option>
                <Select.Option value="COMPLETED">مكتمل</Select.Option>
                <Select.Option value="CANCELLED">ملغي</Select.Option>
              </Select>
            </Card>

            {/* Customer Info */}
            <Card
              title="معلومات الزبون"
              variant={false}
              style={{
                borderRadius: 16,
                boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
              }}
              extra={
                !isEditing && (
                  <Button type="link" onClick={startEditing}>
                    تعديل
                  </Button>
                )
              }
            >
              <Space direction="vertical" size={16} style={{ width: "100%" }}>
                <div>
                  <Text
                    type="secondary"
                    style={{ fontSize: 12, display: "block" }}
                  >
                    الاسم الكامل
                  </Text>
                  {isEditing ? (
                    <Input
                      value={editData.name}
                      onChange={(e) =>
                        setEditData({ ...editData, name: e.target.value })
                      }
                    />
                  ) : (
                    <Text strong>{order.name}</Text>
                  )}
                </div>
                <div>
                  <Text
                    type="secondary"
                    style={{ fontSize: 12, display: "block" }}
                  >
                    رقم الهاتف
                  </Text>
                  {isEditing ? (
                    <Input
                      value={editData.phoneNumber}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          phoneNumber: e.target.value,
                        })
                      }
                    />
                  ) : (
                    <Text strong>{order.phoneNumber}</Text>
                  )}
                </div>
                <div>
                  <Text
                    type="secondary"
                    style={{ fontSize: 12, display: "block" }}
                  >
                    العنوان
                  </Text>
                  {isEditing ? (
                    <Input.TextArea
                      value={editData.address}
                      onChange={(e) =>
                        setEditData({ ...editData, address: e.target.value })
                      }
                    />
                  ) : (
                    <Text strong>{order.address}</Text>
                  )}
                </div>
                <Divider style={{ margin: "8px 0" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <ClockCircleOutlined style={{ color: "#8c8c8c" }} />
                  <Text type="secondary">
                    {new Date(order.createdAt).toLocaleDateString("ar-IQ", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Text>
                </div>
              </Space>
            </Card>
          </Space>
        </Col>
      </Row>

      {/* ── Add Product Modal ────────────────────────── */}
      <Modal
        title="إضافة منتج للطلب"
        open={addModalOpen}
        onCancel={() => {
          setAddModalOpen(false);
          addForm.resetFields();
        }}
        footer={null}
        style={{ direction: "rtl" }}
        destroyOnHidden
      >
        <Form
          form={addForm}
          layout="vertical"
          onFinish={handleAddItem}
          style={{ marginTop: 16 }}
        >
          <Form.Item
            name="productId"
            label="اختر المنتج"
            rules={[{ required: true, message: "يرجى اختيار منتج" }]}
          >
            <Select
              showSearch
              placeholder="ابحث عن منتج..."
              filterOption={(input, option) =>
                (option?.label ?? "")
                  .toLowerCase()
                  .includes(input.toLowerCase())
              }
              options={allProducts.map((p) => ({
                value: p.id,
                label: p.name,
              }))}
              onChange={(id) =>
                setSelectedProductInModal(allProducts.find((p) => p.id === id))
              }
              optionRender={(option) => {
                const p = allProducts.find((x) => x.id === option.value);
                const img = p?.productImages?.[0]?.image;
                return (
                  <Space>
                    {img && (
                      <Avatar
                        src={img}
                        shape="square"
                        size={32}
                        style={{ borderRadius: 4 }}
                      />
                    )}
                    <div>
                      <div style={{ fontWeight: 600 }}>{option.label}</div>
                      <div style={{ fontSize: 11, color: "#888" }}>
                        {Number(p?.endPrice ?? 0).toLocaleString()} د.ع
                      </div>
                    </div>
                  </Space>
                );
              }}
              size="large"
            />
          </Form.Item>

          {selectedProductInModal?.flavors?.length > 0 && (
            <Form.Item name="flavor" label="النكهة">
              <Select placeholder="اختر النكهة">
                {selectedProductInModal.flavors.map((f, i) => (
                  <Select.Option key={i} value={f.name}>
                    {f.name}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          )}

          {selectedProductInModal?.sizes?.length > 0 && (
            <Form.Item name="size" label="الحجم">
              <Select placeholder="اختر الحجم">
                {selectedProductInModal.sizes.map((s, i) => (
                  <Select.Option key={i} value={s.name}>
                    {s.name}{" "}
                    {s.price > 0
                      ? `(+${Number(s.price).toLocaleString()} د.ع)`
                      : ""}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          )}

          <Form.Item
            name="quantity"
            label="الكمية"
            initialValue={1}
            rules={[{ required: true, message: "يرجى إدخال الكمية" }]}
          >
            <InputNumber
              min={1}
              max={999}
              style={{ width: "100%" }}
              size="large"
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, marginTop: 24 }}>
            <Space style={{ width: "100%", justifyContent: "flex-end" }}>
              <Button
                onClick={() => {
                  setAddModalOpen(false);
                  addForm.resetFields();
                }}
              >
                إلغاء
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={addingItem}
                icon={<PlusOutlined />}
              >
                إضافة للطلب
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* ── Print CSS ────────────────────────────────── */}
      <style jsx global>{`
        @media print {
          body,
          html {
            margin: 0 !important;
            padding: 0 !important;
            background: #fff !important;
            font-size: 12px !important;
            color: #000 !important;
            direction: rtl !important;
          }
          @page {
            margin: 1.5cm;
            size: A4 portrait;
          }
          .no-print,
          .ant-layout-sider,
          .ant-layout-header,
          .ant-btn,
          .ant-select,
          .ant-input-number,
          .ant-input,
          .ant-popover,
          .ant-modal-root,
          .ant-breadcrumb,
          header,
          footer,
          aside,
          nav {
            display: none !important;
          }
          .ant-layout {
            background: #fff !important;
            display: block !important;
            box-shadow: none !important;
          }
          .ant-layout-content {
            margin: 0 !important;
            padding: 0 !important;
            display: block !important;
            background: #fff !important;
          }
          .print-only {
            display: block !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          img,
          .dark-invert {
            filter: none !important;
            -webkit-filter: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default OrderDetailsPage;
