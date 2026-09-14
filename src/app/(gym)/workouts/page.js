"use client";

import { useState, useMemo, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  getWorkoutPlans,
  createWorkoutPlan,
  updateWorkoutPlan,
  deleteWorkoutPlan,
  getGymAndMembers,
  sendWorkoutWhatsApp,
} from "./action";
import { getBranches } from "@/app/(gym)/branches/action";
import WorkoutForm from "./WorkoutForm";
import ConfirmModal from "@/components/ConfirmModal";
import { message, Tooltip } from "antd";
import WorkoutsLoading from "@/components/loadingpages/workouts";
import WorkoutFormLoading from "@/components/loadingpages/workoutform";
import PrintModalVew from "./printModalVew";
import Link from "next/link";

// import NewPrintModalVew from "./newPrintModal";

// ─── Icons ───────────────────────────────────────────────────────────────────
const SearchIcon = () => (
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
      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
    />
  </svg>
);

const SendICon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M23.997 2.486a1.94 1.94 0 0 0-.5-1.311a2.56 2.56 0 0 0-2.003-.24q-1.833.405-3.613 1c-.61.18-1.211.391-1.802.621c-.88.33-1.742.711-2.612 1.091A49 49 0 0 0 8.782 6a26.6 26.6 0 0 0-4.284 3.003l-3.433 3.073l-.791.79a1.7 1.7 0 0 0-.25.34a.4.4 0 0 0 0 .271a.68.68 0 0 0 .4.5c.387.132.792.2 1.201.2c.44 0 1.221 0 1.892.1c.34-.01.678.038 1 .14l.191 2.233c.06.64.09 1.141.09 1.612c0 .75-.1 2.052-.1 3.073a.34.34 0 1 0 .68 0c0-1.001.13-2.323.14-3.073c0-.49 0-1.001-.07-1.672c-.07-.67-.07-1.511-.15-2.002s-.09-.76-1.34-1c-.741-.091-1.762-.141-2.313-.171l-.55-.08l.58-.57l3.453-3.004a24.8 24.8 0 0 1 4.144-2.912a50 50 0 0 1 4.595-2.183c.85-.36 1.712-.71 2.572-1a32 32 0 0 1 5.646-1.522c.9.39.77.73.75 1a7.2 7.2 0 0 1-.27 1.492l-1.29 4.365c-.261.87-.541 1.681-.832 2.472c-.71 1.912-1.491 3.704-2.212 5.776q-.254.706-.6 1.371c-.37.7-.791 1.371-1.182 2.002q-.165.306-.38.58l-.1.12l-.06-.09l-1.001-1.571a25 25 0 0 0-1.582-1.952a21 21 0 0 0-1.791-1.782c-.43-.36-1.642-1.36-2.002-.64c-.1.13-.21.38-.27.45L8.09 17.441l-1.18 2.092c-.421.73-.922 1.421-1.372 2.152c-.19.32-.38.65-.54 1.001a.3.3 0 0 0 .14.4s.28.23.69-.08s.53-.39.76-.57c.231-.18.762-.55 1.132-.811c.37-.26.67-.45 1.001-.68l1.521-1.062c.801-.57 1.572-1.16 2.323-1.791l.17.19a27 27 0 0 1 1.491 1.912l.901 1.541q.139.256.31.49a.55.55 0 0 0 .45.17c.238-.038.46-.142.642-.3c.284-.275.53-.589.73-.93c.41-.631.861-1.322 1.251-2.002q.405-.719.691-1.492c.74-2.062 1.562-3.834 2.282-5.725c.32-.821.611-1.652.881-2.543l1.301-4.404a8 8 0 0 0 .33-2.513M9.102 19.283q-.519.334-1 .72c-.341.27-.661.55-1.002.851l-.75.77c.39-.59.8-1.16 1.16-1.76l1.242-2.003l1.151-1.651c.05-.06.2-.31.26-.41s.2.13.31.21s.451.41.581.52c.34.31.68.66 1.001 1c-.95.632-1.982 1.142-2.953 1.753"
    />
    <path
      fill="currentColor"
      d="M13.687 9.673c-.53.58-1.001 1.191-1.522 1.822a29 29 0 0 0-1.631 2.202c-.11.16-.21.33-.31.49c-.26.792.11.671.8.08l.09-.14c.56-.71 1.191-1.38 1.782-2.001c.95-1.091 2.002-2.092 3.003-3.083L18.12 6.95a135 135 0 0 0 3.253-3.113C22.996.995 18.582 4.998 16.2 7.17c-.87.83-1.711 1.621-2.512 2.502m-.402-3.062a68 68 0 0 0-4.074 3.003L6.05 12.186c-.2.18-.43.37-.66.56c-.48.6-.41.821.68.34c.16-.11.32-.22.45-.33l3.304-2.362l8.228-5.675c.81-.551 1.592-1.102 2.402-1.632c.19-.67-1.23-.2-2.402.49l-.53.32c-1.422.892-2.853 1.762-4.235 2.713"
    />
  </svg>
);
const PlusIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    width="1.5em"
    height="1.5em"
    // className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 4.5v15m7.5-7.5h-15"
    />
  </svg>
);

const EditIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
      <path d="M20.746.392q-.407.235-.743.562a.3.3 0 0 0-.06.411c.24.321.502-.06 1.003-.24c.852-.331 2.066.832 2.066 1.303a2.25 2.25 0 0 1-.562 1.534c.09 0-2.005-1.584-2.597-2.176a.33.33 0 0 0-.471 0c-.401.411.29.642 2.467 2.748c-.321.471-.402.491-3.962 4.162a3.7 3.7 0 0 0-2.115-2.006A167 167 0 0 1 19 2.88a.3.3 0 0 0-.482-.352c-2.878 3.009-4.492 4.613-4.552 5.115c-.241 2.166-.402 3.168-.09 3.5c.601.651 3.008-.08 3.52-.402a68.5 68.5 0 0 0 6.196-7.02C25.017 1.426 22.37-.47 20.745.393m-3.95 9.397a6.3 6.3 0 0 1-2.006.521c0-1.725.19-2.437.11-2.467s.12-.2.24-.36l.161-.211a12.7 12.7 0 0 0 2.006 2.005q-.241.27-.511.512M5.724 11.433a.86.86 0 0 0-.201-1.173a.795.795 0 0 0-1.003 1.233c.381.432.843.331 1.204-.06M4.55 16.397c.341.421.813.321 1.164-.06a.863.863 0 0 0-.191-1.183a.792.792 0 0 0-.973 1.243m.1 4.613c.352.431.813.33 1.174-.06a.863.863 0 0 0-.2-1.174a.792.792 0 0 0-.973 1.234m-1.464-9.356a.85.85 0 0 0-.231-1.173a.794.794 0 1 0-1.003 1.233c.411.431.873.33 1.234-.06m-1.063 4.713c.35.431.812.33 1.173-.05a.87.87 0 0 0-.2-1.184a.793.793 0 0 0-.973 1.234m.11 4.643c.34.421.812.33 1.163-.06a.863.863 0 0 0-.19-1.183a.792.792 0 0 0-.973 1.243" />
      <path d="M14.759 13.359c-.331 6.247-.371 8.303-.842 8.744a3.3 3.3 0 0 1-1.465.572c-.611.09-.511.06-8.112-.05c-.482 0-2.758.12-3.009-.402c-.42-.802-.38-3.138-.4-4.01q.42.027.842 0a38.7 38.7 0 0 0 7.681.36c1.163-.09 4.322-.24 4.593-.632c.14-.2.13-.36-.09-.491a5.7 5.7 0 0 0-1.635.09c-2.236 0-9.105-.12-11.332.06c-.1 0-.06.572-.17-6.658c0-1.244.16-1.224 0-1.394a.28.28 0 0 0-.351 0c-.27.2-.21.401-.461 10.379a8 8 0 0 0 .38 2.818c.562 1.173 2.728 1.073 4.012 1.073c7.39 0 7.732 0 8.554-.14a3.74 3.74 0 0 0 1.795-.953c.732-.873.591-3.109.742-9.306a.367.367 0 1 0-.732-.06M1.813 9.087a59.5 59.5 0 0 0 9.215-.281a.3.3 0 1 0 0-.592a33 33 0 0 0-4.622-.24c-1.936.06-4.483.4-4.593.41a.351.351 0 1 0 0 .703" />
      <path d="M7.378 12.847c-1.003 0-4.924.06-5.274.13a.301.301 0 0 0-.16.572c.08 0 3.74.451 5.434.441c2.126 0 4.011-.2 5.435-.33a.34.34 0 0 0 0-.672s-4.522-.13-5.435-.14" />
    </g>
  </svg>
);

const CourseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      d="M17.5 13.599a13 13 0 0 0-1-.099a3 3 0 0 0-3 3v1h4.677a1.323 1.323 0 0 0 1.276-1.67L18 10.436M7 20.5h17m-17 3c-1 0-1.75-1.5-1.75-1.5c-.75-1.5-.75-2.5-.75-4v-1l-4-3.25v-.25l1.789-5.009A3 3 0 0 1 5.114 6.5H6.5v3.446a1.554 1.554 0 0 0 2.378 1.318L12.5 9M.5 23.75S2 21 2 17.5m21.85-3.118a400 400 0 0 1-3.612-.439zM11.5 15.9s-1 1.6-2.25 1.6a1.75 1.75 0 0 1-1.75-1.75c0-.966.783-1.746 1.75-1.746c1.25 0 2.25 1.596 2.25 1.596zm6-5.4a2 2 0 1 1 0-4a2 2 0 0 1 0 4Zm-10.4-6s-1.6-1-1.6-2.25a1.747 1.747 0 1 1 3.496 0C8.996 3.5 7.4 4.5 7.4 4.5z"
    />
  </svg>
);

const TrashIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    width="1.5em"
    height="1.5em"
    // className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
    />
  </svg>
);

const PrintIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
      <path d="M11.519 20.154c-.52 0-1.12-.1-1.76-.15c-.4-.01-.77-.01-1.18-.01q-1.038 0-2.06.19a.28.28 0 0 0-.26.32a.29.29 0 0 0 .32.26c.23 0 .87.2 1.7.31q.36 0 .75.06h.77a11 11 0 0 0 1.79-.25a.332.332 0 0 0-.07-.66zm-.95-2.45l-.76-.08h-.77a9.6 9.6 0 0 0-2.19.16a.29.29 0 0 0-.23.34a.3.3 0 0 0 .35.23c.23 0 .93.22 1.78.34q.631.09 1.27.09a3.6 3.6 0 0 0 2.3-.58a.33.33 0 0 0 0-.47c-.33-.34.07.14-1.75-.03m6.549-6.229a.294.294 0 0 0 .21-.55a2.17 2.17 0 0 0-2.26.22a1.42 1.42 0 0 0-.2 1.8a1.81 1.81 0 0 0 1.67.8a1.33 1.33 0 0 0 1.3-1.2a.34.34 0 1 0-.66-.12a.54.54 0 0 1-.49.39a.79.79 0 0 1-.83-.4c-.18-.31-.13-.54.08-.69a1.53 1.53 0 0 1 1.18-.25" />
      <path d="M19.067 5.686c.64.06 1.22.11 1.74.18c2.48.3 1.9.33 2 1a24 24 0 0 1 0 4.069a9.8 9.8 0 0 1-.56 3.19a8.6 8.6 0 0 1-1.17 1.45q-.444.428-.93.809q.1-.691.08-1.39v-1.75q.099-1.274 0-2.55a2.17 2.17 0 0 0-.46-1.139a.3.3 0 0 0 .22-.08c.3-.15.59-.25.87-.41q.18-.105.34-.24t.29-.3q.335-.402.57-.87a.34.34 0 0 0-.53-.41c-.22.19-.49.31-.76.5a4 4 0 0 0-.49.39q-.378.417-.68.89a1.9 1.9 0 0 1-1.08.09a70 70 0 0 0-8.359-.34c-1.92 0-3.88.13-5.569.33a17.6 17.6 0 0 0-3.5.74c.32-.44.83-1 1.37-1.67c.36-.42.73-.85 1.08-1.23a3.9 3.9 0 0 1 1.16-1c.71-.19.87-.49.35-.92a3 3 0 0 0-.61 0a3.2 3.2 0 0 0-1.24.69a7 7 0 0 0-.89.91q-.365.432-.68.9Q.93 8.622.41 9.815s-.36 1.44-.36 1.48a10.8 10.8 0 0 0 .13 3q.096 1.094 0 2.189a1.74 1.74 0 0 0 .32 1.12a1.77 1.77 0 0 0 1.53.51h1a.3.3 0 0 0 0-.59h-1c-.75 0-1-.19-1.12-.58c-.13-.65.14-1.63 0-2.74a11 11 0 0 1-.08-2.34a2.6 2.6 0 0 1 .19-.8c0-.09.09-.18.17-.2a28.5 28.5 0 0 1 7.19-.869c3.22-.11 6.638-.07 8.788.06c.75 0 1.34.09 1.71.15l.25.05c.18.275.268.601.25.93q.058 1.044 0 2.09v1.75c0 .999 0 1.579-.32 1.919a4.3 4.3 0 0 1-1.89.77a.33.33 0 0 0-.23.41a.33.33 0 0 0 .41.23a9 9 0 0 0 4.18-2.18a9 9 0 0 0 1.46-1.57a7.3 7.3 0 0 0 .8-2.71q.176-1.328.2-2.669c.044-.974-.02-1.95-.19-2.91a1.36 1.36 0 0 0-.59-1a6 6 0 0 0-1.77-.29c-.61-.03-1.35-.03-2.16-.03c-.83.14-.75.39-.21.69" />
      <path d="M18.487.996a.7.7 0 0 0-.41-.47a14 14 0 0 0-3-.34c-2.09-.07-4.779-.08-6.688-.02q-1.11.022-2.21.17c-.47.1-.56.44-.55.56l.46 4.1l.07.7l.07.59c-.35 0-.72-.07-.79.28s3.45.53 5.21.62c2.599.12 5.568.1 6.448-.35a1.2 1.2 0 0 0 .45-.56a7 7 0 0 0 .26-.7l.18-.58q.306-1.096.48-2.22a4.6 4.6 0 0 0 .02-1.78m-1.71 4.36c-.09.29-.33.56-.27.66c-1.4.61-6.739.45-8.938.36h-.66l-.39-5.14q.35-.08.71-.11c1.47 0 4.09 0 6.359.13c1.73.08 3.25.15 3.85.27v.06a16 16 0 0 1-.66 3.77m-1.98 11.148a19 19 0 0 1-.43 3.49a3.07 3.07 0 0 1-1.18 2.15a4 4 0 0 1-1.3.35c-.74.09-1.48.07-2.27.17c-.662.1-1.337.1-2 0c-1-.14-2.359.08-3.479-.15a2.4 2.4 0 0 1-1-.43c.1-.14.31-.33.34-.41c.33-.71.72-1.38 1.07-2.08c.15-.31.3-.62.43-.94c.304-.676.487-1.4.54-2.14c-.29-.41-.55-.55-.72 0c-.18.73-.41 1.65-.5 1.84l-1.65 2.9a3.7 3.7 0 0 0-.49.81a.67.67 0 0 0 .18.63c.426.43.968.73 1.56.86c1.13.27 2.5.07 3.56.23a8 8 0 0 0 1.14.09q.578-.01 1.15-.1c.94-.14 1.809-.12 2.669-.31c.423-.1.83-.26 1.21-.47a3.33 3.33 0 0 0 1.4-2.1c.346-1.45.503-2.94.47-4.43c0-.64-.51-.47-.7.04" />
      <path d="M16.987 14.694a9 9 0 0 0-1 .05c-.48.05-1 .13-1.41.18q-.972.103-1.949.07c-.77 0-1.55-.08-2.32-.12s-1.61-.07-2.39-.06l-3.029.18h-1c-.09 0-.57-.1-.76.14a.31.31 0 0 0 .24.47q.26.015.52 0l4 .21c.65 0 1.32.07 2 .1s1.36.07 2 .07a14 14 0 0 0 2.769-.28l1.38-.29q.435-.08.88-.11a.34.34 0 0 0 0-.67z" />
    </g>
  </svg>
);

