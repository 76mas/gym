"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, Tooltip, message } from "antd";
import { useTheme } from "@/components/ThemeProvider";
import ConfirmModal from "@/components/ConfirmModal";
import { Logout } from "@/app/login/action";

// === Icons ===
const SunIcon = () => (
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
      d="M12 3v2.25m0 13.5V21M4.22 4.22l1.59 1.59m12.38 12.38l1.59 1.59M3 12h2.25m13.5 0H21M4.22 19.78l1.59-1.59m12.38-12.38l1.59-1.59M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"
    />
  </svg>
);

const CahrtIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M12 22c-4.714 0-7.071 0-8.536-1.465C2 19.072 2 16.714 2 12s0-7.071 1.464-8.536C4.93 2 7.286 2 12 2s7.071 0 8.535 1.464C22 4.93 22 7.286 22 12s0 7.071-1.465 8.535C19.072 22 16.714 22 12 22"
      opacity=".5"
    />
    <path
      fill="currentColor"
      d="M12 5.25a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-1.5 0V6a.75.75 0 0 1 .75-.75m-5 3a.75.75 0 0 1 .75.75v9a.75.75 0 0 1-1.5 0V9A.75.75 0 0 1 7 8.25m10 4a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0v-5a.75.75 0 0 1 .75-.75"
    />
  </svg>
);

const MoonIcon = () => (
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
      d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25c0 5.385 4.365 9.75 9.75 9.75 4.502 0 8.323-3.047 9.502-7.248Z"
    />
  </svg>
);

const HomeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M9.75 3h-4c-.698 0-1.047 0-1.33.086A2 2 0 0 0 3.085 4.42C3 4.703 3 5.052 3 5.75s0 1.047.086 1.33A2 2 0 0 0 4.42 8.415c.284.086.633.086 1.331.086h4c.698 0 1.047 0 1.33-.086a2 2 0 0 0 1.334-1.333c.086-.284.086-.633.086-1.331s0-1.047-.086-1.33a2 2 0 0 0-1.333-1.334C10.797 3 10.448 3 9.75 3ZM21 9.75v-4c0-.698 0-1.047-.086-1.33a2 2 0 0 0-1.333-1.334C19.297 3 18.948 3 18.25 3s-1.047 0-1.33.086a2 2 0 0 0-1.334 1.333c-.086.284-.086.633-.086 1.331v4c0 .698 0 1.047.086 1.33a2 2 0 0 0 1.333 1.334c.284.086.633.086 1.331.086s1.047 0 1.33-.086a2 2 0 0 0 1.334-1.333C21 10.797 21 10.448 21 9.75Zm-4.08 11.164c.283.086.632.086 1.33.086s1.047 0 1.33-.086a2 2 0 0 0 1.334-1.333c.086-.284.086-.633.086-1.331s0-1.047-.086-1.33a2 2 0 0 0-1.333-1.334c-.284-.086-.633-.086-1.331-.086s-1.047 0-1.33.086a2 2 0 0 0-1.334 1.333c-.086.284-.086.633-.086 1.331s0 1.047.086 1.33a2 2 0 0 0 1.333 1.334ZM8.5 11.5H7c-1.886 0-2.828 0-3.414.586S3 13.614 3 15.5V17c0 1.886 0 2.828.586 3.414S5.114 21 7 21h1.5c1.886 0 2.828 0 3.414-.586S12.5 18.886 12.5 17v-1.5c0-1.886 0-2.828-.586-3.414S10.386 11.5 8.5 11.5Z"
    />
  </svg>
);

const UsersIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M15.5 7.5a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0"
    />
    <path
      fill="currentColor"
      d="M19.5 7.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0m-15 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 0 0-5 0"
      opacity=".4"
    />
    <path
      fill="currentColor"
      d="M18 16.5c0 1.933-2.686 3.5-6 3.5s-6-1.567-6-3.5S8.686 13 12 13s6 1.567 6 3.5"
    />
    <path
      fill="currentColor"
      d="M22 16.5c0 1.38-1.79 2.5-4 2.5s-4-1.12-4-2.5s1.79-2.5 4-2.5s4 1.12 4 2.5m-20 0C2 17.88 3.79 19 6 19s4-1.12 4-2.5S8.21 14 6 14s-4 1.12-4 2.5"
      opacity=".4"
    />
  </svg>
);

