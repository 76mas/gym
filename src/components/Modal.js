"use client";

import React from "react";
import { Modal as AntdModal } from "antd";

export default function Modal({
  className = "",
  closable = false,
  ...props
}) {
  return (
    <AntdModal
      className={`gym-modal ${className}`}
      centered
      closable={closable}
      {...props}
    />
  );
}
