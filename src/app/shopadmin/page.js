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
  Tooltip,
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
  ReloadOutlined,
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
import { getDashboardStats } from "./action";
import ShopDashboardLoading from "@/components/loadingpages/shopdashboard";
import { useTheme } from "@/components/ThemeProvider";
import MagicRings from "@/components/homeanmiation";

const CartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
      <path d="M8.441 13.508a.31.31 0 0 0-.39-.16c-.679.07-.409 2.887.25 2.737c.66-.15.39-2.008.14-2.577m6.424 2.378c.12 0 .21-.07.33-.17c.509-.46.479-2.508-.08-2.568a.29.29 0 0 0-.39.15a4.43 4.43 0 0 0-.2 2.248a.34.34 0 0 0 .34.34m-6.214 2.747c.48.512 1.048.932 1.678 1.239a4 4 0 0 0 4.336-1.08c.25-.24.999-.759.999-1.188a.34.34 0 0 0-.34-.34a9.6 9.6 0 0 1-2.907 1.638c-2.577.62-3.716-1.608-3.906-1.658a.32.32 0 0 0-.47.27c-.05.27.47.979.61 1.119" />
      <path d="M21.238 12.4a44 44 0 0 1-.64 5.294a10.8 10.8 0 0 1-.888 2.867a1.4 1.4 0 0 1-.66.74a18.2 18.2 0 0 1-5.394.778a52 52 0 0 1-8.341-.37c-1.3-.17-1.998-1.648-2.398-3.376a29 29 0 0 1-.69-5.934c-.07-.69-.659-.6-.599 0c-.08 2.478.2 4.955.83 7.353c.519 1.578 1.408 2.717 2.707 2.937c2.825.4 5.68.55 8.531.45a18.7 18.7 0 0 0 5.704-.95c.78-.33 1.409-1.568 1.788-3.227c.421-2.164.662-4.359.72-6.563c-.14-.53-.54-.35-.67 0M4.256 6.715q.166-.446.39-.87q.233-.396.519-.758q.29-.358.62-.68a7.2 7.2 0 0 1 1.388-1.049c.05.217.16.414.32.57c.218.218.48.388.769.5c.405.14.83.214 1.258.22l4.206.08q.694.036 1.389 0a2.7 2.7 0 0 0 1.058-.27a1.39 1.39 0 0 0 .85-1v-.08a4.2 4.2 0 0 1 1.698.88q.379.343.68.759q.3.422.509.899q.15.391.25.799c.27 1.119.789.999.898 0c-.026-.39-.1-.776-.22-1.149a4.5 4.5 0 0 0-.569-1.169a4.1 4.1 0 0 0-.929-.939a4.53 4.53 0 0 0-2.417-.739a2.45 2.45 0 0 0-.59-.869a3.65 3.65 0 0 0-1.348-.74a9 9 0 0 0-2.178-.279h-1.538c-.54 0-1 0-1.529.06a.29.29 0 0 0-.27.29a.29.29 0 0 0 .29.27h1.499c.499 0 .999.06 1.498.11A8.3 8.3 0 0 1 14.665 2c.372.125.713.33.999.6a1 1 0 0 1 .35.619c0 .14-.09.24-.28.33a2 2 0 0 1-.68.16q-.649.036-1.298 0l-4.206.119a3.4 3.4 0 0 1-.839-.08a1.4 1.4 0 0 1-.72-.37a.7.7 0 0 1-.1-.749c.1-.32.304-.598.58-.789a.32.32 0 0 0-.31-.55a2.27 2.27 0 0 0-.998 1.38a6.4 6.4 0 0 0-1.998.998a4.3 4.3 0 0 0-.81.79a4.6 4.6 0 0 0-.569.998c-.179.403-.31.826-.39 1.259c-.05 1.019.6.81.86 0m19.719 3.007a2.18 2.18 0 0 0-.999-1.509a19.6 19.6 0 0 0-3.486-.22c-2.807 0-6.523.1-7.852.14c-8.94.31-3.466-.35-11.128.17a.28.28 0 1 0 0 .56h3.316c2.667 0 5.464.13 7.832.13h7.812a21 21 0 0 1 3.117.17q.169.212.26.469q.055.227.08.46q-.451.163-.93.22c-.589.07-1.238.06-1.718.07l-17.572.379a4 4 0 0 1-1.518 0a1 1 0 0 1-.52-.65a.4.4 0 0 1 0-.19v-.499a.31.31 0 0 0-.27-.35a.33.33 0 0 0-.339.29c0 .2-.06.41-.06.61a.9.9 0 0 0 .07.36a1.6 1.6 0 0 0 .85.998c.289.13 20.648.09 21.197 0a4 4 0 0 0 1.329-.35a1.21 1.21 0 0 0 .53-1.258" />
    </g>
  </svg>
);

const ShoppingBagIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M4.827 19.426c-.71-.63-1-.75-2.142.07c-.5.37-1.06.881-1.51 1.231c.5-3.732.65-2.451 1.85-12.74c0-.2.36-1.21.13-1.35c.23-.39-.46-.82-.64-.16s.27-1.001-.87 5.154c-.16 1.19-1.862 8.706-1.622 9.967a.66.66 0 0 0 .32.47c.741.42 1.602-.69 2.622-1.58c.254-.27.552-.493.881-.661a.3.3 0 0 1 .12.06c2.242 1.641 2.552 2.742 3.002 2.792a.35.35 0 0 0 .37-.32c.11-.42-2.16-2.612-2.511-2.933m.951-13.25c.51.09.64-1.73.7-1.891a5.6 5.6 0 0 1 1-1.651c1.742-2.092 3.003-.49 3.183-.61c.28.45 1.281-.11 0-.891A2.85 2.85 0 0 0 8.66.623c-1.802.36-2.632 1.69-3.063 3.362c-.14.68-.49 2.131.18 2.191m16.973.811a.84.84 0 0 0-.48-.55a11.7 11.7 0 0 0-3.773-.45a6.76 6.76 0 0 0-1.14-3.143c-1.592-2.202-4.544-2.002-5.615-.12a10.5 10.5 0 0 0-.86 3.362c-1.001 0-3.313.06-3.533.32s0 2.683 0 3.313c-.08 2.722.68 12.65.68 12.73c.12.62.41.67 1 .73c.862.09 4.715.28 6.076.2c.65 0 1.3-.11 1.951-.18c1-.11 3.002.12 4.523 0c.761-.08 2.172-.38 2.352-1.12c.31-1.021-.49-13.16-1.18-15.092M12.743 3.274a2.11 2.11 0 0 1 2.291-.76c1.432.28 2.332 2.061 2.602 3.502c-1.938.193-3.89.23-5.834.11c.15-.982.454-1.934.9-2.822zM22.86 21.638c-1.09.7-4.583.28-5.874.44a22 22 0 0 1-3.132.25c-4.894-.07-4.844.15-4.924-1c-.75-8.757-.9-10.008-.9-11.589V6.877c1 0 2-.07 2.661 0c-.35 2.071-.36 2.232-.3 2.352a.41.41 0 0 0 .33.26c.44.06.28-.23.78-2.562a39 39 0 0 0 6.186 0c.38 2.182.34 2.402.52 2.532a.32.32 0 0 0 .43 0c.1-.822.086-1.654-.04-2.472c1.055.004 2.105.149 3.122.43c0 .1.13.3.17.49c.57 4.557.894 9.14.971 13.731M6.448 6.276l-2.001.11c-1.171.18-.771.52-.59.561c.86.078 1.727.091 2.591.04c.78-.25.72-.48 0-.71"
      clipRule="evenodd"
    />
  </svg>
);

const ClockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.2em"
    height="1.2em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M10.774 22.098a6.4 6.4 0 0 1 3.085-2.586c.88-.423 1.8-.758 2.746-.999c1.1-.363 2.247-.565 3.405-.599c.44-.07.4-.649-.12-.689a9.9 9.9 0 0 0-3.455.16q-.984.19-1.917.56a10 10 0 0 0-1.797.928a6.63 6.63 0 0 0-2.776 3.105c-.14.52.619.48.829.12"
    />
    <path
      fill="currentColor"
      d="M18.462 14.25a20.6 20.6 0 0 0-6.39-1.438v-.05a46 46 0 0 0 2.366-5.992a6.93 6.93 0 0 0-.06-4.892c-.459-.94-.2-.94-.649-1.349A2.36 2.36 0 0 0 12.022.01a8.5 8.5 0 0 0-2.097.44A18 18 0 0 0 6.19 2.337a25 25 0 0 0-3.335 2.426a.35.35 0 0 0 0 .48a.34.34 0 0 0 .48 0A25 25 0 0 1 6.63 3.076a16.7 16.7 0 0 1 3.574-1.618a7.6 7.6 0 0 1 1.878-.33c.313-.027.626.062.878.25c.06 0 0 .13 0 .2q-.06.191-.17.36a5 5 0 0 1-.519.639a15.3 15.3 0 0 1-3.335 1.917C6.45 5.692 3.594 6.89 3.464 6.92a6 6 0 0 1-.609.1h-.35c-.08 0 0-.23.08-.48a.3.3 0 0 0-.264-.426a.3.3 0 0 0-.285.177a1.79 1.79 0 0 0 0 1.658a7.7 7.7 0 0 0 3.086 3.355a18.9 18.9 0 0 0 5.702 2.277a24.2 24.2 0 0 0-2.487 6.4c-.31 1.548-.17 2.886.51 3.535a2.38 2.38 0 0 0 1.777.46a18.4 18.4 0 0 0 5.612-1.748a23 23 0 0 0 4.992-2.996c.72-.649.999-1.278.93-1.677c-.22-1.218-1.619-2.437-3.696-3.305m-12.92-3.585a7.14 7.14 0 0 1-2.907-2.996q.46.053.919 0a62 62 0 0 0 6.77-2.666A11 11 0 0 0 13.1 3.345c.294-.297.546-.633.75-.998c.364.995.423 2.076.169 3.105a32.7 32.7 0 0 1-2.676 6.85c-.07.16-.13.3-.17.42a18.2 18.2 0 0 1-5.632-2.057m14.738 7.848a25.6 25.6 0 0 1-5.812 3.216a16.2 16.2 0 0 1-3.664 1.088a1.74 1.74 0 0 1-1.189-.11c-.32-.18-.35-.669-.37-1.168a9.2 9.2 0 0 1 .33-2.356a25 25 0 0 1 1.997-5.203l.15-.27c2.165.155 4.29.66 6.291 1.498a5.63 5.63 0 0 1 2.886 2.157c.11.09.19.49-.62 1.148"
    />
  </svg>
);

const LinkIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M20.428 10.271a.45.45 0 0 0-.493-.099a.5.5 0 0 0-.147.1a9 9 0 0 0-.92 1c-.43.52-.82 1.08-1.22 1.59c-.84 1.1-1.68 2.19-2.56 3.26c-.58.71-1.18 1.41-1.8 2.09c-.45.51-1 1.23-1.65 1.86a7 7 0 0 1-1.18 1.05a3.76 3.76 0 0 1-3.05 0a5.8 5.8 0 0 1-2.68-1.81a2.59 2.59 0 0 1-.4-2.31a16 16 0 0 1 1.81-3.63c.26-.46.52-.91.8-1.36s.55-.89.85-1.32l1.44-2c.74-1 1.49-2 2.33-3a12 12 0 0 1 1.8-1.69c.28-.21.56-.45.85-.64a2.2 2.2 0 0 1 .53-.27a3.1 3.1 0 0 1 1.71 0a5.5 5.5 0 0 1 1.65.76a1.55 1.55 0 0 1 .66 1.57a6.35 6.35 0 0 1-1.36 2.88l-.8 1l-1 1.34l-1.35 1.81l-1.65 2.22q-.484.654-1.05 1.24a6.2 6.2 0 0 1-1.24 1a2.1 2.1 0 0 1-1.74.09a1.16 1.16 0 0 1-.89-1.19a3 3 0 0 1 .5-1.27c.42-.69 1-1.35 1.36-1.87s.85-1.23 1.31-1.82q.453-.572 1-1.05a.428.428 0 0 0 .092-.646a.43.43 0 0 0-.652.005q-.586.538-1.07 1.17c-.46.6-.88 1.25-1.31 1.85s-1 1.22-1.39 1.94a3.8 3.8 0 0 0-.61 1.62a1.85 1.85 0 0 0 1 1.8a3 3 0 0 0 2.86.08q.623-.361 1.15-.85q.765-.729 1.4-1.57l1.58-2.2l1.39-1.84l1-1.3l.8-1a7.34 7.34 0 0 0 1.58-3.32a2.42 2.42 0 0 0-1.05-2.44a6.2 6.2 0 0 0-1.94-.89a4 4 0 0 0-2.22 0c-.27.088-.527.216-.76.38c-.3.2-.59.45-.88.67c-.702.54-1.349 1.15-1.93 1.82c-.85 1-1.6 2.06-2.35 3.09l-1.43 2.07c-.3.45-.59.9-.87 1.36s-.53.93-.79 1.4a16.7 16.7 0 0 0-1.86 3.84a3.3 3.3 0 0 0 .56 2.95a6.6 6.6 0 0 0 3 2.06a4.5 4.5 0 0 0 3.7-.08q.541-.371 1-.84c.72-.7 1.45-1.58 2-2.16s1.24-1.39 1.84-2.1c.9-1.07 1.76-2.16 2.62-3.25c.4-.51.8-1.05 1.22-1.57q.4-.494.86-.93a.46.46 0 0 0 .04-.65m-17.99 5.1c0 .19-.91-.19-1.71.23c-1.06.57-.85-.79-.09-.89c1.01-.14 1.89.23 1.8.66m2.87-6.55c.07-.19-.74-.71-1.21-1.49c-.63-1-1.14.26-.53.73c.8.63 1.6 1.17 1.74.76m4.45-5.57c-.2 0-.13-.92-.81-1.53c-.89-.81.46-1.07.82-.39c.47.9.42 1.86-.01 1.92m3.68 17.499c-.17.12.53.77.45 1.67c-.11 1.2 1.06.47.86-.26c-.28-.99-.96-1.65-1.31-1.41m4.9-5.199c.15-.13.94.4 1.84.54c1.19.17.21 1.14-.46.77c-.89-.49-1.72-1.02-1.38-1.31m3.22-6.5c0 .2.9-.22 1.72.18c1.08.53.82-.82.06-.9c-1.02-.1-1.88.3-1.78.72"
    />
  </svg>
);

const MonyIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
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

const StoreShortcutIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.7em"
    height="1.7em"
    viewBox="0 0 24 24"
    style={{ display: "inline-block", verticalAlign: "middle" }}
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
      <path d="M23.948 7.466A10.2 10.2 0 0 0 22.27 2.99a9.7 9.7 0 0 0-1.439-1.359c-.879-.639-14.024-.589-17.21-.09a.34.34 0 0 0 .1.67c.759-.1 1.877-.17 3.166-.21a19.4 19.4 0 0 0-1 4.635l-1.507.35c-1.15.1-2.218-.18-3.407.07c.43-1.5.985-2.96 1.659-4.366a.3.3 0 0 0-.19-.35c-.25-.09-.43.09-.78.91C.855 5.119-.114 6.986.075 8.914c.28 2.917 3.826 3.556 5.574 1.13l.24-.36a2.647 2.647 0 0 0 2.827 2.547a3.89 3.89 0 0 0 3.336-2.168c1.159 2.697 4.775 3.536 5.904 0a3.356 3.356 0 0 0 5.993-2.597m-7.352-5.354c.019 1.531.14 3.06.36 4.575c-.81 0-3.716-.07-4.355-.1a31 31 0 0 0 0-4.605c1.418.01 2.796.07 3.995.13m-8.99-.12h4.355a28 28 0 0 0-.42 4.555c-2.576-.17-3.366-.36-4.524-.13c.17-.899.589-4.425.589-4.425M5.608 8.445c-.62.939-.999 1.768-1.998 2.138a1.998 1.998 0 0 1-2.806-1.75q-.075-.584 0-1.168a.2.2 0 0 0 .08 0c1.068-.19 2.387.19 3.556.12l1.358-.17a1.8 1.8 0 0 1-.15.819zm5.354 1.338c-.849 1.489-2.996 1.928-3.766.7a5.1 5.1 0 0 1-.409-2.997c1.798-.23 2.108.06 4.775.15c.05.849.16.44-.6 2.147m4.615 1.459a2.6 2.6 0 0 1-2.427-1.479c-.23-.41-.32-1.058-.73-1.448c-.09-.05-.09.07 0-.63c1.529 0 2.678 0 4.675-.11c.23 1.2-.409 3.497-1.528 3.667zm7.062-2.258a2.258 2.258 0 0 1-3.506.69a3.2 3.2 0 0 1-1.109-2.148l2.358-.1a.34.34 0 1 0 0-.68h-2.377a25 25 0 0 0-.69-4.554c1 .06 1.768.12 2.328.19c.29 0 .57.22.629.13a5.26 5.26 0 0 1 1.998 2.696c.42 1.23.889 2.558.37 3.776M3.021 14.428a.38.38 0 0 0-.58.27c0 .08-.279 2.757-.239 3.486c0 .42 0 .85.37 1.069c1.678.909 3.696.32 5.354.51c.769.07 1.868.289 2.327-.39c.32-.47.06-1.269.05-1.678c0-1.609.27-4.126-.999-4.276c0 0-2.997.06-3.915-.07c-.73-.01-1.46.051-2.178.18a.31.31 0 0 0-.2.34c.08.65 1.199 0 2.258.25c.27 0 .539.08.809.11c-.07.469-.16 1.268-.18 1.847a16 16 0 0 0-2.927.25v-.32c.08-1.678.11-1.488.05-1.578m6.333 4.345c-.05.14-1.129-.13-1.318-.15h-1.21q.116-.714.14-1.438c2.068-.14 2.058-.06 2.208-.09c-.06.566.001 1.138.18 1.678m-.21-4.345a9 9 0 0 1 .08 1.948a10 10 0 0 0-2.257-.25a16 16 0 0 0-.29-1.848c2.208.15 2.288.33 2.467.15m-3.176 2.787c0 .23.06.47.08.7c.12.759.12.699.1.789a6.76 6.76 0 0 1-3.177-.21v-1.558c.09.04 2.467.26 2.997.28m8.69 1.118c-.869-.41-.999 2.098-.25 2.098a.34.34 0 0 0 .34-.34c.36-1.119-.01-1.718-.09-1.758" />
      <path d="M13.03 20.821c.09-.999.19-2.247.36-3.246a2.547 2.547 0 0 1 2.567-2.188c2.297-.07 2.367 2.507 2.657 4.585c.13 1.049 1.089 1.289.999 0s-.31-2.088-.36-2.277a5.6 5.6 0 0 0-1.298-2.667a3.386 3.386 0 0 0-4.436.12c-1.148.998-1.278 2.167-1.428 3.606c-.08.749.07.819 0 1.388c-.13 1.049.68 1.528.939.68" />
      <path d="M23.538 16.296c-.08-1.828-.37-2.917-.39-4.765a.34.34 0 0 0-.678 0c0 1.878.709 7.202.06 9.29c0 .14-.32.55-.2.66c-.1 0-14.604.28-16.562.29c-.999 0-3.906 0-4.775-.12c-.27-4.436-.31-1.619-.27-10.51a.3.3 0 1 0-.599 0c0 1.859-.28 7.303 0 8.99c0 .38-.06 1.779.22 2.169c.82 1.128 21.736.14 21.886.13c1.119-.1.999-.74 1.189-1.33c.18-.818.25-1.727.12-4.804" />
    </g>
  </svg>
);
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