const PackageIcon = () => (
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
      d="M7.292 4.786A5.97 5.97 0 0 0 3 10.416l-.001.18v2.323q.155-.001.305.064a21.54 21.54 0 0 0 17.39 0A.75.75 0 0 1 21 12.92v-2.503a5.97 5.97 0 0 0-4.291-5.63c-.278-.091-1.12-.254-1.506-.324c-2.12-.36-4.286-.36-6.406 0c-.405.076-1.272.248-1.506.324M10 11.926a.747.747 0 0 0-.75.745c0 .411.336.745.75.745h4c.414 0 .75-.334.75-.745a.747.747 0 0 0-.75-.745z"
      clipRule="evenodd"
    />
    <path
      fill="currentColor"
      d="M8.873 3.992A2.25 2.25 0 0 1 11 2.49h2c.983 0 1.82.626 2.126 1.502c.045.13.068.28.077.47c.386.07 1.227.233 1.505.324v-.061c0-.339-.011-.782-.165-1.222A3.75 3.75 0 0 0 13 1h-2a3.75 3.75 0 0 0-3.544 2.503c-.153.44-.165.883-.165 1.222v.06c.233-.075 1.1-.247 1.505-.323c.01-.19.032-.34.077-.47M21 14.477q-1.352.573-2.75.966v1.2a.75.75 0 0 1-.75.746a.75.75 0 0 1-.75-.745v-.832A23.06 23.06 0 0 1 3 14.477v1.546a4.495 4.495 0 0 0 3.539 4.381c3.597.794 7.325.794 10.923 0A4.495 4.495 0 0 0 21 16.023z"
      opacity=".5"
    />
  </svg>
);

const WorkoutIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 512 512"
  >
    <path d="M0 0h512v512H0z" fill="none" />
    <path
      fill="currentColor"
      d="M196.629 18c5.912 17.013 14.242 32.992 22.43 38.557c9.701 6.593 23.321 9.89 36.941 9.89s27.24-3.297 36.941-9.89c8.188-5.565 16.518-21.544 22.43-38.557H196.63zm-16.424 8.264c-12.18 19.569-25.92 40.841-54.713 56.945c12.332 18.881 15.63 38.117 11.809 55.26c29.675-.906 58.603 2.266 90.732 13.486l.115.057l.114.06c8.228 4.423 19.276 11.506 27.738 22.31c8.462-10.804 19.51-17.887 27.738-22.31l.114-.06l.115-.057c32.13-11.22 61.057-14.392 90.732-13.486c-3.821-17.143-.523-36.379 11.809-55.26c-28.794-16.104-42.533-37.376-54.713-56.945c-5.946 17.839-14.404 35.438-28.736 45.18c-6.636 4.51-14.087 7.903-21.948 10.189c2.346 16.9 19.092 31.4 33.03 46.367c-13.482 0-25.88.216-34.108-8.078c-9.017-9.09-11.305-21.722-11.695-35.592a91.6 91.6 0 0 1-28.39-.586c-.343 14.102-2.57 26.96-11.716 36.178c-8.228 8.294-20.625 8.078-34.107 8.078c14.251-15.304 31.434-30.12 33.16-47.512c-6.533-2.223-12.731-5.23-18.344-9.045c-14.332-9.741-22.79-27.34-28.736-45.18zM99.143 87.775c-17.69.11-39.135 7.635-56.498 19.15c-10.28 6.819-18.751 14.923-24.645 22.913v67.908c24.558 3.093 70.735-25.185 97.006-65.355c3.765-11.413 6.445-25.011-7.963-43.977c-2.466-.35-5.193-.745-7.9-.639m313.714 0c-2.707-.106-5.434.29-7.9.64c-14.408 18.965-11.728 32.563-7.963 43.976c26.27 40.17 72.448 68.448 97.006 65.355v-67.908c-5.894-7.99-14.365-16.094-24.645-22.912c-17.363-11.516-38.807-19.04-56.498-19.15zm-262.36 67.57c-63.148.5-88.27 46.696-99.104 129.22c4.602 3.195 12.321 6.723 22.263 9.404c47.449 12.526 97.552 8.55 148.375 1.25c11.224-2.647 23.381-10.45 24.969-23.219v-77.945c-5.536-12.054-17.133-22.852-27.14-26.053c-27.14-8.68-50.033-12.81-69.364-12.656zm211.007 0c-19.33-.152-42.224 3.977-69.363 12.657c-10.008 3.2-21.605 13.999-27.141 26.053V272c1.588 12.77 13.745 20.572 24.969 23.219c50.823 7.3 100.926 11.276 148.375-1.25c9.942-2.681 17.661-6.21 22.263-9.405c-10.834-82.523-35.956-128.718-99.103-129.218zM18 205.874v118.719c21.138-37.657 24.415-68.827 30.182-115.512c-9.019 1.421-19.768-1.08-30.182-3.207m476 0c-10.414 2.127-21.163 4.628-30.182 3.207c5.768 46.685 9.044 77.855 30.182 115.512v-118.72zm-390.72 52.342c8.776 0 15.89 4.45 15.89 9.937c0 5.488-7.114 9.937-15.89 9.938c-8.778 0-15.893-4.45-15.893-9.938s7.115-9.937 15.892-9.937zm305.44 0c8.778 0 15.893 4.449 15.893 9.937c0 5.489-7.115 9.938-15.892 9.938s-15.89-4.45-15.89-9.938s7.113-9.937 15.89-9.937zM256 295.055a47 47 0 0 1-4.1 4.271c-7.385 6.78-16.593 11.361-25.931 13.455c-47.557 10.258-106.701 5.934-156.797-1.383c-17.011-2.484-24.294-5.647-27.34 11.497c-4.35 24.484 21.499 47.728 44.53 70.738c1.938 1.937 2.8 2.776 2.613 5.69c2.414 31.955 5.053 63.473 11.957 94.677h45.07c-.677-8.915 1.187-17.507 5.129-27.975c-6.171-15.747-10.355-34.688-.363-52.18c-1.848-21.207-.755-42.269 13.548-60.665c18.601-22.962 61.04-32.342 91.684-21.135c30.645-11.207 73.083-1.827 91.684 21.135c14.303 18.396 15.396 39.458 13.548 60.666c9.992 17.49 5.808 36.432-.363 52.18c3.942 10.467 5.806 19.06 5.129 27.974h45.07c6.904-31.204 9.543-62.722 11.957-94.678c-.187-2.913.675-3.752 2.614-5.69c23.03-23.009 48.879-46.253 44.529-70.737c-3.046-17.144-10.329-13.981-27.34-11.497c-50.096 7.317-109.24 11.641-156.797 1.383c-9.338-2.094-18.546-6.675-25.931-13.455a47 47 0 0 1-4.1-4.271m-28.729 50.449c-17.232-.256-34.73 5.441-47.863 18.842c-7.088 9.117-9.738 18.924-10.201 30.265c21.7-15.263 49.534-23.781 77.895-22.039v-24.138a76.8 76.8 0 0 0-19.83-2.93zm57.458 0a76.8 76.8 0 0 0-19.83 2.93v24.138c28.36-1.742 56.194 6.776 77.894 22.04c-.463-11.342-3.113-21.15-10.201-30.266c-13.133-13.401-30.63-19.098-47.863-18.842m-47.471 44.642c-23.725.118-53.462 12.998-69.776 30.854c-5.787 8.661-5.82 17.585-3.158 27.512c20.858-17.294 51.703-23.635 82.676-25.114V390.9c-3.087-.526-6.353-.77-9.742-.754m37.484 0c-3.39-.016-6.655.228-9.742.754v32.498c30.973 1.479 61.818 7.82 82.676 25.114c2.661-9.927 2.63-18.851-3.158-27.512c-16.314-17.856-46.051-30.736-69.776-30.854m-35.06 51.077c-21.798.181-60.852 12.549-71.287 30.023c-4.336 11.21-5.895 16.256-4.71 22.754h82.157v-52.436c-1.835-.25-3.905-.36-6.16-.341m32.636 0c-2.255-.02-4.325.092-6.16.341V494h82.156c1.186-6.498-.373-11.544-4.709-22.754c-10.435-17.474-49.489-29.841-71.287-30.023"
    />
  </svg>
);

const LogoutIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75"
    />
  </svg>
);

const SettingsIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="none">
      <g fill="currentColor" clip-path="url(#SVGHcSWxdhd)">
        <path
          fill-opacity=".16"
          fill-rule="evenodd"
          d="M18.71 10H21v-.02c1.1 0 2 .9 2 2s-.9 2-2 2h-2.29c-.07.23-.15.46-.24.68c-.1.22-.2.44-.31.65l1.62 1.62c.78.78.78 2.05 0 2.83s-2.05.78-2.83 0l-1.62-1.62c-.21.12-.43.22-.65.31s-.45.17-.68.24v2.29c0 1.1-.9 2-2 2s-2-.9-2-2v-2.29c-.23-.07-.46-.15-.68-.24c-.22-.1-.44-.2-.65-.31l-1.62 1.62c-.78.78-2.05.78-2.83 0s-.78-2.05 0-2.83l1.62-1.62c-.12-.21-.22-.43-.31-.65s-.17-.45-.24-.68H3c-1.1 0-2-.9-2-2s.9-2 2-2h2.33a7.5 7.5 0 0 1 .54-1.32L4.25 7.04c-.78-.78-.78-2.05 0-2.83s2.05-.78 2.83 0L8.7 5.83c.21-.11.42-.21.64-.3h.01c.22-.09.44-.17.67-.24V3c0-1.1.9-2 2-2s2 .9 2 2v2.31c.23.07.45.15.67.24h.01c.22.09.43.19.64.3l1.62-1.62c.78-.78 2.05-.78 2.83 0s.78 2.05 0 2.83l-1.62 1.62a7.5 7.5 0 0 1 .54 1.32M16 12a4 4 0 1 1-8 0a4 4 0 0 1 8 0"
          clip-rule="evenodd"
        />
        <path d="M21 10v.75a.75.75 0 0 0 .75-.75zm-2.29 0l-.718.218a.75.75 0 0 0 .718.532zm-.54-1.32l-.53-.53a.75.75 0 0 0-.134.878zm1.62-1.62l.53.53zm-2.83-2.83l-.53-.53zm-1.62 1.62l-.348.664a.75.75 0 0 0 .878-.134zm-.64-.3l.284-.694A.8.8 0 0 0 14.7 4.8zm-.01 0l-.284.694a.8.8 0 0 0 .284.056zm-.67-.24h-.75c0 .33.216.621.532.718zm-4-.02l.218.718a.75.75 0 0 0 .532-.718zm-.67.24v.75a.8.8 0 0 0 .284-.056zm-.01 0v-.75a.8.8 0 0 0-.284.056zm-.64.3l-.53.53a.75.75 0 0 0 .878.134zM5.87 8.66l.664.348A.75.75 0 0 0 6.4 8.13zm-.54 1.32v.75a.75.75 0 0 0 .718-.532zm-.04 4l.718-.218a.75.75 0 0 0-.718-.532zm.55 1.33l.53.53a.75.75 0 0 0 .121-.902zm-1.62 1.62l-.53-.53zm2.83 2.83l.53.53zm1.62-1.62l.348-.664a.75.75 0 0 0-.878.134zm.65.31l-.31.683l.026.011zm.68.24h.75a.75.75 0 0 0-.532-.718zm4 0l-.218-.718a.75.75 0 0 0-.532.718zm1.33-.55l.53-.53a.75.75 0 0 0-.902-.121zm4.45-1.21l.53-.53zm-1.62-1.62l-.664-.348a.75.75 0 0 0 .134.878zm.31-.65l.683.31l.011-.026zm.24-.68v-.75a.75.75 0 0 0-.718.532zm2.29-4v-.75a.75.75 0 0 0-.75.75zm0-.73h-2.29v1.5H21zm-1.573.532a9 9 0 0 0-.263-.746l-1.388.568c.08.195.152.403.216.614zm-.263-.746a8 8 0 0 0-.33-.704l-1.328.696c.1.193.19.382.27.576zm-.464.174l1.62-1.62l-1.06-1.06l-1.62 1.62zm1.62-1.62a2.754 2.754 0 0 0 0-3.89l-1.06 1.06a1.254 1.254 0 0 1 0 1.77zm0-3.89a2.754 2.754 0 0 0-3.89 0l1.06 1.06a1.254 1.254 0 0 1 1.77 0zm-3.89 0l-1.62 1.62l1.06 1.06l1.62-1.62zm-.742 1.486a8 8 0 0 0-.704-.33l-.568 1.388c.194.08.383.17.576.27zm-.988.364V4.8h-.01v1.5h.01zm.274-.694a8 8 0 0 0-.736-.264l-.436 1.436c.204.062.402.134.604.216zm-.204.454V3h-1.5v2.31zm0-2.31A2.756 2.756 0 0 0 12.02.25v1.5c.686 0 1.25.564 1.25 1.25zM12.02.25A2.756 2.756 0 0 0 9.27 3h1.5c0-.686.564-1.25 1.25-1.25zM9.27 3v2.29h1.5V3zm.532 1.572a8 8 0 0 0-.736.264l.568 1.388c.202-.082.4-.154.604-.216zm-.452.958v-.75h-.01v1.5h.01zm-.294-.694c-.246.1-.477.21-.704.33l.696 1.328c.193-.1.382-.19.576-.27zm.174.464L7.61 3.68L6.55 4.74l1.62 1.62zM7.61 3.68a2.754 2.754 0 0 0-3.89 0l1.06 1.06a1.254 1.254 0 0 1 1.77 0zm-3.89 0a2.754 2.754 0 0 0 0 3.89l1.06-1.06a1.254 1.254 0 0 1 0-1.77zm0 3.89l1.62 1.62L6.4 8.13L4.78 6.51zm1.486.742c-.12.227-.23.458-.33.704l1.388.568c.08-.194.17-.383.27-.576zm-.33.704c-.1.245-.188.497-.264.746l1.436.436c.064-.211.136-.419.216-.614zm.454.214H3v1.5h2.33zM3 9.23a2.756 2.756 0 0 0-2.75 2.75h1.5c0-.686.564-1.25 1.25-1.25zM.25 11.98A2.756 2.756 0 0 0 3 14.73v-1.5c-.686 0-1.25-.564-1.25-1.25zM3 14.73h2.29v-1.5H3zm1.572-.532c.076.249.164.501.264.746l1.388-.568a7 7 0 0 1-.216-.614zm.264.746c.097.237.21.49.353.738l1.302-.744a5 5 0 0 1-.267-.562zm.474-.164L3.69 16.4l1.06 1.06l1.62-1.62zM3.69 16.4a2.754 2.754 0 0 0 0 3.89l1.06-1.06a1.254 1.254 0 0 1 0-1.77zm0 3.89a2.754 2.754 0 0 0 3.89 0l-1.06-1.06a1.254 1.254 0 0 1-1.77 0zm3.89 0l1.62-1.62l-1.06-1.06l-1.62 1.62zm.742-1.486c.232.122.471.23.688.329l.62-1.366a12 12 0 0 1-.612-.291zm.714.34c.245.1.497.188.746.264l.436-1.436a7 7 0 0 1-.614-.216zm.214-.454v2.29h1.5v-2.29zm0 2.29A2.756 2.756 0 0 0 12 23.73v-1.5c-.686 0-1.25-.564-1.25-1.25zM12 23.73a2.756 2.756 0 0 0 2.75-2.75h-1.5c0 .686-.564 1.25-1.25 1.25zm2.75-2.75v-2.29h-1.5v2.29zm-.532-1.573c.249-.075.501-.163.746-.263l-.568-1.388c-.195.08-.403.152-.614.216zm.746-.263c.237-.097.49-.21.738-.353l-.744-1.302a5 5 0 0 1-.562.267zm-.164-.474l1.62 1.62l1.06-1.06l-1.62-1.62zm1.62 1.62a2.754 2.754 0 0 0 3.89 0l-1.06-1.06a1.254 1.254 0 0 1-1.77 0zm3.89 0a2.754 2.754 0 0 0 0-3.89l-1.06 1.06a1.254 1.254 0 0 1 0 1.77zm0-3.89l-1.62-1.62l-1.06 1.06l1.62 1.62zm-1.486-.742c.122-.232.23-.471.329-.688l-1.366-.62a12 12 0 0 1-.291.612zm.34-.714c.1-.245.188-.497.263-.746l-1.434-.436a7 7 0 0 1-.217.614zm-.454-.214H21v-1.5h-2.29zm2.29 0a2.756 2.756 0 0 0 2.75-2.75h-1.5c0 .686-.564 1.25-1.25 1.25zm2.75-2.75A2.756 2.756 0 0 0 21 9.23v1.5c.686 0 1.25.564 1.25 1.25zm-3.5-2V10h1.5v-.02zm-5 2.02A3.25 3.25 0 0 1 12 15.25v1.5A4.75 4.75 0 0 0 16.75 12zM12 15.25A3.25 3.25 0 0 1 8.75 12h-1.5A4.75 4.75 0 0 0 12 16.75zM8.75 12A3.25 3.25 0 0 1 12 8.75v-1.5A4.75 4.75 0 0 0 7.25 12zM12 8.75A3.25 3.25 0 0 1 15.25 12h1.5A4.75 4.75 0 0 0 12 7.25z" />
      </g>
      <defs>
        <clipPath id="SVGHcSWxdhd">
          <path fill="#fff" d="M0 0h24v24H0z" />
        </clipPath>
      </defs>
    </g>
  </svg>
);

