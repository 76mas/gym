"use client";

import React, { useState, useEffect, useRef } from "react";
import { message } from "antd";
import { getAnalysisData } from "./action";
import { useTheme } from "@/components/ThemeProvider";
import AnalysisLoading from "@/components/loadingpages/analysis";
import BorderGlow from "@/components/BorderGlow";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";

// تسجيل مكونات Chart.js المطلوبة
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const First = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 128 128"
  >
    <path d="M0 0h128v128H0z" fill="none" />
    <path
      fill="#176CC7"
      d="M69.09 4.24c-1.08.96-9.48 17.63-9.48 17.63l-6.25 25.21l24.32-2.23S97.91 7.23 98.32 6.36c.73-1.58 1.12-2.23-1.67-2.23c-2.79-.01-26.55-.79-27.56.11"
    />
    <path
      fill="#FCC417"
      d="M81.68 43.29c-1.21-.65-36.85-1.21-37.69 0c-.76 1.1-.65 6.13-.28 6.78s12.35 6.22 12.35 6.22l-.01 2.03s.66 1.59 7.34 1.59s7.37-1.35 7.37-1.35l.06-2.05s10.49-5.24 11.04-5.7c.56-.47 1.03-6.87-.18-7.52M70.7 51.62s-.03-1.4-.72-1.75s-11.8-.29-12.74-.24s-.94 1.73-.94 1.73l-7.6-3.7v-.74l28.3.2l.05.84z"
    />
    <path
      fill="#FDFFFF"
      d="M59.26 51.17c-.94 0-1.48.98-1.48 2.67c0 1.58.54 2.91 1.73 2.81c.98-.08 1.32-1.58 1.23-2.91c-.09-1.58-.29-2.57-1.48-2.57"
    />
    <path
      fill="#FCC417"
      d="M28.98 90.72c0 23.96 21.66 34.63 36.06 34.12c15.88-.57 34.9-12.95 33.75-35.81C97.7 67.37 79.48 57.1 63.7 57.21c-18.34.13-34.72 12.58-34.72 33.51"
    />
    <path
      fill="#FA912C"
      d="M64.53 120.67c-.25 0-.51 0-.76-.01c-7.5-.25-14.91-3.41-20.33-8.66c-5.8-5.62-8.98-13.22-8.94-21.39c.09-19.95 17.53-29.2 29.36-29.2h.1c16.03.07 29.19 12.53 29.56 29.42c.16 7.52-2.92 15.41-8.96 21.35c-5.64 5.53-13.12 8.49-20.03 8.49m-.69-55.94c-10.61 0-26.3 8.68-26.34 25.88c-.03 12.86 9.93 26.08 26.52 26.64c6.32.2 12.83-2.22 18.09-7.39c5.46-5.37 8.53-12.29 8.42-18.99c-.24-14.53-12.12-26.09-26.54-26.15c-.04 0-.12.01-.15.01"
    />
    <path
      fill="#FEFFFA"
      d="M57.82 60.61c-.69-.95-8.51-.77-15.9 6.45c-7.13 6.97-7.9 13.54-6.53 13.92c1.55.43 3.44-6.53 9.97-12.38c6-5.36 13.84-6.1 12.46-7.99m30.25 25.87c-2.41.34.09 7.56-5.5 15.64c-4.85 7.01-10.35 9.55-9.71 11.09c.86 2.06 9.67-3.07 13.75-11.43c3.7-7.57 3.26-15.56 1.46-15.3"
    />
    <path
      fill="#FA912C"
      d="M55.85 77.02c-.52.77-.05 7.52.26 7.82c.6.6 5.16-1.55 5.16-1.55l-.17 18.05s-3.35-.04-3.7.09c-.69.26-.6 7.22-.09 7.56s14.18.52 14.7-.17s.39-6.78.15-7.06c-.43-.52-3.7-.31-3.7-.31s.28-26.58.19-27.43s-1.03-1.38-2.15-1.12s-10.32 3.62-10.65 4.12"
    />
    <path
      fill="#2E9DF4"
      d="M25.51 3.72c-.63.58 23.46 43.48 23.46 43.48s4.04.52 13.06.6s13.49-.52 13.49-.52S56.79 4.15 55.67 3.72c-.55-.22-7.97-.3-15.22-.38c-7.26-.09-14.34-.18-14.94.38"
    />
  </svg>
);

const Scound = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 128 128"
  >
    <path d="M0 0h128v128H0z" fill="none" />
    <path
      fill="#176CC7"
      d="M69.09 4.24c-1.08.96-9.48 17.63-9.48 17.63l-6.25 25.21l24.32-2.23S97.91 7.23 98.32 6.36c.73-1.58 1.12-2.23-1.67-2.23c-2.79-.01-26.55-.79-27.56.11"
    />
    <path
      fill="#CECDD2"
      d="M81.68 43.29c-1.21-.65-36.85-1.21-37.69 0c-.76 1.1-.33 6.87-.04 7.56c.52 1.2 12.03 6.43 12.03 6.43l-.22 2.38s.94.24 7.63.24s8.01-.34 8.01-.34l.02-2.15s10.36-5.04 10.88-5.74c.44-.58.59-7.73-.62-8.38m-10.61 9.12s.33-1.47-.36-1.81c-.69-.35-12.53-.19-13.47-.14s-.94 1.73-.94 1.73l-7.6-4.53v-.74l28.3.2l.05.84z"
    />
    <path
      fill="#FDFFFF"
      d="M59.26 51.17c-.94 0-1.48.98-1.48 2.67c0 1.58.54 2.91 1.73 2.81c.98-.08 1.32-1.58 1.23-2.91c-.09-1.58-.29-2.57-1.48-2.57"
    />
    <path
      fill="#CECDD2"
      d="M28.97 91.89c0 23.96 22.05 34.13 36.46 33.7c16.79-.5 34.51-13.24 33.36-36.1C97.7 67.83 79.33 58.2 63.55 58.31c-18.34.14-34.58 12.65-34.58 33.58"
    />
    <path
      fill="#9B9B9D"
      d="M64.53 121.13c-.25 0-.51 0-.76-.01c-7.5-.25-14.91-3.41-20.33-8.66c-5.8-5.62-8.98-13.22-8.94-21.39c.09-19.95 17.53-29.2 29.36-29.2h.1c16.03.07 29.19 12.53 29.56 29.42c.16 7.52-2.92 15.41-8.96 21.35c-5.64 5.53-13.12 8.49-20.03 8.49m-.69-55.94c-10.61 0-26.3 8.68-26.34 25.88c-.03 12.86 9.93 26.08 26.52 26.64c6.32.2 12.83-2.22 18.09-7.39c5.46-5.37 8.53-12.29 8.42-18.99c-.26-14.53-12.14-26.09-26.56-26.16c-.02 0-.1.02-.13.02"
    />
    <path
      fill="#FEFFFA"
      d="M58.09 61.47c-.69-.95-7.76-.68-15.37 5.87c-7.56 6.51-8.69 13.71-7.33 14.09c1.55.43 3.44-6.53 9.97-12.38c6-5.35 14.1-5.69 12.73-7.58m29.79 26.25c-2.41.34.09 7.56-5.5 15.64c-4.85 7.01-10.35 9.55-9.71 11.09c.86 2.06 9.67-3.07 13.75-11.43c3.69-7.56 3.25-15.55 1.46-15.3"
    />
    <path
      fill="#2E9DF4"
      d="M25.51 3.72c-.63.58 23.46 43.48 23.46 43.48s4.04.52 13.06.6s13.49-.52 13.49-.52S56.79 4.15 55.67 3.72c-.55-.22-7.97-.3-15.22-.38c-7.26-.09-14.34-.18-14.94.38"
    />
    <path
      fill="#9B9B9D"
      d="M56.85 86.35c1.04.01 1.97-1.4 2.83-2.26c1.83-1.84 3.75-3.3 5.94-1.32C71 87.66 60.2 92.62 56.1 99.4c-3.06 5.06-3.68 8.95-2.83 9.99s21.54.99 21.82.47s.57-7.45.09-7.78s-10.65-.14-10.65-.14s.85-1.98 4.34-5c3.83-3.31 6.9-7.86 6.08-13.24c-1.7-11.12-12.9-11.53-17.75-7.66c-4.73 3.77-3.71 10.27-.35 10.31"
    />
  </svg>
);