const { Title, Text } = Typography;

const statusOptions = [
  { value: "PENDING", label: "قيد الانتظار", icon: <TimeIcon /> },
  { value: "ACCEPTED", label: "تم القبول", icon: <AcceptIcon /> },
  { value: "DELIVERED", label: "شركة توصيل", icon: <DeliveryIcon /> },
  { value: "COMPLETED", label: "مكتمل", icon: <DoneIcon /> },
  { value: "CANCELLED", label: "ملغي", icon: <CloseCircleOutlined /> },
];

const getStatusTag = (status) => {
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

export default function DashboardPage() {
  const router = useRouter();
  const { isDarkMode, colorTheme, themes } = useTheme();
  const currentTheme = themes[colorTheme] || themes.indigo;
  const waveColors = currentTheme.waveColors || {
    light: { primary: "#4f46e5", secondary: "#6366f1" },
    dark: { primary: "#5f55fa", secondary: "#818cf8" },
  };
  const accentColor = isDarkMode
    ? waveColors.dark.primary
    : waveColors.light.primary;
  const secondAccentColor = isDarkMode
    ? waveColors.dark.secondary
    : waveColors.light.secondary;
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const getStoreUrl = () => {
    if (typeof window === "undefined" || !stats?.uniquename) return "#";
    const host = window.location.host;
    const protocol = window.location.protocol;
    if (host.includes("localhost")) {
      return `${protocol}//${stats.uniquename}.localhost:3000`;
    }
    const parts = host.split(".");
    if (parts.length > 2) {
      const baseDomain = parts.slice(-2).join(".");
      return `${protocol}//${stats.uniquename}.${baseDomain}`;
    }
    return `${protocol}//${stats.uniquename}.${host}`;
  };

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
      width: 80,
      dataIndex: "id",
      key: "id",
      render: (id, record) => (
        <>
          <Text strong>#{id}</Text>

          {!record.isRead && (
            <span
              style={{
                position: "absolute",
                top: "9px",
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
        </>
      ),
    },
    {
      title: "الزبون",
      dataIndex: "name",
      key: "name",
      render: (name, record) => (
        <Space style={{ position: "relative" }}>
          <Text>{name}</Text>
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
      width: 130,
      render: (_, record) => (
        <div className="flex items-center justify-center">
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

  if (loading || !stats) {
    return <ShopDashboardLoading />;
  }

  return (
    <div
      style={{
        padding: "0 0 32px 0",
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
        <div
          className="relative inline-flex items-center"
          style={{ "--ripple-color": accentColor }}
        >
          {/* Dynamic Theme Primary Accent Border Wave Animation */}
          <span
            className="absolute -inset-[3px] rounded-[16px] pointer-events-none border-[1.5px]"
            style={{
              borderColor: accentColor,
              animation:
                "buttonBorderRipple 3.4s infinite cubic-bezier(0.2, 0.8, 0.2, 1)",
            }}
          />

          <a
            href={getStoreUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2.5 select-none active:scale-[0.96] cursor-pointer overflow-hidden
              h-[42px] px-4 rounded-[14px]
              bg-[var(--bg-card)] border border-[var(--border-color)]
              hover:border-[var(--accent-violet)]
              hover:ring-2 hover:ring-[var(--accent-violet)]/20
              text-[var(--text-primary)] hover:text-[var(--accent-violet-light)]
              transition-all duration-300 no-underline font-bold text-[14px]"
            style={{ textDecoration: "none" }}
          >
            {/* Live pulsing dot — grows + turns green on hover */}
            <span className="relative flex h-2 w-2 flex-shrink-0 transition-all duration-300 group-hover:scale-150">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-violet)] opacity-75 transition-colors duration-300 group-hover:bg-emerald-400"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-violet)] transition-colors duration-300 group-hover:bg-emerald-400"></span>
            </span>

            {/* Text — slides left slightly on hover */}
            <span className="tracking-wide transition-all duration-300 group-hover:-translate-x-0.5">
              معاينة المتجر
            </span>

            {/* LIVE badge — fills solid violet on hover */}
            <span
              className="px-1.5 py-0.5 text-[9px] font-black uppercase rounded-md tracking-widest border
              bg-[var(--accent-violet)]/12 text-[var(--accent-violet-light)] border-[var(--accent-violet)]/20
              transition-all duration-300
              group-hover:bg-[var(--accent-violet)] group-hover:text-[var(--accent-text-solid)] group-hover:border-[var(--accent-violet)] group-hover:scale-110"
            >
              LIVE
            </span>

            {/* Link icon — jumps diagonally up-right + rotates 45deg on hover */}
            <span className="flex items-center transition-all duration-300 group-hover:translate-x-[5px] group-hover:-translate-y-[5px] group-hover:rotate-[-45deg] group-hover:scale-110 group-hover:text-[var(--accent-violet-light)]">
              <LinkIcon />
            </span>
          </a>
        </div>
      </div>

      {/* ── Store Overview Hero Card ── */}
      <div
        className="relative overflow-hidden rounded-3xl p-8 md:p-10 mb-8"
        style={{
          background: "var(--hero-bg)",
          border: "1px solid var(--border-color)",
          // boxShadow: "var(--hero-shadow)",
        }}
      >
        {/* Background Magic Rings Animation - Dynamic Theme */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <MagicRings
            color={accentColor}
            colorTwo={secondAccentColor}
            opacity={isDarkMode ? 0.35 : 0.32}
            speed={0.25}
            ringCount={7}
            attenuation={6.0}
            lineThickness={2.4}
            baseRadius={0.4}
            radiusStep={0.16}
            scaleRate={0.1}
            fadeIn={0.8}
            fadeOut={0.8}
            followMouse={true}
            mouseInfluence={0.06}
            hoverScale={1.06}
            clickBurst={true}
          />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row items-stretch justify-between gap-8">
          {/* Right Side: Welcome info & Order states badges */}
          <div className="flex-1 flex flex-col justify-between py-2 text-right">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="pulse-dot w-2.5 h-2.5 rounded-full inline-block bg-[var(--accent-violet)]"
                  style={{
                    boxShadow: "0 0 10px var(--accent-violet-light)",
                  }}
                />
                <span
                  style={{ color: "var(--accent-violet-light)" }}
                  className="text-xs font-black uppercase tracking-widest"
                >
                  متجر المكملات الغذائية
                </span>
              </div>
              <h1
                className="text-3xl md:text-5xl font-black leading-tight mb-4"
                style={{ color: "var(--text-primary)" }}
              >
                لوحة تحكم المتجر
              </h1>
              <p
                style={{ color: "var(--text-secondary)" }}
                className="text-base md:text-lg font-medium max-w-xl leading-relaxed"
              >
                مرحباً بك مجدداً. مبيعات هذا الشهر بلغت{" "}
                <span className="font-bold text-[var(--accent-violet-light)]">
                  {(
                    stats.revenueThisMonth ?? stats.totalRevenue
                  ).toLocaleString()}{" "}
                  د.ع
                </span>{" "}
                <br />
                مع وجود{" "}
                <span className="font-bold text-amber-500">
                  {stats.pendingOrders}
                </span>{" "}
                طلب قيد الانتظار يحتاج مراجعة.
              </p>
            </div>

            {/* Order status badges - Clean and organized */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-sm select-none"
                style={{
                  background: "#ffcc00",
                  color: "#070900",
                }}
              >
                <span className="flex items-center text-sm">
                  <TimeIcon />
                </span>
                <span>قيد الانتظار: {stats.pendingOrders}</span>
              </span>

              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-sm select-none"
                style={{
                  background: "#00e676",
                  color: "#070900",
                }}
              >
                <span className="flex items-center text-sm">
                  <DoneIcon />
                </span>
                <span>مكتملة: {stats.completedOrders}</span>
              </span>

              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-sm select-none"
                style={{
                  background: "#ff0055",
                  color: "#ffffff",
                }}
              >
                <span className="flex items-center text-sm">
                  <CloseCircleOutlined />
                </span>
                <span>ملغية: {stats.cancelledOrders}</span>
              </span>
            </div>
          </div>

          {/* Left Side: Modern glass unified stats card with solid vibrant badge tags */}
          <div className="flex items-center lg:w-[400px] w-full flex-shrink-0 text-right">
            <div
              className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-4 p-5 rounded-2xl border backdrop-blur-[3px] relative overflow-hidden group"
              style={{
                background: isDarkMode
                  ? "rgba(17, 24, 39, 0.1)"
                  : "rgba(255, 255, 255, 0.2)",
                borderColor: isDarkMode
                  ? "rgba(255, 255, 255, 0.06)"
                  : "rgba(99, 102, 241, 0.12)",
              }}
            >
              {/* Stat 1: Total Revenue */}
              <div className="flex items-center justify-between gap-3 p-3 rounded-xl transition-colors duration-200">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl font-bold shadow-sm"
                    style={{
                      background: isDarkMode
                        ? "rgba(168, 85, 247, 0.15)"
                        : "#a855f7",
                      color: isDarkMode ? "#c084fc" : "#ffffff",
                    }}
                  >
                    <MonyIcon />
                  </div>
                  <span className="text-xs font-extrabold text-[var(--text-primary)] truncate">
                    إجمالي المبيعات
                  </span>
                </div>

                {/* Solid Badge Tag for Revenue */}
                <span
                  style={{
                    backgroundColor: "#a855f7",
                    color: "#ffffff",
                    padding: "5px 12px",
                    borderRadius: "10px",
                    fontSize: "13px",
                    fontWeight: "800",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                    whiteSpace: "nowrap",
                  }}
                  className="inline-flex items-center gap-1.5 shrink-0"
                >
                  <span className="flex items-center text-sm font-bold">
                    <MonyIcon />
                  </span>
                  <span className="font-black text-[15px] tracking-tight">
                    {stats.totalRevenue.toLocaleString()}
                  </span>
                  <span className="text-[10px] font-extrabold opacity-90">
                    د.ع
                  </span>
                </span>
              </div>

              {/* Divider */}
              <div
                className="hidden lg:block h-[1px]"
                style={{
                  background: isDarkMode
                    ? "rgba(255, 255, 255, 0.06)"
                    : "rgba(0, 0, 0, 0.05)",
                }}
              />

              {/* Stat 2: Pending Orders */}
              <div className="flex items-center justify-between gap-3 p-3 rounded-xl transition-colors duration-200">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl font-bold shadow-sm"
                    style={{
                      background: isDarkMode
                        ? "rgba(255, 204, 0, 0.15)"
                        : "#ffcc00",
                      color: isDarkMode ? "#ffcc00" : "#070900",
                    }}
                  >
                    <CartIcon />
                  </div>
                  <span className="text-xs font-extrabold text-[var(--text-primary)] truncate">
                    الطلبات المعلقة
                  </span>
                </div>

                {/* Solid Badge Tag for Pending Orders */}
                <span
                  style={{
                    backgroundColor: "#ffcc00",
                    color: "#070900",
                    padding: "5px 12px",
                    borderRadius: "10px",
                    fontSize: "13px",
                    fontWeight: "800",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                    whiteSpace: "nowrap",
                  }}
                  className="inline-flex items-center gap-1.5 shrink-0"
                >
                  <span className="flex items-center text-sm font-bold">
                    <TimeIcon />
                  </span>
                  <span className="font-black text-[15px] tracking-tight">
                    {stats.pendingOrders}
                  </span>
                  <span className="text-[11px] font-extrabold">طلب</span>
                </span>
              </div>

              {/* Divider */}
              <div
                className="hidden lg:block h-[1px]"
                style={{
                  background: isDarkMode
                    ? "rgba(255, 255, 255, 0.06)"
                    : "rgba(0, 0, 0, 0.05)",
                }}
              />

              {/* Stat 3: Active Products */}
              <div className="flex items-center justify-between gap-3 p-3 rounded-xl transition-colors duration-200">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl font-bold shadow-sm"
                    style={{
                      background: isDarkMode
                        ? "rgba(0, 230, 118, 0.15)"
                        : "#00e676",
                      color: isDarkMode ? "#00e676" : "#070900",
                    }}
                  >
                    <ShoppingBagIcon />
                  </div>
                  <span className="text-xs font-extrabold text-[var(--text-primary)] truncate">
                    المنتجات النشطة
                  </span>
                </div>

                {/* Solid Badge Tag for Active Products */}
                <span
                  style={{
                    backgroundColor: "#00e676",
                    color: "#070900",
                    padding: "5px 12px",
                    borderRadius: "10px",
                    fontSize: "13px",
                    fontWeight: "800",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                    whiteSpace: "nowrap",
                  }}
                  className="inline-flex items-center gap-1.5 shrink-0"
                >
                  <span className="flex items-center text-sm font-bold">
                    <ShoppingBagIcon />
                  </span>
                  <span className="font-black text-[15px] tracking-tight">
                    {stats.totalProducts}
                  </span>
                  <span className="text-[11px] font-extrabold">منتج</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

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
                style={{
                  color: "var(--accent-violet)",
                  fontWeight: "bold",
                }}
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
                      position: "relative",
                    }}
                  >
                    {!order.isRead && (
                      <span
                        style={{
                          position: "absolute",
                          top: "12px",
                          left: "12px",
                          background:
                            "linear-gradient(135deg, #ff1a1a, #ff5e3a)",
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
                        icon={<EyeIcon />}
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
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes buttonBorderRipple {
          0% {
            transform: scale(0.98);
            opacity: 0.9;
            box-shadow: 0 0 0 0 var(--ripple-color, var(--accent-violet-light)), 0 0 8px var(--ripple-color, var(--accent-violet-light));
          }
          50% {
            transform: scale(1.06);
            opacity: 0.45;
            box-shadow: 0 0 0 5px transparent, 0 0 12px var(--ripple-color, var(--accent-violet-light));
          }
          100% {
            transform: scale(1.12);
            opacity: 0;
            box-shadow: 0 0 0 9px transparent, 0 0 0 transparent;
          }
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
}