export const menuItems = [
  { id: "home", label: "الرئيسية", icon: <HomeIcon />, key: "/", href: "/" },
  {
    id: "members",
    label: "اللاعبين",
    icon: <UsersIcon />,
    href: "/members",
    key: "/members",
  },
  {
    id: "packages",
    key: "/packages",
    label: "الاشتراكات",
    icon: <PackageIcon />,
    href: "/packages",
  },
  {
    id: "workouts",
    label: "مناهج التدريب",
    key: "/workouts",
    icon: <WorkoutIcon />,
    href: "/workouts",
  },
  {
    id: "analysis",
    label: "التقارير",
    key: "/analysis",
    icon: <CahrtIcon />,
    href: "/analysis",
  },
  {
    id: "settings",
    key: "/settings",
    label: "الإعدادات",
    icon: <SettingsIcon />,
    href: "/settings",
  },
];

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeItem, setActiveItem] = useState(null);
  const { toggleTheme, isDarkMode, sidebarCollapsed } = useTheme();
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);

  const handleLogout = () => {
    setLogoutConfirmOpen(true);
  };

  const handleLogoutConfirm = async () => {
    setLogoutLoading(true);
    try {
      const res = await Logout();
      if (res.success) {
        message.success("تم تسجيل الخروج بنجاح.");
        router.replace("/login");
      } else {
        message.error(res.error || "حدث خطأ أثناء تسجيل الخروج");
      }
    } catch (err) {
      console.error("Logout error:", err);
      message.error("حدث خطأ في الاتصال بالخادم");
    } finally {
      setLogoutLoading(false);
      setLogoutConfirmOpen(false);
    }
  };

  const [gymInfo, setGymInfo] = useState({
    name: "الخشن",
    managerName: "الكابتن محمود",
    logoUrl: "/images/logo1.png",
  });

  useEffect(() => {
    const loadGymInfo = () => {
      const saved = localStorage.getItem("gym-settings");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setGymInfo({
            name: parsed.name || "الخشن",
            managerName: parsed.managerName || "الكابتن محمود",
            logoUrl: parsed.logoUrl || "/images/logo1.png",
          });
        } catch (e) {
          console.error(e);
        }
      }
    };

    loadGymInfo();
    window.addEventListener("gymSettingsUpdated", loadGymInfo);
    return () => {
      window.removeEventListener("gymSettingsUpdated", loadGymInfo);
    };
  }, []);

  useEffect(() => {
    const currentPath = window.location.pathname;
    const activeItem = menuItems.find((item) => item.href === currentPath);
    setActiveItem(activeItem ? activeItem.id : null);
  }, []);

  return (
    <aside
      style={{
        background: "var(--bg-glass-bright)",
        backdropFilter: "blur(28px)",
        WebkitBackdropFilter: "blur(28px)",
        border: "1px solid var(--border-color)",
        boxShadow: "var(--shadow-main), inset 0 1px 0 rgba(255,255,255,0.03)",
        transition:
          "width 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s ease",
      }}
      className={`
        fixed top-4 bottom-4 right-4 z-50 rounded-4xl
        flex flex-col hidden lg:flex
        ${sidebarCollapsed ? "w-[88px]" : "w-[268px]"}
      `}
    >
      {/* ── Brand ── */}
      <div className="p-5 pb-0">
        <div
          className={`flex items-center gap-3 mb-6 ${sidebarCollapsed ? "justify-center" : ""}`}
        >
          <div
            style={{
              background:
                "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)",
              // boxShadow: "0 0 24px rgba(99, 102, 241, 0.4)",
            }}
            className="w-10 h-10 border border-[var(--accent-violet)] rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0"
          >
            {gymInfo.logoUrl ? (
              <img
                src={gymInfo.logoUrl}
                alt="Logo"
                className="w-full h-full object-cover"
              />
            ) : (
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M6.5 5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 7.5 5h-1zm10 0a1.5 1.5 0 0 0-1.5 1.5v11a1.5 1.5 0 0 0 1.5 1.5h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 17.5 5h-1zM9 11h6v2H9v-2z" />
              </svg>
            )}
          </div>
          {!sidebarCollapsed && (
            <div className="animate-fadeIn">
              <h2
                style={{ color: "var(--text-primary)" }}
                className="font-extrabold text-[15px] leading-tight truncate max-w-[140px]"
              >
                {gymInfo.name}
              </h2>
              <span
                style={{
                  background:
                    "linear-gradient(90deg, var(--accent-violet-light), var(--accent-violet))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
                className="text-[11px] font-semibold tracking-wide"
              >
                إدارة المشتركين
              </span>
            </div>
          )}
        </div>

        {/* ── Divider ── */}
        <div
          style={{ height: "1px", background: "var(--border-color)" }}
          className="mb-4"
        />
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 px-3 overflow-y-auto">
        {!sidebarCollapsed && (
          <p
            style={{ color: "var(--text-muted)" }}
            className="text-[10px] font-bold uppercase tracking-widest px-3 mb-3 animate-fadeIn"
          >
            القائمة الرئيسية
          </p>
        )}
        <div className="flex flex-col gap-1">
          {menuItems.map((item) => {
            // const isActive = activeItem === item.id;
            const isActive =
              item.key === "/"
                ? pathname === "/"
                : pathname.startsWith(item.key);
            const linkContent = (
              <Link
                href={item.href}
                key={item.id}
                onClick={() => setActiveItem(item.id)}
                style={
                  isActive
                    ? {
                        background:
                          "linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(99, 102, 241, 0.05) 100%)",
                        // border: "0.5px solid var(--border-bright)",
                        color: "var(--accent-violet-light)",
                        // boxShadow: "0 2px 16px rgba(99, 102, 241, 0.1)",
                      }
                    : {
                        background: "transparent",
                        // border: "0.5px solid transparent",
                        color: "var(--text-secondary)",
                        cursor: "pointer",
                      }
                }
                className={`nav-item w-full flex items-center gap-3 py-3 rounded-[18px] text-sm font-semibold transition-all duration-200 ${
                  sidebarCollapsed ? "justify-center px-0" : "px-4 text-right"
                }`}
              >
                <span
                  style={{
                    color: isActive
                      ? "var(--accent-violet-light)"
                      : "var(--text-muted)",
                  }}
                  className="flex-shrink-0"
                >
                  {item.icon}
                </span>
                {!sidebarCollapsed && (
                  <span className="flex-1 text-[17px] text-right animate-fadeIn truncate">
                    {item.label}
                  </span>
                )}
                {/* {isActive && !sidebarCollapsed && (
                  <span
                    style={{ background: "var(--accent-violet)", boxShadow: "0 0 8px rgba(124,58,237,0.6)" }}
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  />
                )} */}
              </Link>
            );

            if (sidebarCollapsed) {
              return (
                <Tooltip key={item.id} title={item.label} placement="left">
                  {linkContent}
                </Tooltip>
              );
            }

            return linkContent;
          })}
        </div>
      </nav>

      {/* ── Sidebar Footer ── */}
      <div className="px-4 pb-4">
        {/* ── Theme Toggle & Logout ── */}
        <div className="mb-3">
          {sidebarCollapsed ? (
            <div className="flex flex-col gap-2 w-full">
              <Tooltip title="تبديل المظهر" placement="left">
                <button
                  onClick={toggleTheme}
                  style={{
                    background: "rgba(139, 92, 246, 0.06)",
                    border: "1px solid var(--border-color)",
                    color: "var(--text-secondary)",
                    borderRadius: "14px",
                    width: "100%",
                    padding: "10px 0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                  className="hover:bg-white/5 active:scale-98"
                >
                  <span
                    style={{ color: "var(--accent-violet-light)" }}
                    className="flex items-center"
                  >
                    {isDarkMode ? <SunIcon /> : <MoonIcon />}
                  </span>
                </button>
              </Tooltip>
              <Tooltip title="تسجيل الخروج" placement="left">
                <button
                  onClick={handleLogout}
                  style={{
                    background: "rgba(239, 68, 68, 0.06)",
                    border: "1px solid rgba(239, 68, 68, 0.15)",
                    color: "rgba(239, 68, 68, 0.8)",
                    borderRadius: "14px",
                    width: "100%",
                    padding: "10px 0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                  className="hover:bg-red-500/5 active:scale-98"
                >
                  <span className="flex items-center">
                    <LogoutIcon />
                  </span>
                </button>
              </Tooltip>
            </div>
          ) : (
            <div className="flex gap-2 w-full">
              <button
                onClick={toggleTheme}
                style={{
                  background: "rgba(139, 92, 246, 0.06)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-secondary)",
                  borderRadius: "14px",
                  flex: 1,
                  padding: "10px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                className="hover:bg-white/5 active:scale-98"
              >
                <span className="text-[13px] font-bold">
                  المظهر {isDarkMode ? "المضيء" : "المظلم"}
                </span>
                <span
                  style={{ color: "var(--accent-violet-light)" }}
                  className="flex items-center"
                >
                  {isDarkMode ? <SunIcon /> : <MoonIcon />}
                </span>
              </button>
              <button
                onClick={handleLogout}
                style={{
                  background: "rgba(239, 68, 68, 0.06)",
                  border: "1px solid rgba(239, 68, 68, 0.15)",
                  color: "rgba(239, 68, 68, 0.8)",
                  borderRadius: "14px",
                  padding: "10px 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                className="hover:bg-red-500/5 active:scale-98"
                title="تسجيل الخروج"
              >
                <span className="flex items-center">
                  <LogoutIcon />
                </span>
              </button>
            </div>
          )}
        </div>

        {/* ── Divider ── */}
        <div
          style={{ height: "1px", background: "var(--border-color)" }}
          className="mb-3"
        />

        {/* ── User Profile ── */}
        <div
          className={`flex items-center gap-3 ${sidebarCollapsed ? "justify-center" : ""}`}
        >
          {sidebarCollapsed ? (
            <Tooltip
              title={`${gymInfo.managerName} - مدير الصالة`}
              placement="left"
            >
              <Avatar
                src={gymInfo.logoUrl}
                size="sm"
                style={{
                  background:
                    "linear-gradient(135deg, var(--accent-violet), var(--accent-violet-light))",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "11px",
                  flexShrink: 0,
                  border: "2px solid var(--border-bright)",
                }}
              >
                {gymInfo.managerName
                  ? gymInfo.managerName
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .substring(0, 2)
                  : "ك م"}
              </Avatar>
            </Tooltip>
          ) : (
            <>
              <Avatar
                src={gymInfo.logoUrl}
                size="sm"
                style={{
                  background:
                    "linear-gradient(135deg, var(--accent-violet), var(--accent-violet-light))",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "11px",
                  flexShrink: 0,
                  border: "2px solid var(--border-bright)",
                }}
              >
                {gymInfo.managerName
                  ? gymInfo.managerName
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .substring(0, 2)
                  : "ك م"}
              </Avatar>
              <div className="flex-1 min-w-0 animate-fadeIn">
                <h4
                  style={{ color: "var(--text-primary)" }}
                  className="font-bold text-[15px] truncate"
                >
                  {gymInfo.managerName}
                </h4>
                <p
                  style={{ color: "var(--text-muted)" }}
                  className="text-[13px] truncate"
                >
                  مدير الصالة
                </p>
              </div>
            </>
          )}
        </div>

        {/* ── بصمة النظام (System Identity) ── */}
        {!sidebarCollapsed && (
          <div className="text-center mt-4 opacity-40 hover:opacity-85 transition-opacity duration-200 select-none">
            <span
              style={{ color: "var(--text-muted)" }}
              className="text-[10px] font-bold tracking-wide"
            >
              نظام الخشن © 2026
            </span>
          </div>
        )}
      </div>

      <ConfirmModal
        open={logoutConfirmOpen}
        onClose={() => setLogoutConfirmOpen(false)}
        onConfirm={handleLogoutConfirm}
        title="تسجيل الخروج"
        description="هل أنت متأكد من تسجيل الخروج؟"
        confirmText="تسجيل الخروج"
        cancelText="إلغاء"
        loading={logoutLoading}
      />
    </aside>
  );
}