const Therd = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 128 128"
  >
    <path d="M0 0h128v128H0z" fill="none" />
    <path
      fill="#176CC7"
      d="M69.09 4.24c-1.08.96-9.48 17.63-9.48 17.63l-6.25 25.21l24.32-2.23S97.91 7.23 98.32 6.36c.73-1.58 1.12-2.23-1.67-2.23c-2.79-.01-26.55-.79-27.56.11"
    />
    <path
      fill="#F79429"
      d="M81.68 43.29c-1.21-.65-36.85-1.21-37.69 0c-.76 1.1-.33 6.87-.04 7.56c.52 1.2 12.03 6.43 12.03 6.43l-.22 2.38s.94.24 7.63.24s8.01-.34 8.01-.34l.02-2.15s10.36-5.04 10.88-5.74c.44-.58.59-7.73-.62-8.38m-10.61 9.12s.33-1.47-.36-1.81c-.69-.35-12.53-.19-13.47-.14s-.94 1.73-.94 1.73l-7.46-3.84l-.14-1.43l28.3.2l-.1 1.35z"
    />
    <path
      fill="#FDFFFF"
      d="M59.26 51.89c-.94 0-1.48.98-1.48 2.67c0 1.58.54 2.91 1.73 2.81c.98-.08 1.32-1.58 1.23-2.91c-.09-1.59-.29-2.57-1.48-2.57"
    />
    <path
      fill="#F79429"
      d="M29.31 92.09c0 23.96 21.71 33.93 36.12 33.5c16.79-.5 34.85-13.24 33.36-36.1c-1.4-21.45-19.46-31.29-35.24-31.18c-18.34.14-34.24 12.85-34.24 33.78"
    />
    <path
      fill="#D25116"
      d="M64.67 121.97c-.25 0-.51 0-.76-.01c-7.5-.25-14.91-3.41-20.33-8.66c-5.8-5.62-8.98-13.22-8.94-21.39c.09-19.95 17.53-29.2 29.36-29.2h.1c16.03.07 29.19 12.53 29.56 29.42c.16 7.52-2.24 15-8.28 20.94c-5.64 5.52-13.8 8.9-20.71 8.9m-.69-55.94c-10.61 0-26.3 8.68-26.34 25.88c-.03 12.86 9.93 26.08 26.52 26.64c6.32.2 13.45-2.14 18.7-7.3c5.46-5.37 7.91-12.37 7.8-19.07c-.24-14.53-12.12-26.09-26.54-26.15c-.03-.02-.11 0-.14 0"
    />
    <path
      fill="#FEFFFA"
      d="M58.09 61.47c-.69-.95-7.76-.68-15.37 5.87c-7.56 6.51-8.69 13.71-7.33 14.09c1.55.43 3.44-6.53 9.97-12.38c6-5.35 14.1-5.69 12.73-7.58m30.39 26.17c-2.41.34.09 7.56-5.5 15.64c-4.85 7.01-10.35 9.55-9.71 11.09c.86 2.06 9.67-3.07 13.75-11.43c3.69-7.57 3.25-15.56 1.46-15.3"
    />
    <path
      fill="#2E9DF4"
      d="M25.51 3.72c-.63.58 23.46 43.48 23.46 43.48s4.04.52 13.06.6s13.49-.52 13.49-.52S56.79 4.15 55.67 3.72c-.55-.22-7.97-.3-15.22-.38c-7.26-.09-14.34-.18-14.94.38"
    />
    <path
      fill="#D25116"
      d="M74.95 83.71c-1.16-10.05-12.86-10.89-17.71-7.03c-4.72 3.76-4.27 9-.96 9.61c2.61.48 3.29-1.59 4.05-2.54c1.72-2.13 4.46-2.33 6.25-.62c2.03 1.95.78 6.61-2.27 6.8c-2.27.14-3.42.02-3.71.41c-.41.55-.35 4.88.07 5.36c.48.55 2.4.21 4.05.27c2.27.09 4.68 3.45 3.09 5.97c-1.65 2.61-6.04 1.44-7.62-.14c-2.09-2.09-4.18-.89-4.88-.07c-1.1 1.3-2.27 4.26 1.79 7.14c4.05 2.88 16.34 3.43 18.82-5.49c2.16-7.79-2.88-10.99-2.88-10.99s2.57-2.95 1.91-8.68"
    />
  </svg>
);

// ─── أرقام التنسيق المالي العربي ──────────────────────────────────────────────
const formatCurrency = (val) => {
  return typeof val === "number"
    ? val
        .toLocaleString("en-US", {
          style: "currency",
          currency: "IQD",
          maximumFractionDigits: 0,
        })
        .replace("IQD", "د.ع")
    : "0 د.ع";
};

// ─── مكونات الأيقونات المميزة ────────────────────────────────────────────────
const CurrencyIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
      <path d="M19.773 8.259c.998-1.947 2.856-5.652.689-5.941a33 33 0 0 0-5.222-.36q.072-.446.07-.898C15.25-.238 13.493.02 12.983.02a4.9 4.9 0 0 0-1.487.16C8.13.91 8.36.75 7.272 1.02a10.2 10.2 0 0 0-2.566.998a1.19 1.19 0 0 0-.45 1.198c0 .24.74 3.485.89 4.064c.259 1.058.369 1.228.908 3.415c.07.29.08.799.51.839a.3.3 0 0 0 .329-.27c0-.33-.51-1.588-1.119-5.681c1.219.29 3.505-1.987 3.216-3.814c2.995-.57 2.765-.85 3.993-.89c.39 0 1.348-.219 1.588.1c.1.13 0 .83.05 1c-.52 0-3.235.159-3.595.548a3.47 3.47 0 0 0-.499 1.887c-.06.46-.639 5.422-.559 5.861a.32.32 0 0 0 .38.31c.16 0 .848-4.573.858-4.653a2.49 2.49 0 0 0 2.247-.49a3.07 3.07 0 0 0 1.318-2.356h2.476a2.686 2.686 0 0 0 2.486 3.325c-.2.5-.42.999-.649 1.508l-.3.829c-.13.4.49.729.66.34c.05-.14-.04.09.329-.83M5.675 4.904c-.1-.7-.29-1.628-.29-1.648c-.09-.719.15-.44.819-.719A10.3 10.3 0 0 1 8.2 1.938c-.14.78-1.748 2.846-2.526 2.966m7.209-.44c-1.258.999-.999.7-1.558.78q.123-.93.35-1.838c.09 0 .998-.19 2.386-.28c-.16.56-.879 1.089-1.178 1.338m5.9.37c-.998-.999-.828-1.588-.848-1.678c.809 0 1.617.11 2.406.19c.42 0-.17 1.887-.31 2.297a2.55 2.55 0 0 1-1.247-.81" />
      <path d="M22.509 14.799c-.26-1.129-.949-1.997-2.107-1.868c-.14-.24.42-2.396-1.258-3.145a2.1 2.1 0 0 0-.67-.2c-.48-.07-.97.03-1.387.28c-.53.25-2.766.919-2.766.939c-.469.12-4.992.928-6.26.998c-1.458.05-3.874-.15-2.936-1.288a.31.31 0 0 0 0-.42c-.389-.329-.858.54-.828 1.06c.07 1.287 2.506 1.657 3.794 1.707c4.194.15 9.326-2.077 9.565-2.557c1.498.25 1.827 1.418 2.067 2.996c-.53.749-1.138.37-2.806.729c-1.248.27-1.997.878-1.927 2.156a2.37 2.37 0 0 0 1.488 2.147q.441.143.899.22a5.4 5.4 0 0 0 2.526-.05c-.1 2.775-.41 2.766-1.997 3.305c-2.566.838-10.744 1.727-12.98.34c-1.378-.76-1.598-2.158-1.927-3.585a26.8 26.8 0 0 1-.76-5.691c-.049-3.066.16-3.096 1.998-4.424a.34.34 0 0 0-.39-.549C1.85 9.287 1.491 9.507 1.431 12.891a27 27 0 0 0 .57 5.891c.369 1.788.618 3.325 2.236 4.334c3.185 1.997 14.438.25 15.766-1.668a6 6 0 0 0 .509-3.145a3.055 3.055 0 0 0 1.997-3.505m-4.903 2.665a2.65 2.65 0 0 1-1.108-.359c-.53-.43-.729-1.508-.14-1.887c1.398-.889 3.215-.14 3.994-1.618c.09 0 1.158-.31 1.408 1.348c.26 2.047-2.197 2.976-4.154 2.516" />
      <path d="M15.849 9.207a2.8 2.8 0 0 1 1.128-.2c.09.51.999.31.929-.09c-.09-.718-.52-.918-1.258-.998a2.13 2.13 0 0 0-1.907.869c-.197.342-.29.734-.27 1.128c-.09.39.809.3.819-.06c.19-.45.29-.53.559-.649" />
    </g>
  </svg>
);

const ClockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
      <path d="M18.756 7.534a8 8 0 0 0-1.088-.789q.23-.137.429-.319a4 4 0 0 0 .3-.439s.319-.499.329-.529l.13.09c.309.2.628.36.917.579a.342.342 0 1 0 .49-.48a8 8 0 0 0-.73-.937a3 3 0 0 0-.787-.609a4.8 4.8 0 0 0-1.128-.409a.3.3 0 0 0-.41.13a.32.32 0 0 0 .13.409c.22.17.45.459.779.768h.07q-.24.099-.45.25a2.7 2.7 0 0 0-.438.309q-.175.2-.31.429l-.16.3a12 12 0 0 0-3.212-.999c.12 0 .1-.349.12-.429a2 2 0 0 0 .07-.359a2 2 0 0 0 0-.539a8 8 0 0 0-.25-.997c.399 0 .808 0 1.257-.07c.352-.02.694-.122.998-.3a1 1 0 0 0 .38-.997a1.26 1.26 0 0 0-.53-.889A4 4 0 0 0 13.996.23A22 22 0 0 0 11.322 0a8.3 8.3 0 0 0-1.866.21a9 9 0 0 0-.898.21q-.238.068-.45.199a1.68 1.68 0 0 0-.797 1.746a1.1 1.1 0 0 0 1.137.808l1.806-.18v.08l-.12.4c0 .11-.06.209-.07.319q-.03.254 0 .509q.045.294.16.568v.16q-.611.027-1.217.12a7.5 7.5 0 0 0-2.764.998l-.09-.17a4 4 0 0 0-.29-.4a3.4 3.4 0 0 0-.438-.298l-.21-.1l.08-.06c.36-.33.648-.709.998-1.118a.3.3 0 0 0-.143-.536a.3.3 0 0 0-.226.057c-.44.22-.829.38-1.198.599a4 4 0 0 0-.469.34q-.225.192-.429.408q-.449.526-.808 1.118a.35.35 0 0 0 0 .489a.36.36 0 0 0 .489 0c.369-.31.728-.529 1.048-.768c-.06.08.17.319.19.349q.125.22.278.419q.192.17.41.31a8.54 8.54 0 0 0-2.744 4.19a11.07 11.07 0 0 0 .868 8.561a9.25 9.25 0 0 0 5.987 4.092c2.375.604 4.878.468 7.174-.39a.34.34 0 0 0 .2-.439a.35.35 0 0 0-.45-.19a10.4 10.4 0 0 1-3.741.62q.075-.292.12-.59q.014-.165 0-.329q.021-.165 0-.329a5 5 0 0 0-.3-.778a.32.32 0 0 0-.33-.27a.3.3 0 0 0-.269.33c-.07.309-.16.509-.2.758q-.015.165 0 .33c0 .1 0 .209.05.329q.067.263.16.518a12.3 12.3 0 0 1-2.185-.369a10.1 10.1 0 0 1-3.223-1.467c.17-.12.34-.23.49-.349q.23-.187.418-.419a4 4 0 0 0 .48-.998a.29.29 0 0 0-.06-.419a.3.3 0 0 0-.42.05c-.24.18-.489.29-.728.47a2 2 0 0 0-.32.258a4 4 0 0 0-.239.3c-.11.18-.21.37-.32.569a6.5 6.5 0 0 1-1.446-1.787a10 10 0 0 1-1.118-4.18c.21.05.41.1.609.13q.3.036.599 0q.516-.086.997-.29a.29.29 0 0 0 .27-.32a.3.3 0 0 0-.32-.279c-.299-.06-.548-.17-.848-.23a2 2 0 0 0-.369 0a2.4 2.4 0 0 0-.379 0q-.309.05-.609.14a10.2 10.2 0 0 1 .48-2.754a8.2 8.2 0 0 1 1.406-2.544c.19.24.31.479.5.718q.113.146.259.26q.14.13.309.22q.392.242.818.418a.34.34 0 0 0 .48-.06a.35.35 0 0 0-.07-.478c-.21-.26-.35-.5-.54-.709a2.4 2.4 0 0 0-.429-.409a4.4 4.4 0 0 0-.997-.449a6.36 6.36 0 0 1 3.771-1.896a12.7 12.7 0 0 1 2.515-.15a1 1 0 0 0 0 .13a2 2 0 0 0 0 .37q-.015.189 0 .379c0 .279.14.558.23.878a.35.35 0 0 0 .369.319a.35.35 0 0 0 .319-.37c0-.318.14-.588.17-.867q.043-.295 0-.589a1 1 0 0 0 0-.18a10.35 10.35 0 0 1 4.869 1.737l-.16.1q-.15.112-.28.249a2.4 2.4 0 0 0-.229.3q-.243.39-.439.807a.341.341 0 0 0 .53.43c.259-.2.508-.33.728-.52q.228-.163.419-.369q.11-.158.2-.329a8.2 8.2 0 0 1 2.514 5.708c-.27-.06-.51-.16-.789-.21a2 2 0 0 0-.369 0a1.6 1.6 0 0 0-.379 0q-.456.075-.898.21a.35.35 0 0 0-.33.359a.35.35 0 0 0 .36.33c.33.05.599.149.878.179q.3.036.599 0c.32-.043.632-.13.928-.26q.015.916-.07 1.826a7.1 7.1 0 0 1-.928 2.904q-.24.384-.519.738a.26.26 0 0 0-.1-.11c-.21-.259-.349-.498-.539-.708a2.4 2.4 0 0 0-.429-.409a4 4 0 0 0-.997-.449a.31.31 0 0 0-.43.06a.32.32 0 0 0 .07.43c.19.238.31.478.5.707q.11.154.259.27q.143.125.309.22q.394.24.818.418l.1.05a7.6 7.6 0 0 1-1.167.998a.303.303 0 0 0 .329.51a7.5 7.5 0 0 0 2.345-2.336a8 8 0 0 0 1.117-3.123c.619-4.65-.758-7.613-2.893-9.43M8.179 2.056a.76.76 0 0 1 .429-.55a1 1 0 0 1 .339-.109c.25 0 .499-.07.748-.11a8 8 0 0 1 1.627-.14q1.282.03 2.554.2q.508.025.998.16c.18.06.38.12.41.31c.03.189 0 .089-.09.109q-.215.07-.44.1c-.628.09-1.187.15-1.736.2c-1.996.169-3.612.129-4.49.129c-.26-.02-.36-.15-.35-.3m2.853 2.993l.06-.21c0-.14.07-.249.1-.389q.015-.13 0-.26a5 5 0 0 0-.08-.678c0-.538 0-.538 1.637-.499a6 6 0 0 0-.1.829a3 3 0 0 0 0 .519c0 .17.09.319.12.478c.03.16 0 .19.06.32a15 15 0 0 0-1.827-.11z" />
      <path d="M10.573 15.017a1.6 1.6 0 0 0 .819 1.597a1.79 1.79 0 0 0 1.816-.36c1.347-1.177 0-2.284-.36-2.504a1.5 1.5 0 0 0-1.147-.13c-.19-.419-.36-.828-.559-1.217c-.11-.21-.23-.4-.349-.589c-.12-.19-.27-.379-.41-.548a14 14 0 0 0-1.097-1.218a.34.34 0 0 0-.604.155a.34.34 0 0 0 .065.254c.23.4.45.878.739 1.397q.15.306.34.589q.18.292.398.559c.26.329.559.638.868.998a1.65 1.65 0 0 0-.519 1.017m1.946-.558c.34.11.998.558.15 1.077a.73.73 0 0 1-.759.08c-.18-.09-.209-.32-.199-.519c.01-.2 0-.459.26-.539a.62.62 0 0 1 .548-.1" />
    </g>
  </svg>
);

const TrendIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-6 h-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941"
    />
  </svg>
);

const UsersIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 32 32"
  >
    <path d="M0 0h32v32H0z" fill="none" />
    <path
      fill="currentColor"
      d="M21.066 20.667c1.227-.682 1.068-3.31-.354-5.874c-.61-1.104-1.36-1.998-2.11-2.623a5.23 5.23 0 0 1-3.1 1.03a5.23 5.23 0 0 1-3.105-1.03c-.75.625-1.498 1.52-2.11 2.623c-1.423 2.563-1.58 5.192-.35 5.874c.548.312 1.126.078 1.722-.496a10.5 10.5 0 0 0-.167 1.874c0 2.938 1.14 5.312 2.543 5.312c.846 0 1.265-.865 1.466-2.188c.2 1.314.62 2.188 1.46 2.188c1.397 0 2.546-2.375 2.546-5.312c0-.66-.062-1.29-.168-1.873c.6.575 1.176.813 1.726.497zM15.5 12.2a4.279 4.279 0 1 0-.003-8.557A4.279 4.279 0 0 0 15.5 12.2m8.594 2.714a3.514 3.514 0 0 0 0-7.025a3.513 3.513 0 1 0 .001 7.027zm4.28 2.13c-.502-.908-1.116-1.642-1.732-2.155a4.3 4.3 0 0 1-2.546.845c-.756 0-1.46-.207-2.076-.55c.496 1.093.803 2.2.86 3.19c.094 1.516-.38 2.64-1.328 3.165a2 2 0 0 1-.653.224c-.057.392-.096.8-.096 1.23c0 2.413.935 4.362 2.088 4.362c.694 0 1.04-.71 1.204-1.796c.163 1.08.508 1.796 1.2 1.796c1.145 0 2.09-1.95 2.09-4.36c0-.543-.053-1.06-.14-1.54c.492.473.966.668 1.418.408c1.007-.56.877-2.718-.29-4.82zm-21.468-2.13a3.512 3.512 0 1 0-3.514-3.512a3.515 3.515 0 0 0 3.514 3.514zm2.535 6.622c-1.592-.885-1.738-3.524-.456-6.354a4.24 4.24 0 0 1-2.078.553c-.956 0-1.832-.32-2.55-.846c-.615.512-1.228 1.246-1.732 2.153c-1.167 2.104-1.295 4.262-.287 4.82c.45.258.925.065 1.414-.406a9 9 0 0 0-.135 1.538c0 2.412.935 4.36 2.088 4.36c.694 0 1.04-.71 1.204-1.795c.165 1.08.51 1.796 1.2 1.796c1.147 0 2.09-1.95 2.09-4.36c0-.433-.04-.842-.097-1.234a2 2 0 0 1-.66-.226z"
    />
  </svg>
);

const DownloadIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
    />
  </svg>
);

const BranchBuildingIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 24 24"
  >
    <path
      fill="currentColor"
      d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.84L18 11.24V18h-2v-6H8v6H6v-6.76l6-5.4z"
    />
  </svg>
);

// ─── Reusable Stat Card with BorderGlow ──────────────────────────────────────
function AnalysisStatCard({
  title,
  value,
  subtitle,
  subtitleColorClass = "text-[var(--text-muted)]",
  icon,
  iconBg,
  iconColor,
  iconBorder,
  glowColor = "270 80 60",
  colors = ["#a855f7", "#c084fc", "#7c3aed"],
}) {
  const { isDarkMode } = useTheme();

  // Helper for high contrast text on solid light-mode badges
  const getLightContrastColor = (col) => {
    if (
      col === "#00e5ff" ||
      col === "#ffcc00" ||
      col === "#00e676" ||
      col === "#10b981" ||
      col === "var(--accent-amber)"
    ) {
      return "#070900";
    }
    return "#ffffff";
  };

  const finalIconBg = isDarkMode ? iconBg : iconColor;
  const finalIconColor = isDarkMode
    ? iconColor
    : getLightContrastColor(iconColor);

  return (
    <BorderGlow
      edgeSensitivity={30}
      glowColor={glowColor}
      backgroundColor="var(--bg-glass)"
      borderRadius={20}
      glowRadius={35}
      glowIntensity={0.9}
      coneSpread={25}
      animated={false}
      colors={colors}
      className="shadow-sm flex min-h-[140px] overflow-hidden transition-all duration-300"
    >
      {/* Background pattern */}
      <img
        src="https://3mh43jqkxu.ucarecd.net/41b6478d-1351-4958-94aa-c2e4a07a5841/-/preview/736x736/"
        alt="pattern"
        style={{
          opacity: "var(--pattern-opacity, 0.09)",
        }}
        className="absolute dark:invert inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
      />

      {/* Content Container */}
      <div className="p-4 sm:p-5 flex w-full flex-col justify-between min-h-[140px] relative z-10 h-full">
        <div className="flex justify-between items-start w-full gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-muted)] leading-tight">
            {title}
          </span>
          <div
            style={{
              background: finalIconBg,
              color: finalIconColor,
              boxShadow: isDarkMode ? "none" : "0 2px 6px rgba(0,0,0,0.12)",
            }}
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-bold transition-all duration-300"
          >
            {icon}
          </div>
        </div>
        <div className="mt-3 sm:mt-4">
          <h3 className="text-xl sm:text-2xl font-black text-[var(--text-primary)] leading-none">
            {value}
          </h3>
          <p
            className={`text-[10.5px] sm:text-[11px] font-semibold mt-1 ${subtitleColorClass}`}
          >
            {subtitle}
          </p>
        </div>
      </div>
    </BorderGlow>
  );
}