const getPlanProgress = (createdAt) => {
  if (!createdAt) return 0;
  const createdDate = new Date(createdAt);
  const now = new Date();
  const diffTime = now - createdDate;
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  if (diffDays <= 0) return 0;
  const progress = (diffDays / 35) * 100;
  return Math.min(Math.max(progress, 0), 100);
};

const getPlanDaysPassed = (createdAt) => {
  if (!createdAt) return 0;
  const createdDate = new Date(createdAt);
  const now = new Date();
  const diffTime = now - createdDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return Math.min(Math.max(diffDays, 0), 35);
};

export default function WorkoutsPage() {
  const [plans, setPlans] = useState([]);
  const [members, setMembers] = useState([]);
  const [branches, setBranches] = useState([]);
  const [gym, setGym] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedBranch, setSelectedBranch] = useState("ALL");
  const [currentUser, setCurrentUser] = useState(null);

  const [search, setSearch] = useState("");
  const [view, setView] = useState("list"); // "list" | "form"
  const [planToEdit, setPlanToEdit] = useState(null);

  // Delete Confirm State
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [planToDelete, setPlanToDelete] = useState(null);

  // Print & Customizer Modal State
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [customizerPlan, setCustomizerPlan] = useState(null);

  // Customizer options
  const [themeColor, setThemeColor] = useState("#7c3aed"); // Violet default
  const [coverType, setCoverType] = useState("image"); // "image" | "gradient" | "logo"
  const [showQrCode, setShowQrCode] = useState(true);
  const [showWeightsColumn, setShowWeightsColumn] = useState(false);
  const [showCoachInfo, setShowCoachInfo] = useState(true);
  const [showNotes, setShowNotes] = useState(true);

  const [mounted, setMounted] = useState(false);
  const [branchReady, setBranchReady] = useState(false);
  const [initialMemberId, setInitialMemberId] = useState(null);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("create") === "true") {
        setView("form");
        setPlanToEdit(null);
        if (params.get("memberId")) {
          setInitialMemberId(params.get("memberId"));
        }
      }

      const savedBranch = localStorage.getItem("selected-branch-id");
      if (savedBranch && savedBranch !== "0") {
        setSelectedBranch(savedBranch);
      } else {
        setSelectedBranch("ALL");
      }
    }
    setBranchReady(true);

    const handleBranchChange = (e) => {
      const bId = e.detail?.branchId;
      setSelectedBranch(bId === 0 || bId === "0" ? "ALL" : bId);
    };

    window.addEventListener("gymBranchChanged", handleBranchChange);
    return () => {
      window.removeEventListener("gymBranchChanged", handleBranchChange);
    };
  }, []);

  // Get active plans based on client search & branch selection
  useEffect(() => {
    if (!branchReady) return;
    loadData();
  }, [search, selectedBranch, branchReady]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [resGym, resPlans, resBranches] = await Promise.all([
        getGymAndMembers(selectedBranch),
        getWorkoutPlans(search, selectedBranch),
        getBranches(),
      ]);
      if (resGym?.success) {
        setMembers(resGym.members);
        setGym(resGym.gym);
        if (resGym.currentUser) {
          setCurrentUser(resGym.currentUser);
        }
      }
      if (resBranches?.success && resBranches.branches) {
        setBranches(resBranches.branches);
      }
      if (resPlans?.success) {
        setPlans(resPlans.plans);
        if (resPlans.currentUser) {
          setCurrentUser(resPlans.currentUser);
        }
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ أثناء تحميل البيانات");
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlan = async (data) => {
    setLoading(true);
    try {
      if (planToEdit) {
        // Edit mode
        const res = await updateWorkoutPlan(planToEdit.id, data);
        if (res.success) {
          message.success("تم تحديث المنهج التدريبي بنجاح");
          setPlanToEdit(null);
          await loadData();
          setView("list");
        } else {
          message.error(res.error || "حدث خطأ أثناء تعديل المنهج");
          setLoading(false);
        }
      } else {
        // Add mode
        const res = await createWorkoutPlan(data);
        if (res.success) {
          message.success("تم إضافة المنهج التدريبي بنجاح");
          await loadData();
          setView("list");
        } else {
          message.error(res.error || "حدث خطأ أثناء إضافة المنهج");
          setLoading(false);
        }
      }
    } catch (e) {
      console.error(e);
      message.error("حدث خطأ أثناء الحفظ");
      setLoading(false);
    }
  };

  const handleEditClick = (plan) => {
    setPlanToEdit(plan);
    setView("form");
  };

  const handleDeleteClick = (plan) => {
    setPlanToDelete(plan);
    setDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (planToDelete) {
      try {
        setLoading(true);
        const res = await deleteWorkoutPlan(planToDelete.id);
        if (res.success) {
          message.success("تم حذف المنهج التدريبي بنجاح");
          setPlanToDelete(null);
          setDeleteOpen(false);
          await loadData();
        } else {
          message.error(res.error || "حدث خطأ أثناء الحذف");
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        message.error("حدث خطأ أثناء الحذف");
        setLoading(false);
      }
    }
  };

  // Open customizer modal
  const handleOpenCustomizer = (plan) => {
    setCustomizerPlan(plan);
    setCustomizerOpen(true);
  };

  const handleSendWhatsApp = async (plan) => {
    const hide = message.loading("جاري إرسال رابط الكورس عبر الواتساب...", 0);
    try {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      const res = await sendWorkoutWhatsApp(
        plan.member.phone,
        plan.member.name,
        plan.id,
        origin
      );
      hide();
      if (res.success) {
        message.success("تم إرسال رابط الكورس بنجاح عبر الواتساب");
      } else {
        message.error(res.error || "فشل إرسال الرسالة عبر الواتساب");
      }
    } catch (err) {
      hide();
      console.error(err);
      message.error("حدث خطأ أثناء محاولة إرسال الرسالة");
    }
  };

  if (loading) {
    const isCreateInUrl =
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("create") === "true";
    if (view === "form" || isCreateInUrl) {
      return <WorkoutFormLoading />;
    }
    return <WorkoutsLoading />;
  }

  if (view === "form") {
    return (
      <WorkoutForm
        onCancel={() => {
          setView("list");
          setPlanToEdit(null);
          setInitialMemberId(null);
          // Optional: clear URL params
          if (typeof window !== "undefined") {
            window.history.replaceState(null, "", "/workouts");
          }
        }}
        onSave={handleSavePlan}
        planToEdit={planToEdit}
        members={members}
        initialMemberId={initialMemberId}
        selectedBranch={selectedBranch}
      />
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto pb-16">
      <div className="flex flex-col gap-7">
        {/* ── Page Header ─────────────────────────────────────────────── */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1
              style={{ color: "var(--text-primary)" }}
              className="text-2xl font-black"
            >
              مناهج التدريب للّاعبين
            </h1>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="text-sm mt-0.5"
            >
              إجمالي {plans.length} كورسات تدريبية نشطة وموثقة في الصالة
              الرياضية
            </p>
          </div>

          <button
            onClick={() => {
              setPlanToEdit(null);
              setView("form");
            }}
            style={{
              background: "var(--accent-violet)",

              border: "none",
              padding: "10px 20px",
              borderRadius: "14px",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            className="text-[var(--accent-text-solid)]"
          >
            <PlusIcon />
            إنشاء منهاج جديد
          </button>
        </div>

        {/* ── Filters Row ──────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span
              style={{
                color: "var(--text-muted)",
                position: "absolute",
                top: "50%",
                right: "14px",
                transform: "translateY(-50%)",
                pointerEvents: "none",
              }}
            >
              <SearchIcon />
            </span>
            <input
              type="text"
              placeholder="البحث باسم اللاعب، عنوان الكورس..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                color: "var(--text-primary)",
                width: "100%",
                padding: "11px 42px 11px 16px",
                borderRadius: "14px",
                fontSize: "13px",
                outline: "none",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) =>
                (e.target.style.borderColor = "var(--border-bright)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "var(--border-color)")
              }
            />
          </div>
        </div>

        {/* ── Plans Grid List ────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-x-6 gap-y-12">
          {plans.length === 0 ? (
            <div
              style={{
                gridColumn: "1 / -1",
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                borderRadius: "22px",
                minHeight: "450px",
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
                  marginTop: "30px",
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
                    fontSize: "22px",
                    fontWeight: "900",
                    margin: 0,
                  }}
                >
                  لا توجد مناهج تدريبية تطابق بحثك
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
          ) : (
            plans.map((plan) => (
              <div
                key={plan.id}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "28px",
                  borderTopRightRadius: "0px", // Folders tab shape
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between", // Distribute content evenly
                  position: "relative",
                  marginTop: "36px", // Space for the tab
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)",
                  height: "90%", // Stretch to fill row height
                }}
                className="transition-all duration-300 hover:shadow-lg group"
              >
                {/* Folder Tab for Actions */}
                <div
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-color)",
                    borderBottom: "none",
                    borderTopLeftRadius: "16px",
                    borderTopRightRadius: "28px",
                    height: "44px",
                    position: "absolute",
                    top: "-43px",
                    right: "-1px",
                    padding: "0 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    zIndex: 2,
                  }}
                  className="mr-[.4px]"
                >
                  {/* Action: Print */}
                  <Tooltip title="تصميم وطباعة المنهاج" arrow>
                    <button
                      onClick={() => handleOpenCustomizer(plan)}
                      style={{
                        background: "rgba(255, 255, 255, 0.03)",
                      }}
                      className="w-8 h-8 rounded-lg flex border border-[var(--border-color)]  hover:border-[var(--accent-violet)]  items-center justify-center text-[var(--text-muted)]  hover:text-[var(--accent-violet)] transition-all cursor-pointer"
                    >
                      <PrintIcon />
                    </button>
                  </Tooltip>
                  <Tooltip title="عرض  المنهاج التفاعلي" arrow>
                    <Link
                      href={`/view/${plan.id}`}
                      target="_blank"
                      style={{
                        background: "rgba(255, 255, 255, 0.03)",
                      }}
                      className="w-8 h-8 rounded-lg flex border border-[var(--border-color)]  hover:border-[var(--accent-violet)]  items-center justify-center text-[var(--text-muted)]  hover:text-[var(--accent-violet)] transition-all cursor-pointer"
                    >
                      <CourseIcon />
                    </Link>
                  </Tooltip>

                  {/* Action: Edit */}
                  <Tooltip title="تعديل المنهاج" arrow>
                    <button
                      onClick={() => handleEditClick(plan)}
                      style={{
                        background: "rgba(255, 255, 255, 0.03)",
                        // border: "1px solid var(--border-color)",
                      }}
                      className="w-8 h-8 rounded-lg flex border border-[var(--border-color)]  hover:border-[var(--accent-violet)]  items-center justify-center text-[var(--text-muted)]  hover:text-[var(--accent-violet)] transition-all cursor-pointer"
                    >
                      <EditIcon />
                    </button>
                  </Tooltip>
                  <Tooltip title="ارسال رابط الكورس عبر الواتساب" arrow>
                    <button
                      onClick={() => handleSendWhatsApp(plan)}
                      style={{
                        background: "rgba(255, 255, 255, 0.03)",
                        // border: "1px solid var(--border-color)",
                      }}
                      className="w-8 h-8 rounded-lg flex border border-[var(--border-color)]  hover:border-[var(--accent-violet)]  items-center justify-center text-[var(--text-muted)]  hover:text-[var(--accent-violet)] transition-all cursor-pointer"
                    >
                      <SendICon />
                    </button>
                  </Tooltip>

                  {/* Action: Delete */}
                  <Tooltip title="حذف المنهاج" arrow>
                    <button
                      onClick={() => handleDeleteClick(plan)}
                      style={{
                        background: "rgba(255, 255, 255, 0.03)",
                      }}
                      className="w-8 h-8 rounded-lg flex border border-[var(--border-color)]  hover:border-red-500  items-center justify-center text-[var(--text-muted)]  hover:text-red-500  transition-all cursor-pointer"
                    >
                      <TrashIcon />
                    </button>
                  </Tooltip>

                  {/* Fillet curve connecting left of the tab to the card top */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: "-20px",
                      width: "20px",
                      height: "20px",
                      background: "transparent",
                      borderBottomRightRadius: "16px",
                      // borderBottom: "1px solid var(--border-color)",
                      borderRight: "1px solid var(--border-color)",
                      boxShadow: "6px 6px 0 0 var(--bg-card)",
                      zIndex: 1,
                      pointerEvents: "none",
                    }}
                  />

                  {/* Inner shadow overlay or line to mask the border underneath */}
                  <div
                    style={{ background: "var(--bg-card)" }}
                    className="absolute -bottom-[2px] left-0 right-0 h-[3px]"
                  />
                </div>

                {/* Absolute Watermark Gym Art */}
                <div
                  style={{
                    position: "absolute",
                    left: "40px",
                    top: "20px",
                    width: "118px",
                    height: "118px",
                    pointerEvents: "none",
                    zIndex: 0,
                  }}
                  className="opacity-[0.05] dark:opacity-[0.09] transition-all duration-500 group-hover:scale-110 group-hover:opacity-[0.12] dark:group-hover:opacity-[0.16]"
                >
                  <img
                    src="https://3mh43jqkxu.ucarecd.net/6ad0f7b6-6ff6-458a-95be-ef0095ee1aa7/-/preview/1000x1000/"
                    alt="workout-art"
                    className="w-full h-full object-contain dark:invert"
                  />
                </div>

                {/* Upper Body Area (takes remaining space to push footer down) */}
                <div className="flex-1 flex flex-col gap-4">
                  {/* Header: Member Info & Branch */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-[var(--text-secondary)]">
                        هاتف اللاعب: {plan.member?.phone || "غير متوفر"}
                      </span>
                      {branches.length > 1 &&
                        (plan.branch?.name || plan.member?.branch?.name) && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-[var(--accent-violet)]/10 text-[var(--accent-violet)] border border-[var(--accent-violet)]/20 shrink-0">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11"
                              height="11"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                            {plan.branch?.name || plan.member?.branch?.name}
                          </span>
                        )}
                    </div>
                    <h3 className="text-[20px] font-black tracking-tight text-[var(--text-primary)] mt-0.5 leading-tight">
                      {plan.member?.name}
                    </h3>
                  </div>

                  {/* Plan Title & Notes */}
                  <div>
                    <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-wider uppercase block mb-1">
                      المنهاج التدريبي
                    </span>
                    <h4 className="text-[15px] font-extrabold text-[var(--text-primary)] mb-1">
                      {plan.title}
                    </h4>
                    {plan.notes && (
                      <p
                        className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed m-0"
                        style={{
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {plan.notes}
                      </p>
                    )}
                  </div>

                  {/* Dynamic Theme Days Progress Bar (Matches the Sleep segment widget) */}
                  {plan.days && plan.days.length > 0 && (
                    <div
                      style={{
                        background: "var(--accent-violet)",
                        color: "var(--accent-text-solid)",
                        borderRadius: "18px",
                        padding: "12px 16px",
                        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.05)",
                      }}
                      className="flex flex-col relative overflow-hidden mt-auto"
                    >
                      <div className="flex items-center justify-between w-full font-bold text-[11px] uppercase tracking-wider mb-2 opacity-90">
                        <span>أيام التدريب في المنهاج</span>
                        <span className="text-[12px] font-black">
                          {plan.days.length} أيام
                        </span>
                      </div>

                      <div className="grid grid-cols-4 gap-1.5 text-center items-center justify-center">
                        {plan.days.slice(0, 4).map((d, index) => (
                          <div
                            key={d.id || index}
                            style={{ borderColor: "rgba(255, 255, 255, 0.15)" }}
                            className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-black/10 backdrop-blur-sm border"
                          >
                            <span className="text-[9px] font-bold opacity-85 truncate w-full">
                              {d.dayName}
                            </span>
                            <span className="text-[11.5px] font-black mt-0.5 whitespace-nowrap">
                              {d.exercises
                                ? Array.isArray(d.exercises)
                                  ? d.exercises.length
                                  : 0
                                : 0}
                              ت
                            </span>
                          </div>
                        ))}
                      </div>

                      {plan.days.length > 4 && (
                        <div className="text-[10px] font-extrabold text-center mt-2 pt-2 border-t border-white/10 opacity-90">
                          بالإضافة إلى + {plan.days.length - 4} أيام تدريبية
                          أخرى
                        </div>
                      )}

                      {/* Decorative loading bar mimicking the widget bar */}
                      <Tooltip
                        title={`نسبة اكمال المنهاج: ${getPlanDaysPassed(plan.createdAt)} من 35 يوم`}
                        arrow
                      >
                        <div className="w-full h-3 flex items-center mt-3 cursor-pointer group/timeline">
                          <div className="w-full h-[3px] bg-black/20 dark:bg-white/15 rounded-full relative transition-all duration-300 ease-in-out group-hover/timeline:h-[6px] group-hover/timeline:bg-black/30 dark:group-hover/timeline:bg-white/25 overflow-hidden">
                            <div
                              style={{
                                width: `${getPlanProgress(plan.createdAt)}%`,
                                background: "currentColor",
                              }}
                              className="absolute top-0 right-0 h-full rounded-full opacity-70 transition-all duration-300 ease-in-out group-hover/timeline:opacity-100"
                            />
                          </div>
                        </div>
                      </Tooltip>
                      <div className="flex absolute left-4 bottom-5">
                        {/* 35/12 */}
                        <p className="font-bold text-[11px]">
                          {getPlanProgress(plan.createdAt).toFixed(0)}%
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Info (Locked to Bottom) */}
                <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-3.5 mt-3 text-[11px]">
                  <div className="flex items-center dark:text-[var(--accent-violet)] gap-1.5 text-[var(--text-muted)] font-semibold">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="1.7em"
                      height="1.7m"
                      viewBox="0 0 48 48"
                    >
                      <path d="M0 0h48v48H0z" fill="none" />
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M23.238 35.828v3.526M11.96 24.037H8.435M23.44 42.624a18.44 18.44 0 0 1 0-36.88m-.202 2.939v3.526"
                      />
                      <circle
                        cx="16.332"
                        cy="11.786"
                        r=".75"
                        fill="currentColor"
                      />
                      <circle
                        cx="10.785"
                        cy="30.612"
                        r=".75"
                        fill="currentColor"
                      />
                      <circle
                        cx="16.075"
                        cy="35.865"
                        r=".75"
                        fill="currentColor"
                      />
                      <circle
                        cx="10.602"
                        cy="17.608"
                        r=".75"
                        fill="currentColor"
                      />
                      <circle
                        cx="28.259"
                        cy="14.768"
                        r="2.017"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m27.389 5.266l6.501 6.465l-1.175 5.584M28.31 19.05l3.67 10.827l-4.591 3.196l-.625 9.66"
                      />
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M43 42.734L36.735 28.13l-4.02-10.816l-4.405 1.736l-5.036 5.94l5.29 1.8m8.171 1.341l-4.755 1.746"
                      />
                    </svg>

                    <span>
                      تاريخ الإنشاء:{" "}
                      {new Date(plan.createdAt).toLocaleDateString("ar-IQ")}
                    </span>
                  </div>

                  {/* Status indicator (looks like the weather info: "19°C") */}
                  <div className="flex items-center gap-1.5 dark:text-[var(--accent-violet)] font-bold">
                    {getPlanProgress(plan.createdAt) >= 100 ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="1em"
                        height="1em"
                        viewBox="0 0 15 15"
                      >
                        <path d="M0 0h15v15H0z" fill="none" />
                        <path
                          fill="currentColor"
                          d="M7.5 0c.53 0 1.04.05 1.54.16C9.01.27 9 .38 9 .5l.01.18l.03.15c.13.47.43.84.82 1.02l.12.05l-.54.54C8.49 3.38 9.16 5 10.5 5h3c.36 0 .69-.13.95-.34c.35.88.55 1.84.55 2.84c0 4.14-3.36 7.5-7.5 7.5S0 11.64 0 7.5S3.36 0 7.5 0m-.69 7.37c-.84.18-1.58.69-2.04 1.42c-.47.72-.63 1.6-.44 2.45l.11.55l6.35-1.38l-.12-.55a3.25 3.25 0 0 0-1.41-2.05c-.73-.46-1.61-.62-2.45-.44M5.63 5.72l-1.13.06c.01.12-.01.35-.1.57c-.09.23-.23.42-.43.53s-.43.13-.67.08s-.44-.15-.54-.22l-.65.92c.22.15.56.32.97.4c.42.08.94.08 1.43-.2c.5-.27.78-.7.94-1.1c.15-.39.19-.77.18-1.04m2.22-.76l-1.02.47c.11.24.32.56.64.84c.31.27.77.53 1.33.54c.57.01 1.03-.22 1.36-.49c.33-.26.56-.58.68-.81l-1-.51c-.06.1-.19.29-.38.44s-.4.25-.63.24c-.23 0-.44-.1-.62-.26c-.19-.16-.31-.36-.36-.46M13.5 0c.45 0 .67.54.35.85L11.71 3h1.79c.25 0 .45.18.49.41l.01.09a.5.5 0 0 1-.18.39l-.06.04l-.09.04c-.02.01-.05.02-.08.02L13.5 4h-3c-.45 0-.67-.54-.35-.85L12.29 1H10.5c-.25 0-.45-.18-.49-.41L10 .5V.46l.01-.05c.04-.23.24-.41.49-.41z"
                        />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="1.5em"
                        height="1.5em"
                        viewBox="0 0 24 24"
                      >
                        <path d="M0 0h24v24H0z" fill="none" />
                        <path
                          fill="currentColor"
                          d="M21 4.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0"
                        />
                        <path
                          fill="currentColor"
                          fillRule="evenodd"
                          d="M8.972 5.81a3.7 3.7 0 0 1 2.846-.062c2.568 1 3.188 4.35 1.15 6.204l-1.04.946l-.06.054a1.25 1.25 0 0 0 .148 1.938l.004.002c.059.045.093.07.125.096a7.75 7.75 0 0 1 3.005 6.045V22a.75.75 0 0 1-1.5 0v-.951a6.25 6.25 0 0 0-2.54-4.964l-.006-.005l-.081-.062a2.75 2.75 0 0 1-.11-4.225l1.045-.95a2.212 2.212 0 0 0-2.38-3.66l-.522.23c-.545.24-.797.351-1.042.473a12 12 0 0 0-1.2.683c-.23.148-.454.308-.94.654l-1.439 1.024a.75.75 0 1 1-.87-1.222L5.021 7.99c.464-.331.717-.511.979-.68q.652-.421 1.347-.767c.28-.138.563-.263 1.085-.493z"
                          clipRule="evenodd"
                        />
                        <path
                          fill="currentColor"
                          d="M15.272 11.818a.75.75 0 0 1 .91-.545a7.5 7.5 0 0 0 3.636 0a.75.75 0 1 1 .364 1.455a9 9 0 0 1-4.364 0a.75.75 0 0 1-.546-.91M9.48 16.424a.75.75 0 0 1 .096 1.056l-.26.311A8.22 8.22 0 0 1 3 20.752a.75.75 0 0 1 0-1.5a6.72 6.72 0 0 0 5.164-2.42l.26-.311a.75.75 0 0 1 1.056-.096"
                          opacity=".5"
                        />
                      </svg>
                    )}

                    <span>
                      {" "}
                      {getPlanProgress(plan.createdAt) >= 100 ? "منتهي" : "نشط"}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          open={deleteOpen}
          onClose={() => {
            setDeleteOpen(false);
            setPlanToDelete(null);
          }}
          onConfirm={handleDeleteConfirm}
          title="حذف منهاج تدريبي"
          description={
            planToDelete
              ? `هل أنت متأكد من رغبتك في حذف المنهاج "${planToDelete.title}" الخاص باللاعب "${planToDelete.member?.name}"؟ لا يمكن التراجع عن هذا الإجراء.`
              : ""
          }
        />
      </div>

      {/* ─── Print Customizer Modal (PDF Builder) ─── */}
      {customizerOpen &&
        customizerPlan &&
        mounted &&
        createPortal(
          <PrintModalVew
            customizerPlan={customizerPlan}
            gym={gym}
            themeColor={themeColor}
            setThemeColor={setThemeColor}
            setCustomizerOpen={setCustomizerOpen}
            coverType={coverType}
            setCoverType={setCoverType}
            setCustomizerPlan={setCustomizerPlan}
            showQrCode={showQrCode}
            setShowQrCode={setShowQrCode}
            showWeightsColumn={showWeightsColumn}
            setShowWeightsColumn={setShowWeightsColumn}
            showCoachInfo={showCoachInfo}
            setShowCoachInfo={setShowCoachInfo}
            showNotes={showNotes}
            setShowNotes={setShowNotes}
            onClose={() => {
              setCustomizerOpen(false);
              setCustomizerPlan(null);
            }}
          />,
          document.body
        )}
    </div>
  );
}