export default function AnalysisPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("ALL");
  const { isDarkMode, colorTheme, themes } = useTheme();

  const reportRef = useRef(null);

  // تحميل البيانات
  async function fetchReportData(branchParam) {
    setLoading(true);
    try {
      const activeBranch =
        branchParam !== undefined ? branchParam : selectedBranch;
      const res = await getAnalysisData(activeBranch);
      if (res.success) {
        setData(res.data);
      } else {
        message.error(res.error || "فشل تحميل التحليلات");
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ أثناء الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  }

  // تهيئة الفرع عند الإقلاع
  useEffect(() => {
    const saved = localStorage.getItem("selected-branch-id");
    const initialBranch = saved && saved !== "0" ? saved : "ALL";
    setSelectedBranch(initialBranch);
    setMounted(true);
  }, []);

  // الاستماع لتغيير الفرع من الهيدر
  useEffect(() => {
    const handleBranchChanged = (e) => {
      const newBranch = e.detail?.branchId || "ALL";
      setSelectedBranch(newBranch);
    };

    window.addEventListener("gymBranchChanged", handleBranchChanged);
    return () => {
      window.removeEventListener("gymBranchChanged", handleBranchChanged);
    };
  }, []);

  // إعادة جلب البيانات عند تغيير الفرع
  useEffect(() => {
    if (mounted) {
      fetchReportData(selectedBranch);
    }
  }, [selectedBranch, mounted]);

  // دالة لتصدير البيانات إلى ملف Excel
  const handleExportExcel = async () => {
    if (!data) return;
    setExporting(true);
    try {
      // استيراد مكتبة xlsx بشكل ديناميكي لتجنب مشاكل صيرورة الخادم (SSR)
      const XLSX = await import("xlsx");

      const wb = XLSX.utils.book_new();

      const branchTitle = data.branchInfo?.name
        ? ` - فرع ${data.branchInfo.name}`
        : " - كافة الفروع";

      // 1. تجهيز بيانات الورقة الأولى: الملخص الإحصائي والنمو
      const summaryData = [
        [`تقرير الأداء والتحليلات للنادي الرياضي${branchTitle}`],
        [],
        ["ملخص المؤشرات الإحصائية العامة للشهر الحالي"],
        [
          "المدفوعات المستحصلة (هذا الشهر)",
          "الإيرادات المتوقعة (التجديدات المتبقية)",
          "إجمالي الإيرادات المتوقعة كلياً",
          "المشتركون الجدد هذا الشهر",
          "عدد المشتركين النشطين",
          "عدد المشتركين المجمدين",
          "عدد المشتركين المنتهين",
          "إجمالي الأعضاء المقيدين",
        ],
        [
          data.summary.actualRevenue,
          data.summary.expectedRevenue,
          data.summary.totalProjectedRevenue,
          data.summary.newMembersThisMonth,
          data.summary.activeCount,
          data.summary.suspendedCount,
          data.summary.expiredCount,
          data.summary.totalMembers,
        ],
        [],
        ["نمو الإيرادات واللاعبين في آخر 6 أشهر"],
        ["الشهر", "السنة", "الإيرادات المحصلة (د.ع)", "المشتركون الجدد (لاعب)"],
        ...data.monthlyStats.map((s) => [
          s.month,
          s.year,
          s.revenue,
          s.newMembers,
        ]),
        [],
        ["الباقات الأكثر شعبية ومبيعاً"],
        ["اسم الباقة", "عدد الاشتراكات النشطة"],
        ...data.popularPackages.map((p) => [p.name, p.count]),
      ];

      const ws1 = XLSX.utils.aoa_to_sheet(summaryData);

      // تعيين اتجاه الصفحة من اليمين إلى اليسار (RTL) ليكون متناسقاً مع اللغة العربية
      ws1["!views"] = [{ RTL: true }];

      // 2. تجهيز بيانات الورقة الثانية: سجل آخر 10 معاملات مالية
      const txHeaders = [
        [
          "اسم اللاعب",
          "الفرع",
          "اسم الباقة",
          "المبلغ المدفوع (د.ع)",
          "تاريخ البدء",
          "تاريخ الانتهاء",
          "تاريخ تسجيل الحركة",
        ],
      ];
      const txRows = data.latestTransactions.map((tx) => [
        tx.memberName,
        tx.branchName || "الفرع الرئيسي",
        tx.packageName,
        tx.pricePaid,
        new Date(tx.startDate)
          .toLocaleDateString("ar-IQ")
          .replace(/\u200f/g, ""),
        new Date(tx.endDate).toLocaleDateString("ar-IQ").replace(/\u200f/g, ""),
        new Date(tx.createdAt)
          .toLocaleDateString("ar-IQ", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })
          .replace(/\u200f/g, ""),
      ]);

      const ws2 = XLSX.utils.aoa_to_sheet([...txHeaders, ...txRows]);
      ws2["!views"] = [{ RTL: true }];

      // وظيفة لضبط عرض الأعمدة تلقائياً بناءً على محتواها لتجنب تداخل النصوص
      const autofitColumns = (ws) => {
        const objectMaxLength = [];
        const ref = ws["!ref"];
        if (!ref) return;
        const range = XLSX.utils.decode_range(ref);
        for (let C = range.s.c; C <= range.e.c; ++C) {
          let maxLen = 10; // الحد الأدنى لعرض العمود
          for (let R = range.s.r; R <= range.e.r; ++R) {
            const cellRef = XLSX.utils.encode_cell({ r: R, c: C });
            const cell = ws[cellRef];
            if (cell && cell.v) {
              const cellValue = String(cell.v);
              maxLen = Math.max(maxLen, cellValue.length + 3);
            }
          }
          objectMaxLength.push({ wch: Math.min(maxLen + 4, 40) }); // إضافة مسافة أمان (padding) وحد أقصى
        }
        ws["!cols"] = objectMaxLength;
      };

      autofitColumns(ws1);
      autofitColumns(ws2);

      XLSX.utils.book_append_sheet(wb, ws1, "الملخص العام والنمو");
      XLSX.utils.book_append_sheet(wb, ws2, "سجل المعاملات المالية");

      // تنسيق اسم الملف بتاريخ اليوم
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

      XLSX.writeFile(wb, `تقرير_أداء_الجيم_${dateStr}.xlsx`);
      message.success("تم تحميل تقرير Excel بنجاح!");
    } catch (err) {
      console.error("Excel Export error:", err);
      message.error("حدث خطأ أثناء تصدير ملف Excel.");
    } finally {
      setExporting(false);
    }
  };

  if (!mounted) {
    return <div className="min-h-screen bg-[var(--bg-primary)]" />;
  }

  if (loading) {
    return <AnalysisLoading />;
  }

  if (!data) return null;

  // ─── تهيئة إعدادات الألوان حسب الوضع الحالي (داكن / فاتح) ──────────────────────
  const textPrimaryColor = isDarkMode ? "#f9fafb" : "#0f172a";
  const textSecondaryColor = isDarkMode ? "#9ca3af" : "#475569";
  const gridColor = isDarkMode
    ? "rgba(255, 255, 255, 0.07)"
    : "rgba(15, 23, 42, 0.06)";

  const currentTheme = themes[colorTheme] || themes.indigo;
  const themeAccentColor = isDarkMode
    ? currentTheme.darkVars["--accent-violet"] || currentTheme.primary.dark
    : currentTheme.lightVars["--accent-violet"] || currentTheme.primary.light;

  // ─── 1. إعدادات مخطط الإيرادات (Bar Chart) ───────────────────────────────────
  const barChartData = {
    labels: data.monthlyStats.map((s) => s.month),
    datasets: [
      {
        label: "الإيرادات المستحصلة بالفعل (د.ع)",
        data: data.monthlyStats.map((s) => s.revenue),
        backgroundColor: themeAccentColor + "bf", // 75% opacity
        borderColor: themeAccentColor,
        borderWidth: 1.5,
        borderRadius: 12, // حواف دائرية ناعمة جداً للأعمدة
        borderSkipped: false,
        hoverBackgroundColor: themeAccentColor + "f2", // 95% opacity
      },
    ],
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        rtl: true,
        titleFont: { family: "Cairo, sans-serif", size: 13 },
        bodyFont: { family: "Cairo, sans-serif", size: 12 },
        callbacks: {
          label: (ctx) => `الإيرادات: ${formatCurrency(ctx.raw)}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: textSecondaryColor,
          font: { family: "Cairo, sans-serif", size: 11 },
        },
      },
      y: {
        grid: { color: gridColor },
        ticks: {
          color: textSecondaryColor,
          font: { family: "Cairo, sans-serif", size: 10 },
          callback: (value) =>
            value >= 1000000
              ? `${value / 1000000}م د.ع`
              : `${value.toLocaleString()}`,
        },
      },
    },
  };

  // ─── 2. إعدادات مخطط المشتركين الجدد (Line Chart with Area Fill) ───────────────
  const lineChartData = {
    labels: data.monthlyStats.map((s) => s.month),
    datasets: [
      {
        fill: true,
        label: "المشتركون الجدد",
        data: data.monthlyStats.map((s) => s.newMembers),
        borderColor: "rgba(16, 185, 129, 1)",
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, "rgba(16, 185, 129, 0.35)");
          gradient.addColorStop(1, "rgba(16, 185, 129, 0.0)");
          return gradient;
        },
        borderWidth: 3.5,
        tension: 0.4, // انحناءات انسيابية وناعمة للخط
        pointBackgroundColor: "rgba(16, 185, 129, 1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        rtl: true,
        titleFont: { family: "Cairo, sans-serif", size: 13 },
        bodyFont: { family: "Cairo, sans-serif", size: 12 },
        callbacks: {
          label: (ctx) => `المسجلون الجدد: ${ctx.raw} لاعب`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: textSecondaryColor,
          font: { family: "Cairo, sans-serif", size: 11 },
        },
      },
      y: {
        grid: { color: gridColor },
        ticks: {
          color: textSecondaryColor,
          font: { family: "Cairo, sans-serif", size: 11 },
          stepSize: 1,
        },
      },
    },
  };

  // ─── 3. إعدادات مخطط توزيع الحالات (Doughnut Chart) ─────────────────────────
  const doughnutChartData = {
    labels: ["نشط", "منتهي", "مجمد"],
    datasets: [
      {
        data: [
          data.summary.activeCount,
          data.summary.expiredCount,
          data.summary.suspendedCount,
        ],
        backgroundColor: [
          "rgba(16, 185, 129, 0.8)", // ACTIVE (Emerald)
          "rgba(239, 68, 68, 0.8)", // EXPIRED (Red)
          "rgba(245, 158, 11, 0.8)", // SUSPENDED (Amber)
        ],
        borderColor: isDarkMode ? "#111827" : "#ffffff",
        borderWidth: 2,
        borderRadius: 8, // حواف دائرية لشرائح الدوناتس
        spacing: 4,
        hoverOffset: 8,
      },
    ],
  };

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        rtl: true,
        labels: {
          color: textSecondaryColor,
          font: { family: "Cairo, sans-serif", size: 12 },
          padding: 16,
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      tooltip: {
        rtl: true,
        titleFont: { family: "Cairo, sans-serif", size: 13 },
        bodyFont: { family: "Cairo, sans-serif", size: 12 },
        callbacks: {
          label: (ctx) =>
            ` العدد: ${ctx.raw} مشترك (${Math.round((ctx.raw / data.summary.totalMembers) * 100)}%)`,
        },
      },
    },
    cutout: "70%", // صنع حلقة رشيقة ومساحة فارغة في الوسط لعرض إجمالي الأعضاء
  };

  // ─── 4. إعدادات مخطط إيرادات الفروع (متاح للسوبر أدمن فقط) ─────────────────
  const branchPalette = [
    "#8b5cf6",
    "#10b981",
    "#f59e0b",
    "#06b6d4",
    "#ec4899",
    "#3b82f6",
    "#14b8a6",
    "#f97316",
  ];

  const hasBranchesRevenue =
    data.currentUser?.isSuperAdmin &&
    Array.isArray(data.branchesRevenue) &&
    data.branchesRevenue.length > 1;

  const totalBranchesMonthRevenue = hasBranchesRevenue
    ? data.branchesRevenue.reduce((acc, b) => acc + (b.monthRevenue || 0), 0)
    : 0;

  const branchBarChartData = hasBranchesRevenue
    ? {
        labels: data.branchesRevenue.map((b) => b.name),
        datasets: [
          {
            label: "إيرادات هذا الشهر (د.ع)",
            data: data.branchesRevenue.map((b) => b.monthRevenue),
            backgroundColor: data.branchesRevenue.map(
              (_, i) => branchPalette[i % branchPalette.length] + "cc"
            ),
            borderColor: data.branchesRevenue.map(
              (_, i) => branchPalette[i % branchPalette.length]
            ),
            borderWidth: 1.5,
            borderRadius: 10,
            borderSkipped: false,
          },
        ],
      }
    : null;

  const branchBarChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        rtl: true,
        titleFont: { family: "Cairo, sans-serif", size: 13 },
        bodyFont: { family: "Cairo, sans-serif", size: 12 },
        callbacks: {
          label: (ctx) => `الإيرادات: ${formatCurrency(ctx.raw)}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: textSecondaryColor,
          font: { family: "Cairo, sans-serif", size: 11 },
        },
      },
      y: {
        grid: { color: gridColor },
        ticks: {
          color: textSecondaryColor,
          font: { family: "Cairo, sans-serif", size: 10 },
          callback: (value) =>
            value >= 1000000
              ? `${value / 1000000}م د.ع`
              : `${value.toLocaleString()}`,
        },
      },
    },
  };

  const branchDoughnutData = hasBranchesRevenue
    ? {
        labels: data.branchesRevenue.map((b) => b.name),
        datasets: [
          {
            data: data.branchesRevenue.map((b) => b.monthRevenue),
            backgroundColor: data.branchesRevenue.map(
              (_, i) => branchPalette[i % branchPalette.length]
            ),
            borderColor: isDarkMode ? "#111827" : "#ffffff",
            borderWidth: 2,
            borderRadius: 6,
            spacing: 3,
            hoverOffset: 6,
          },
        ],
      }
    : null;

  const branchDoughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        rtl: true,
        labels: {
          color: textSecondaryColor,
          font: { family: "Cairo, sans-serif", size: 11 },
          padding: 12,
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      tooltip: {
        rtl: true,
        titleFont: { family: "Cairo, sans-serif", size: 13 },
        bodyFont: { family: "Cairo, sans-serif", size: 12 },
        callbacks: {
          label: (ctx) => {
            const val = ctx.raw || 0;
            const pct =
              totalBranchesMonthRevenue > 0
                ? Math.round((val / totalBranchesMonthRevenue) * 100)
                : 0;
            return ` ${ctx.label}: ${formatCurrency(val)} (${pct}%)`;
          },
        },
      },
    },
    cutout: "65%",
  };

  return (
    <div
      className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16 select-none"
      ref={reportRef}
    >
      {/* ─── الهيدر العلوي ─── */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[var(--border-color)] pb-6">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-3xl font-black tracking-tight text-[var(--text-primary)]">
              التقارير والتحليلات
            </h1>
            {data?.branchInfo?.name ? (
              <span className="text-[12px] font-bold px-3 py-1 rounded-full bg-[var(--accent-violet)]/10 text-[var(--accent-violet)] border border-[var(--accent-violet)]/20">
                فرع: {data.branchInfo.name}
              </span>
            ) : data?.currentUser?.isBranchAdmin ? (
              <span className="text-[12px] font-bold px-3 py-1 rounded-full bg-[var(--accent-violet)]/10 text-[var(--accent-violet)] border border-[var(--accent-violet)]/20">
                فرع المشرف
              </span>
            ) : Array.isArray(data?.branchesRevenue) && data.branchesRevenue.length > 1 ? (
              <span className="text-[12px] font-bold px-3 py-1 rounded-full bg-[var(--bg-glass)] text-[var(--text-muted)] border border-[var(--border-color)]">
                كافة الفروع
              </span>
            ) : null}
          </div>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            ملخص مالي وإحصائي ذكي لتطور الاشتراكات وأداء الجيم
          </p>
        </div>

        {/* زر التصدير */}
        <button
          onClick={handleExportExcel}
          disabled={exporting}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white font-bold bg-[var(--accent-violet)] hover:bg-[var(--accent-violet-light)] transition-all cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed text-sm"
        >
          {exporting ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
              <span>جاري التصدير...</span>
            </>
          ) : (
            <>
              <DownloadIcon />
              <span>تصدير البيانات إلى Excel</span>
            </>
          )}
        </button>
      </div>

      {/* ─── كروت المؤشرات المالية والإدارية الأربعة (2 Columns x 2 Rows on Mobile) ─── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
        {/* كارت 1: الإيرادات الفعلية المحصلة */}
        <AnalysisStatCard
          title="المدفوعات المستحصلة (هذا الشهر)"
          value={formatCurrency(data.summary.actualRevenue)}
          subtitle="مبالغ الاشتراكات المقبوضة فعلياً"
          subtitleColorClass="text-emerald-500"
          icon={<CurrencyIcon />}
          iconBg="rgba(168,85,247,0.12)"
          iconColor="#a855f7"
          iconBorder="rgba(168,85,247,0.15)"
          glowColor="270 85 65"
          colors={["#a855f7", "#c084fc", "#7c3aed"]}
        />

        {/* كارت 2: الإيرادات المتوقعة */}
        <AnalysisStatCard
          title="الإيرادات المتوقعة (تجديدات هذا الشهر)"
          value={formatCurrency(data.summary.expectedRevenue)}
          subtitle="مبالغ متوقع تحصيلها من المنتهين والنشطين قريباً"
          subtitleColorClass="text-[var(--text-muted)]"
          icon={<ClockIcon />}
          iconBg="rgba(255,204,0,0.12)"
          iconColor="#ffcc00"
          iconBorder="rgba(255,204,0,0.15)"
          glowColor="45 92 50"
          colors={["#ffcc00", "#fde047", "#ca8a04"]}
        />

        {/* كارت 3: إجمالي الإيرادات المتوقعة كلياً */}
        <AnalysisStatCard
          title="إجمالي الإيرادات المتوقعة للشهر"
          value={formatCurrency(data.summary.totalProjectedRevenue)}
          subtitle="الدخل الفعلي + المتوقع الإجمالي"
          subtitleColorClass="text-emerald-500"
          icon={<TrendIcon />}
          iconBg="rgba(16,185,129,0.12)"
          iconColor="#10b981"
          iconBorder="rgba(16,185,129,0.15)"
          glowColor="160 84 50"
          colors={["#10b981", "#34d399", "#059669"]}
        />

        {/* كارت 4: المسجلون الجدد */}
        <AnalysisStatCard
          title="المشتركون الجدد (هذا الشهر)"
          value={`${data.summary.newMembersThisMonth} لاعب`}
          subtitle="تمت إضافتهم مؤخراً إلى النظام"
          subtitleColorClass="text-[var(--text-muted)]"
          icon={<UsersIcon />}
          iconBg="rgba(0,229,255,0.12)"
          iconColor="#00e5ff"
          iconBorder="rgba(0,229,255,0.15)"
          glowColor="190 85 65"
          colors={["#00e5ff", "#38bdf8", "#0284c7"]}
        />
      </div>

      {/* ─── المخططات البيانية الرئيسية (الصف الأول) ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* مخطط نمو الإيرادات لآخر 6 أشهر */}
        <BorderGlow
          edgeSensitivity={30}
          glowColor="240 85 65"
          backgroundColor="var(--bg-glass)"
          borderRadius={20}
          glowRadius={35}
          glowIntensity={0.9}
          coneSpread={25}
          animated={false}
          colors={["#6366f1", "#818cf8", "#4f46e5"]}
          className="lg:col-span-2 shadow-sm transition-all duration-300"
        >
          <div className="p-5 flex flex-col justify-between min-h-[360px] h-full w-full">
            <div className="mb-4">
              <h3 className="font-black text-lg text-[var(--text-primary)]">
                نمو الإيرادات المالية (آخر 6 أشهر)
              </h3>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                مجموع مبالغ الاشتراكات المحصلة شهرياً
              </p>
            </div>
            <div className="flex-1 min-h-[250px] relative">
              <Bar data={barChartData} options={barChartOptions} />
            </div>
          </div>
        </BorderGlow>

        {/* مخطط توزيع حالات المشتركين */}
        <BorderGlow
          edgeSensitivity={30}
          glowColor="160 84 50"
          backgroundColor="var(--bg-glass)"
          borderRadius={20}
          glowRadius={35}
          glowIntensity={0.9}
          coneSpread={25}
          animated={false}
          colors={["#10b981", "#f59e0b", "#ef4444"]}
          className="shadow-sm transition-all duration-300 group"
        >
          <div className="p-5 flex flex-col justify-between min-h-[360px] h-full w-full relative">
            <div className="mb-4">
              <h3 className="font-black text-lg text-[var(--text-primary)]">
                توزيع حالة المشتركين
              </h3>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                توزيع المشتركين المقيدين حالياً في النظام
              </p>
            </div>

            {/* Absolute Watermark Art (styled to float in the absolute center with hover effects) */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "49.7%", // Pushed slightly down to align with the center of the doughnut chart
                transform: "translate(-50%, -50%)",
                width: "360px",
                height: "360px",
                pointerEvents: "none",
                zIndex: 0,
              }}
              className="opacity-[0.04] dark:opacity-[0.08] transition-all duration-500 group-hover:opacity-[0.06] dark:group-hover:opacity-[0.11]"
            >
              <img
                src="https://3mh43jqkxu.ucarecd.net/4ffb3bb5-d0c2-45dd-85b7-fa6425ad824e/-/preview/562x1000/"
                alt="No Members"
                className="w-full h-full object-contain dark:invert"
              />
            </div>

            <div className="flex-1 min-h-[200px] relative flex items-center justify-center">
              <Doughnut
                data={doughnutChartData}
                options={doughnutChartOptions}
              />
              <div className="absolute flex flex-col items-center justify-center pointer-events-none mt-[-20px]">
                <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
                  إجمالي المشتركين
                </span>
                <span className="text-3xl font-black text-[var(--text-primary)] mt-1">
                  {data.summary.totalMembers}
                </span>
              </div>
            </div>
          </div>
        </BorderGlow>
      </div>

      {/* ─── المخططات البيانية المكملة (الصف الثاني) ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* مخطط تسجيل اللاعبين الجدد لآخر 6 أشهر */}
        <BorderGlow
          edgeSensitivity={30}
          glowColor="270 85 65"
          backgroundColor="var(--bg-glass)"
          borderRadius={20}
          glowRadius={35}
          glowIntensity={0.9}
          coneSpread={25}
          animated={false}
          colors={["#a855f7", "#ec4899", "#6366f1"]}
          className="lg:col-span-2 shadow-sm transition-all duration-300"
        >
          <div className="p-5 flex flex-col justify-between min-h-[360px] h-full w-full">
            <div className="mb-4">
              <h3 className="font-black text-lg text-[var(--text-primary)]">
                تسجيل المشتركين الجدد (آخر 6 أشهر)
              </h3>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                معدل انضمام الأعضاء الجدد للجيم شهرياً
              </p>
            </div>
            <div className="flex-1 min-h-[250px] relative">
              <Line data={lineChartData} options={lineChartOptions} />
            </div>
          </div>
        </BorderGlow>

        {/* ترتيب الباقات الأكثر مبيعاً */}
        <BorderGlow
          edgeSensitivity={30}
          glowColor="38 92 50"
          backgroundColor="var(--bg-glass)"
          borderRadius={20}
          glowRadius={35}
          glowIntensity={0.9}
          coneSpread={25}
          animated={false}
          colors={["#f59e0b", "#10b981", "#6366f1"]}
          className="shadow-sm transition-all duration-300 group"
        >
          <div className="p-5 flex flex-col justify-between min-h-[360px] h-full w-full relative">
            <div className="mb-4">
              <h3 className="font-black text-lg text-[var(--text-primary)]">
                الباقات الأكثر شعبية
              </h3>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                ترتيب الباقات بناءً على عدد المشتركين النشطين
              </p>
            </div>
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "58%", // Pushed slightly down to align with the center of the doughnut chart
                transform: "translate(-50%, -50%)",
                width: "360px",
                height: "360px",
                pointerEvents: "none",
                zIndex: 0,
              }}
              className="opacity-[0.04] dark:opacity-[0.08] transition-all duration-500 group-hover:opacity-[0.06] dark:group-hover:opacity-[0.11]"
            >
              <img
                src="https://3mh43jqkxu.ucarecd.net/4217608f-2c18-481f-8f9c-2c0ae30a0584/-/preview/1000x1000/"
                alt="No Members"
                className="w-full h-full object-contain dark:invert"
              />
            </div>
            <div className="flex-1 flex flex-col gap-4 justify-center relative z-10">
              {data.popularPackages.length > 0 ? (
                data.popularPackages.map((pkg, idx) => {
                  const totalActiveCount = data.summary.activeCount || 1;
                  const percentage = Math.round(
                    (pkg.count / totalActiveCount) * 100
                  );

                  // تدرج الألوان حسب الترتيب
                  const colors = [
                    "bg-indigo-500",
                    "bg-emerald-500",
                    "bg-amber-500",
                    "bg-pink-500",
                    "bg-slate-400",
                  ];
                  const color = colors[idx] || "bg-indigo-400";

                  return (
                    <div
                      key={pkg.name}
                      className="flex flex-col gap-1.5 w-full"
                    >
                      <div className="flex justify-between items-center text-xs font-bold">
                        <span className="text-[var(--text-primary)]">
                          {pkg.name}
                        </span>
                        <span className="text-[var(--text-muted)]">
                          {pkg.count} مشترك ({percentage}%)
                        </span>
                      </div>
                      {/* شريط التقدم الدائري الناعم */}
                      <div className="w-full bg-[var(--bg-primary)] h-2.5 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${percentage}%` }}
                          className={`h-full ${color} rounded-full transition-all duration-500`}
                        />
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8 text-xs text-[var(--text-muted)]">
                  لا توجد اشتراكات نشطة حالياً لعرض شعبية الباقات.
                </div>
              )}
            </div>
          </div>
        </BorderGlow>
      </div>

      {/* ─── قسم إيرادات ومقارنة الفروع (يظهر حصرياً للسوبر أدمن) ─── */}
      {hasBranchesRevenue && (
        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 flex flex-col h-full">
          <div className="p-5 sm:p-7 flex flex-col gap-6 w-full">
            {/* رأس القسم */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[var(--border-color)] pb-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[var(--accent-violet)]/10 text-[var(--accent-violet)] flex items-center justify-center text-lg font-bold">
                    <BranchBuildingIcon />
                  </div>
                  <h3 className="font-black text-xl text-[var(--text-primary)]">
                    إيرادات وأداء الفروع
                  </h3>
                  <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[var(--accent-violet)] text-white shadow-sm">
                    سوبر أدمن
                  </span>
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  مقارنة الحصة المالية ومعدلات الإيرادات الشهرية والأعضاء عبر
                  كافة فروع النادي
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="px-3.5 py-1.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-secondary)]">
                  عدد الفروع:{" "}
                  <strong className="text-[var(--text-primary)]">
                    {data.branchesRevenue.length}
                  </strong>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-500">
                  إجمالي دخل الفروع:{" "}
                  <strong>{formatCurrency(totalBranchesMonthRevenue)}</strong>
                </div>
              </div>
            </div>

            {/* المخططات البيانية (Bar + Doughnut) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* المخطط الشريطي لمقارنة دخل الفروع */}
              <div className="lg:col-span-7 flex flex-col justify-between min-h-[300px] h-full">
                <div className="mb-2">
                  <h4 className="text-sm font-bold text-[var(--text-secondary)]">
                    مقارنة الإيرادات الشهرية بين الفروع (د.ع)
                  </h4>
                </div>
                <div className="h-[250px] relative w-full">
                  <Bar
                    data={branchBarChartData}
                    options={branchBarChartOptions}
                  />
                </div>
              </div>

              {/* مخطط الدونات لنسب الحصة المالية لكل فرع */}
              <div className="lg:col-span-5 flex flex-col justify-between min-h-[300px] h-full border-t lg:border-t-0 lg:border-r border-[var(--border-color)] pt-4 lg:pt-0 lg:pr-6">
                <div className="mb-2">
                  <h4 className="text-sm font-bold text-[var(--text-secondary)]">
                    النسبة المئوية لحصة كل فرع
                  </h4>
                </div>
                <div className="h-[230px] relative flex items-center justify-center">
                  <Doughnut
                    data={branchDoughnutData}
                    options={branchDoughnutOptions}
                  />
                  <div className="absolute flex flex-col items-center justify-center pointer-events-none mt-[-28px]">
                    <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">
                      إجمالي الشهر
                    </span>
                    <span className="text-sm font-black text-[var(--text-primary)] mt-0.5">
                      {totalBranchesMonthRevenue >= 1000000
                        ? `${(totalBranchesMonthRevenue / 1000000).toFixed(1)}م د.ع`
                        : `${totalBranchesMonthRevenue.toLocaleString()} د.ع`}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* كروت بطاقات تفصيلية لكل فرع */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2 border-t border-[var(--border-color)]">
              {data.branchesRevenue.map((branch, idx) => {
                const percentage =
                  totalBranchesMonthRevenue > 0
                    ? Math.round(
                        (branch.monthRevenue / totalBranchesMonthRevenue) * 100
                      )
                    : 0;
                const color = branchPalette[idx % branchPalette.length];

                return (
                  <div
                    key={branch.branchId}
                    style={{
                      background: "var(--bg-primary)",
                      border: "1px solid var(--border-color)",
                    }}
                    className="p-4 rounded-2xl flex flex-col justify-between gap-3 hover:border-[var(--accent-violet)]/40 transition-all group"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          style={{
                            background: `${color}18`,
                            color: color,
                          }}
                          className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm"
                        >
                          {idx + 1}
                        </div>
                        <div>
                          <h5 className="font-black text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-violet)] transition-colors">
                            {branch.name}
                          </h5>
                          <span className="text-[10.5px] text-[var(--text-muted)]">
                            {branch.activeMembers} مشترك نشط
                          </span>
                        </div>
                      </div>

                      <span
                        style={{
                          background: `${color}18`,
                          color: color,
                          border: `1px solid ${color}30`,
                        }}
                        className="text-[11px] font-black px-2 py-0.5 rounded-lg"
                      >
                        {percentage}%
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between pt-1">
                      <div>
                        <span className="text-[10px] text-[var(--text-muted)] block">
                          إيراد هذا الشهر
                        </span>
                        <span className="text-base font-black text-[var(--text-primary)]">
                          {formatCurrency(branch.monthRevenue)}
                        </span>
                        {branch.sharedMonthRevenue > 0 && (
                          <span className="text-[9.5px] text-[var(--text-muted)] block mt-0.5">
                            (مباشر: {formatCurrency(branch.directMonthRevenue)}{" "}
                            + حصة عامة:{" "}
                            {formatCurrency(branch.sharedMonthRevenue)})
                          </span>
                        )}
                      </div>
                      <div className="text-left">
                        <span className="text-[10px] text-[var(--text-muted)] block">
                          جدد هذا الشهر
                        </span>
                        <span className="text-xs font-bold text-emerald-500">
                          +{branch.newMembers} لاعب
                        </span>
                      </div>
                    </div>

                    {/* شريط نسبة مساهمة الفرع */}
                    <div className="w-full bg-[var(--bg-secondary)] h-2 rounded-full overflow-hidden">
                      <div
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: color,
                        }}
                        className="h-full rounded-full transition-all duration-500"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>{" "}
        </div>

        // </BorderGlow>
      )}

      {/* ─── جدول آخر 10 معاملات واشتراكات مالية ─── */}
      {/* ─── الجداول الإحصائية (المعاملات المالية واللاعبين الأكثر تجديداً) ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* الجدول الأول: سجل المعاملات المالية الأخيرة */}
        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 flex flex-col h-full">
          <div className="mb-4">
            <h3 className="font-black text-lg text-[var(--text-primary)]">
              سجل العمليات المالية الأخيرة
            </h3>
            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
              آخر 10 اشتراكات ومدفوعات تم تسجيلها في النظام
            </p>
          </div>

          <div className="w-full relative overflow-x-auto">
            <div className="absolute z-1 bottom-[50%] left-[50%]  translate-x-[-50%] translate-y-[50%] opacity-10">
              <img
                src="https://3mh43jqkxu.ucarecd.net/77db6b9b-89f9-4bd9-bbd2-c7b52e870f87/-/preview/608x900/"
                alt="chart"
                className="w-[500px] "
              />
            </div>
            <table className="w-full text-right  text-xs">
              <thead>
                <tr className="border-b border-[var(--border-color)] text-[var(--text-muted)] font-bold">
                  <th className="pb-3 pt-1">اسم اللاعب</th>
                  <th className="pb-3 pt-1">الباقة</th>
                  <th className="pb-3 pt-1">المبلغ المدفوع</th>
                  <th className="pb-3 pt-1">تاريخ البدء</th>
                  <th className="pb-3 pt-1">تاريخ الانتهاء</th>
                  <th className="pb-3 pt-1">تاريخ الحركة</th>
                </tr>
              </thead>
              <tbody>
                {data.latestTransactions.length > 0 ? (
                  data.latestTransactions.map((tx) => (
                    <tr
                      key={tx.id}
                      className="border-b border-[var(--border-color)] table-row-hover text-[var(--text-primary)] font-medium"
                    >
                      <td className="py-3.5 font-bold">{tx.memberName}</td>
                      <td className="py-3.5 text-[var(--text-secondary)]">
                        {tx.packageName}
                      </td>
                      <td className="py-3.5 font-black text-[var(--accent-violet)]">
                        {formatCurrency(tx.pricePaid)}
                      </td>
                      <td className="py-3.5 text-[var(--text-secondary)]">
                        {new Date(tx.startDate).toLocaleDateString("ar-IQ")}
                      </td>
                      <td className="py-3.5 text-[var(--text-secondary)]">
                        {new Date(tx.endDate).toLocaleDateString("ar-IQ")}
                      </td>
                      <td className="py-3.5 text-[var(--text-muted)]">
                        {new Date(tx.createdAt).toLocaleDateString("ar-IQ", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-center py-8 text-[var(--text-muted)] font-semibold"
                    >
                      لا توجد أي اشتراكات مسجلة في قاعدة البيانات حالياً.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* الجدول الثاني: اللاعبون الأكثر تجديداً للاشتراك */}
        <div className="bg-[var(--bg-card)] relative border border-[var(--border-color)] rounded-2xl p-5 flex flex-col h-full">
          <div className="absolute z-1 left-[50%] top-[50%] transform translate-x-[-50%] translate-y-[-50%] ">
            <img
              src="https://3mh43jqkxu.ucarecd.net/bfdc0f87-168a-4d87-a675-8cb4bfc2f85f/-/preview/511x626/"
              alt="chart"
              className="w-[900px] opacity-8"
            />
          </div>

          <div className="mb-4">
            <h3 className="font-black text-lg text-[var(--text-primary)]">
              أكثر اللاعبين تجديداً للاشتراك
            </h3>
            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
              ترتيب المشتركين حسب عدد مرات التجديد وإجمالي المدفوعات
            </p>
          </div>

          <div className="w-full overflow-x-auto relative">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-[var(--border-color)] text-[var(--text-muted)] font-bold">
                  <th className="pb-3 pt-1 w-12">الترتيب</th>
                  <th className="pb-3 pt-1">اسم اللاعب</th>
                  <th className="pb-3 pt-1">الباقة الحالية</th>
                  <th className="pb-3 pt-1 text-center">مرات التجديد</th>
                  <th className="pb-3 pt-1">إجمالي المدفوعات</th>
                  <th className="pb-3 pt-1">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {data.topRenewingMembers &&
                data.topRenewingMembers.length > 0 ? (
                  data.topRenewingMembers.map((member, idx) => {
                    const rank = idx + 1;

                    // التنسيقات الخاصة بأصحاب المراكز الثلاثة الأولى
                    let rowBg = "transparent";
                    let badgeStyle = {
                      background: "var(--bg-primary)",
                      color: "var(--text-secondary)",
                      border: "1px solid var(--border-color)",
                    };

                    if (rank === 1) {
                      rowBg = "rgba(245, 158, 11, 0.03)";
                      badgeStyle = {
                        background: "rgba(245, 158, 11, 0.15)",
                        color: "#d97706",
                        border: "1px solid rgba(245, 158, 11, 0.3)",
                      };
                    } else if (rank === 2) {
                      rowBg = "rgba(156, 163, 175, 0.02)";
                      badgeStyle = {
                        background: "rgba(156, 163, 175, 0.15)",
                        color: "#4b5563",
                        border: "1px solid rgba(156, 163, 175, 0.3)",
                      };
                    } else if (rank === 3) {
                      rowBg = "rgba(180, 83, 9, 0.02)";
                      badgeStyle = {
                        background: "rgba(180, 83, 9, 0.15)",
                        color: "#b45309",
                        border: "1px solid rgba(180, 83, 9, 0.3)",
                      };
                    }

                    return (
                      <tr
                        key={member.memberId}
                        style={{ backgroundColor: rowBg }}
                        className="border-b border-[var(--border-color)] table-row-hover text-[var(--text-primary)] font-medium"
                      >
                        <td className="py-3">
                          <span
                            style={badgeStyle}
                            className="w-6 h-6 rounded-full flex items-center justify-center font-black text-[11px]"
                          >
                            {rank === 1 ? (
                              <First />
                            ) : rank === 2 ? (
                              <Scound />
                            ) : rank === 3 ? (
                              <Therd />
                            ) : (
                              rank
                            )}
                          </span>
                        </td>
                        <td className="py-3">
                          <div className="flex flex-col">
                            <span className="font-bold">{member.name}</span>
                            <span className="text-[10px] text-[var(--text-muted)] mt-0.5">
                              {member.phone || "بلا هاتف"}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 text-[var(--text-secondary)]">
                          {member.packageName}
                        </td>
                        <td className="py-3 text-center">
                          <span className="bg-indigo-500/10 text-[var(--accent-violet)] px-2.5 py-1 rounded-lg font-black">
                            {member.renewCount}
                          </span>
                        </td>
                        <td className="py-3 font-black text-[var(--accent-emerald)]">
                          {formatCurrency(member.totalPaid)}
                        </td>
                        <td className="py-3">
                          {member.status === "ACTIVE" ? (
                            <span className="text-[10px] font-extrabold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                              نشط
                            </span>
                          ) : member.status === "SUSPENDED" ? (
                            <span className="text-[10px] font-extrabold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">
                              موقف
                            </span>
                          ) : (
                            <span className="text-[10px] font-extrabold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-full">
                              منتهي
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-center py-8 text-[var(--text-muted)] font-semibold"
                    >
                      لا توجد بيانات كافية لعرض ترتيب اللاعبين.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
