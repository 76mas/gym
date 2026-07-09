"use client";

import { useState } from "react";
import {
  getWorkoutPlans,
  createWorkoutPlan,
  updateWorkoutPlan,
  deleteWorkoutPlan,
  getGymAndMembers,
} from "./action";

// ─── Icons ───────────────────────────────────────────────────────────────────
const PaletteIcon = () => (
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
      d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-1.247 2.25 2.25 0 0 1 2.25-2.25H16.5a2.25 2.25 0 0 0 2.25-2.25v-.878a2.25 2.25 0 1 0-1.5-2.122v.878a3.75 3.75 0 0 1-3.75 3.75H9.53Z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM13.5 6a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM18 10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"
    />
  </svg>
);

const PrintIcon = () => (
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
      d="M6.72 13.897l-2.18-2.18a.75.75 0 010-1.06l4.24-4.24a.75.75 0 011.06 0l2.18 2.18m0 5.3l3.535 3.536m-3.535-3.536l3.536-3.535m0 0l2.18 2.18a.75.75 0 010 1.06l-4.24 4.24a.75.75 0 01-1.06 0l-2.18-2.18"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.75 12h10.5M9 9h6M9 15h3"
    />
  </svg>
);

const SpinnerIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-4 h-4"
    style={{ animation: "spin 1s linear infinite" }}
  >
    <path strokeLinecap="round" d="M12 3a9 9 0 1 0 9 9" />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </svg>
);

// ─── Color Helpers ────────────────────────────────────────────────────────────
const getThemeColorRgb = (hex) => {
  if (hex === "#7c3aed") return "124, 58, 237";
  if (hex === "#10b981") return "16, 185, 129";
  if (hex === "#2563eb") return "37, 99, 235";
  if (hex === "#dc2626") return "220, 38, 38";
  if (hex === "#111827") return "17, 24, 39";
  //  اصفر
  if (hex === "#c8c80e") return "255, 234, 0";
  return "124, 58, 237";
};

// ─── PDF Generation Logic ─────────────────────────────────────────────────────

/**
 * Builds a single A4 page HTML block containing up to `daysPerPage` day tables.
 */
function buildPageHTML({
  days,
  themeColor,
  showWeightsColumn,
  isFirstPage,
  plan,
  gym,
  showNotes,
  showCoachInfo,
  coverType,
  showQrCode,
  qrCodeUrl,
  isLastPage,
}) {
  const rgb = getThemeColorRgb(themeColor);
  const gymName = gym?.name || "صالتك الرياضية";
  const gymPhone = gym?.phone || "";
  const managerName = gym?.managerName || "";
  const issueDate = new Date(plan.createdAt).toLocaleDateString("ar-IQ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const hasQrCard = days.length < 4;
  const maxExercises = Math.max(
    5,
    ...days.map((d) => d.exercises?.length || 0)
  );

  const qrBadgeHTML =
    showQrCode && !hasQrCard && qrCodeUrl
      ? `
    <div style="display: flex; align-items: center; gap: 8px; background: rgba(255, 255, 255, 0.15); padding: 5px 8px; border-radius: 6px; border: 1.5px solid rgba(255, 255, 255, 0.25); height: 50px; box-sizing: border-box;">
      <div style="background: white; padding: 2px; border-radius: 4px; display: flex; align-items: center; justify-content: center; width: 38px; height: 38px; box-sizing: border-box;">
        <img src="${qrCodeUrl}" style="width: 100%; height: 100%; object-fit: contain;" crossorigin="anonymous"/>
      </div>
      <div style="display: flex; flex-direction: column; text-align: right; color: white;">
        <span style="font-size: 8.5px; font-weight: 900; line-height: 1.1;">المنهج التفاعلي</span>
        <span style="font-size: 6.5px; font-weight: bold; color: #cbd5e1; margin-top: 2px;">امسح الرمز</span>
      </div>
    </div>
  `
      : "";

  const qrBadgeCleanHTML =
    showQrCode && !hasQrCard && qrCodeUrl
      ? `
    <div style="display: flex; align-items: center; gap: 8px; background: #f8fafc; padding: 5px 8px; border-radius: 6px; border: 1.5px solid #e2e8f0; height: 50px; box-sizing: border-box;">
      <div style="background: white; padding: 2px; border-radius: 4px; display: flex; align-items: center; justify-content: center; width: 38px; height: 38px; box-sizing: border-box; border: 1px solid #cbd5e1;">
        <img src="${qrCodeUrl}" style="width: 100%; height: 100%; object-fit: contain;" crossorigin="anonymous"/>
      </div>
      <div style="display: flex; flex-direction: column; text-align: right; color: #1e293b;">
        <span style="font-size: 8.5px; font-weight: 900; line-height: 1.1; color: ${themeColor};">المنهج التفاعلي</span>
        <span style="font-size: 6.5px; font-weight: bold; color: #64748b; margin-top: 2px;">امسح الرمز</span>
      </div>
    </div>
  `
      : "";

  // ── Header / Cover ────────────────────────────────────────────────────────
  let headerHTML = "";
  if (coverType === "image") {
    headerHTML = `
      <div style="position: relative; height: 80px; width: 100%; border-radius: 8px; overflow: hidden; margin-bottom: 16px; box-sizing: border-box;">
        <img src="${gym?.courseCoverUrl || "/workout-cover.png"}" style="width: 100%; height: 100%; object-fit: cover; position: absolute; top: 0; left: 0; z-index: 1;" crossorigin="anonymous"/>
        <div style="position: absolute; top: 0; right: 0; left: 0; bottom: 0; background: linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(${rgb}, 0.2) 100%); z-index: 2; padding: 12px 20px; display: flex; align-items: center; justify-content: space-between; color: white;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" style="width: 28px; height: 28px;">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
            <div style="display: flex; flex-direction: column; text-align: right;">
              <span style="font-size: 16px; font-weight: 900; color: white; line-height: 1.1; letter-spacing: 0.5px;">
                ${gymName.toUpperCase()}
              </span>
              <span style="font-size: 9.5px; font-weight: 700; color: #cbd5e1; letter-spacing: 0.5px;">
                WORKOUT ROUTINE PLANNER
              </span>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 12px; color: white;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="text-align: left; font-size: 9px; font-weight: 800; line-height: 1.2;">
                <div style="color: #38bdf8">TRAIN HARD.</div>
                <div>STAY FOCUSED.</div>
              </div>
              <svg viewBox="0 0 24 24" fill="currentColor" style="width: 24px; height: 24px; color: white">
                <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
              </svg>
            </div>
            ${qrBadgeHTML}
          </div>
        </div>
      </div>`;
  } else if (coverType === "gradient") {
    headerHTML = `
      <div style="position: relative; height: 80px; width: 100%; border-radius: 8px; overflow: hidden; margin-bottom: 16px; box-sizing: border-box; background: linear-gradient(135deg, ${themeColor} 0%, #1f2937 100%); padding: 12px 20px; display: flex; align-items: center; justify-content: space-between; color: white;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" style="width: 28px; height: 28px;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
          </svg>
          <div style="display: flex; flex-direction: column; text-align: right;">
            <span style="font-size: 16px; font-weight: 900; color: white; line-height: 1.1; letter-spacing: 0.5px;">
              ${gymName.toUpperCase()}
            </span>
            <span style="font-size: 9.5px; font-weight: 700; color: #cbd5e1; letter-spacing: 0.5px;">
              WORKOUT ROUTINE PLANNER
            </span>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 12px; color: white;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div style="text-align: left; font-size: 9px; font-weight: 800; line-height: 1.2;">
              <div style="color: #38bdf8">TRAIN HARD.</div>
              <div>STAY FOCUSED.</div>
            </div>
            <svg viewBox="0 0 24 24" fill="currentColor" style="width: 24px; height: 24px; color: white">
              <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
            </svg>
          </div>
          ${qrBadgeHTML}
        </div>
      </div>`;
  } else {
    // logo / clean white header
    headerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2.5px solid ${themeColor}; padding-bottom: 8px; margin-bottom: 16px; width: 100%; box-sizing: border-box;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="${themeColor}" stroke-width="3" style="width: 32px; height: 32px;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
          </svg>
          <div style="display: flex; flex-direction: column; text-align: right;">
            <span style="font-size: 18px; font-weight: 900; color: ${themeColor}; line-height: 1.1; letter-spacing: 0.5px;">
              ${gymName.toUpperCase()}
            </span>
            <span style="font-size: 11px; font-weight: 800; color: #1e293b; letter-spacing: 0.5px;">
              WORKOUT ROUTINE PLANNER
            </span>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 12px; color: #475569;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div style="text-align: left; font-size: 9px; font-weight: 800; line-height: 1.2;">
              <div style="color: ${themeColor}">TRAIN HARD.</div>
              <div style="color: #1e293b">STAY FOCUSED.</div>
            </div>
            <svg viewBox="0 0 24 24" fill="currentColor" style="width: 24px; height: 24px; color: ${themeColor}">
              <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
            </svg>
          </div>
          ${qrBadgeCleanHTML}
        </div>
      </div>`;
  }

  // ── Profile cards HTML (Row of 3 cards) ──────────────────────────────────
  const profileCardsHTML = `
    <!-- Athlete Profile Card -->
    <div style="flex: 1; border: 1px solid #cbd5e1; border-radius: 8px; background: white; overflow: hidden; display: flex; flex-direction: column; height: 120px; box-sizing: border-box;">
      <div style="background: #1e293b; height: 24px; display: flex; align-items: center; justify-content: flex-start; position: relative;">
        <div style="background: ${themeColor}; color: white; font-weight: bold; font-size: 10px; padding: 0 12px; height: 100%; display: flex; align-items: center; clip-path: polygon(12px 0, 100% 0, 100% 100%, 0 100%);">
          <svg viewBox="0 0 24 24" fill="currentColor" style="width: 11px; height: 11px; margin-left: 4px;">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
          ملف اللاعب
        </div>
      </div>
      <div style="padding: 6px 10px; display: flex; flex-direction: column; gap: 3px; font-size: 9.5px; color: #334155;">
        <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">الاسم: <span style="font-weight: bold; border-bottom: 1px solid #94a3b8; padding-bottom: 1px; display: inline-block; width: 70%;">${plan.member?.name || ""}</span></div>
        <div style="display: flex; gap: 8px;">
          <div style="flex: 1;">العمر: <span style="border-bottom: 1px dashed #cbd5e1; display: inline-block; width: 50%; height: 11px;"></span></div>
          <div style="flex: 1;">الجنس: <span style="border-bottom: 1px dashed #cbd5e1; display: inline-block; width: 50%; height: 11px;"></span></div>
        </div>
        <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">الهدف: <span style="border-bottom: 1px dashed #cbd5e1; display: inline-block; width: 75%; height: 11px;"></span></div>
        <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">المستوى: <span style="border-bottom: 1px dashed #cbd5e1; display: inline-block; width: 70%; height: 11px;"></span></div>
      </div>
    </div>

    <!-- Coach / Date Card -->
    <div style="flex: 1; border: 1px solid #cbd5e1; border-radius: 8px; background: white; overflow: hidden; display: flex; flex-direction: column; height: 120px; box-sizing: border-box;">
      <div style="background: #1e293b; height: 24px; display: flex; align-items: center; justify-content: flex-start; position: relative;">
        <div style="background: ${themeColor}; color: white; font-weight: bold; font-size: 10px; padding: 0 12px; height: 100%; display: flex; align-items: center; clip-path: polygon(12px 0, 100% 0, 100% 100%, 0 100%);">
          <svg viewBox="0 0 24 24" fill="currentColor" style="width: 11px; height: 11px; margin-left: 4px;">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
          </svg>
          الكابتن والمنهاج
        </div>
      </div>
      <div style="padding: 8px 10px; display: flex; flex-direction: column; gap: 6px; font-size: 9.5px; color: #334155;">
        <div>اسم الكابتن: <span style="font-weight: bold;">${managerName || "غير محدد"}</span></div>
        <div>رقم الهاتف: <span style="font-weight: bold; direction: ltr; display: inline-block;">${gymPhone || "غير محدد"}</span></div>
        <div>تاريخ المنهج: <span style="font-weight: bold;">${issueDate}</span></div>
      </div>
    </div>

    <!-- Trainer Notes Card -->
    <div style="flex: 1; border: 1px solid #cbd5e1; border-radius: 8px; background: white; overflow: hidden; display: flex; flex-direction: column; height: 120px; box-sizing: border-box;">
      <div style="background: #1e293b; height: 24px; display: flex; align-items: center; justify-content: flex-start; position: relative;">
        <div style="background: ${themeColor}; color: white; font-weight: bold; font-size: 10px; padding: 0 12px; height: 100%; display: flex; align-items: center; clip-path: polygon(12px 0, 100% 0, 100% 100%, 0 100%);">
          <svg viewBox="0 0 24 24" fill="currentColor" style="width: 11px; height: 11px; margin-left: 4px;">
            <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
          </svg>
          توصيات الكابتن
        </div>
      </div>
      <div style="padding: 6px 10px; display: flex; flex-direction: column; gap: 4px; font-size: 9px; color: #475569; overflow: hidden; flex: 1;">
        ${
          showNotes && plan.notes
            ? `
          <div style="line-height: 1.3; font-size: 8.5px; height: 80px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 6; -webkit-box-orient: vertical;">
            ${plan.notes}
          </div>
        `
            : `
          <div style="border-bottom: 1px dashed #cbd5e1; height: 14px; margin-top: 2px;"></div>
          <div style="border-bottom: 1px dashed #cbd5e1; height: 14px;"></div>
          <div style="border-bottom: 1px dashed #cbd5e1; height: 14px;"></div>
          <div style="border-bottom: 1px dashed #cbd5e1; height: 14px;"></div>
        `
        }
      </div>
    </div>`;

  // ── Helper to render a Workout Card ──────────────────────────────────────
  const renderWorkoutCard = (day) => {
    const paddedExercises = [...(day.exercises || [])];
    while (paddedExercises.length < maxExercises) {
      paddedExercises.push({ name: "", sets: "", reps: "" });
    }
    return `
      <div style="border: 1px solid #cbd5e1; border-radius: 8px; background: white; overflow: hidden; display: flex; flex-direction: column; height: 100%; box-sizing: border-box;">
        <div style="background: #1e293b; height: 30px; display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid ${themeColor}; box-sizing: border-box;">
          <div style="background: ${themeColor}; color: white; font-weight: 900; font-size: 11px; padding: 0 16px 0 12px; height: 100%; display: flex; align-items: center; clip-path: polygon(16px 0, 100% 0, 100% 100%, 0 100%);">
            <svg viewBox="0 0 24 24" fill="currentColor" style="width: 12px; height: 12px; margin-left: 4px; display: inline-block;">
              <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
            </svg>
            ${day.dayName}
          </div>
          <div style="color: #cbd5e1; font-size: 9px; padding-left: 12px; font-weight: bold;">
            التركيز: <span style="border-bottom: 1px dashed #64748b; display: inline-block; width: 60px; height: 10px; vertical-align: bottom;"></span>
          </div>
        </div>
        <table style="width: 100%; border-collapse: collapse; text-align: right; font-size: 10px; table-layout: fixed;">
          <thead>
            <tr style="background: #f8fafc; border-bottom: 1.5px solid #cbd5e1; color: #475569; font-weight: bold; height: 24px;">
              <th style="padding: 2px 4px; width: 22px; text-align: center;">#</th>
              <th style="padding: 2px 4px; text-align: right;">التمرين</th>
              <th style="padding: 2px 4px; width: 38px; text-align: center;">جولات</th>
              <th style="padding: 2px 4px; width: 60px; text-align: center;">تكرار</th>
              ${showWeightsColumn ? `<th style="padding: 2px 4px; width: 60px; text-align: center;">أداء</th>` : ""}
            </tr>
          </thead>
          <tbody>
            ${paddedExercises
              .map(
                (ex, exIdx) => `
              <tr style="border-bottom: 1px solid #e2e8f0; background: ${exIdx % 2 === 0 ? "transparent" : "#f8fafc"}; height: 26px;">
                <td style="padding: 2px 4px; text-align: center; color: #64748b; font-weight: bold;">
                  ${ex.name ? String(exIdx + 1).padStart(2, "0") : ""}
                </td>
                <td style="padding: 2px 4px; color: #0f172a; font-weight: bold; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: right;">
                  ${ex.name || ""}
                </td>
                <td style="padding: 2px 4px; text-align: center;">
                  ${ex.sets ? `<span style="background: rgba(${rgb}, 0.08); color: ${themeColor}; padding: 1px 5px; border-radius: 4px; font-weight: 800; font-size: 9.5px;">${ex.sets}</span>` : ""}
                </td>
                <td style="padding: 2px 4px; text-align: center; color: #334155; font-weight: bold; direction: ltr;">
                  ${ex.reps || ""}
                </td>
                ${
                  showWeightsColumn
                    ? `
                  <td style="padding: 2px 4px; text-align: center;">
                    ${ex.name ? `<span style="border-bottom: 1.5px dashed #cbd5e1; display: inline-block; height: 10px; width: 45px; vertical-align: bottom;"></span>` : ""}
                  </td>
                `
                    : ""
                }
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
        <div style="padding: 6px 12px; margin-top: auto; font-size: 9px; color: #64748b; display: flex; align-items: center; border-top: 1px solid #f1f5f9; box-sizing: border-box; height: 24px;">
          <span>ملاحظات:</span>
          <span style="border-bottom: 1px dashed #cbd5e1; flex: 1; margin-right: 6px; height: 10px;"></span>
        </div>
      </div>`;
  };

  // ── Helper to render a Placeholder Card ──────────────────────────────────
  const renderBlankWorkoutCard = (label) => {
    const blankRows = Array(maxExercises).fill({
      name: "",
      sets: "",
      reps: "",
    });
    return `
      <div style="border: 1px solid #cbd5e1; border-radius: 8px; background: white; overflow: hidden; display: flex; flex-direction: column; height: 100%; box-sizing: border-box; opacity: 0.65;">
        <div style="background: #334155; height: 30px; display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #64748b; box-sizing: border-box;">
          <div style="background: #64748b; color: white; font-weight: 900; font-size: 11px; padding: 0 16px 0 12px; height: 100%; display: flex; align-items: center; clip-path: polygon(16px 0, 100% 0, 100% 100%, 0 100%);">
            <svg viewBox="0 0 24 24" fill="currentColor" style="width: 12px; height: 12px; margin-left: 4px; display: inline-block;">
              <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
            </svg>
            ${label}
          </div>
          <div style="color: #94a3b8; font-size: 9px; padding-left: 12px; font-weight: bold;">
            التركيز: <span style="border-bottom: 1px dashed #94a3b8; display: inline-block; width: 60px; height: 10px; vertical-align: bottom;"></span>
          </div>
        </div>
        <table style="width: 100%; border-collapse: collapse; text-align: right; font-size: 10px; table-layout: fixed;">
          <thead>
            <tr style="background: #f8fafc; border-bottom: 1.5px solid #cbd5e1; color: #64748b; font-weight: bold; height: 24px;">
              <th style="padding: 2px 4px; width: 22px; text-align: center;">#</th>
              <th style="padding: 2px 4px; text-align: right;">التمرين</th>
              <th style="padding: 2px 4px; width: 38px; text-align: center;">جولات</th>
              <th style="padding: 2px 4px; width: 60px; text-align: center;">تكرار</th>
              ${showWeightsColumn ? `<th style="padding: 2px 4px; width: 60px; text-align: center;">أداء</th>` : ""}
            </tr>
          </thead>
          <tbody>
            ${blankRows
              .map(
                (ex, exIdx) => `
              <tr style="border-bottom: 1px solid #f1f5f9; height: 26px;">
                <td style="padding: 2px 4px; text-align: center; color: #cbd5e1; font-weight: bold;">${String(exIdx + 1).padStart(2, "0")}</td>
                <td style="padding: 2px 4px;"></td>
                <td style="padding: 2px 4px;"></td>
                <td style="padding: 2px 4px;"></td>
                ${showWeightsColumn ? `<td style="padding: 2px 4px;"></td>` : ""}
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
        <div style="padding: 6px 12px; margin-top: auto; font-size: 9px; color: #cbd5e1; display: flex; align-items: center; border-top: 1px solid #f1f5f9; box-sizing: border-box; height: 24px;">
          <span>ملاحظات:</span>
          <span style="border-bottom: 1px dashed #cbd5e1; flex: 1; margin-right: 6px; height: 10px;"></span>
        </div>
      </div>`;
  };

  // ── Helper to render the QR Card ─────────────────────────────────────────
  const renderQrCard = () => {
    return `
      <div style="border: 1px solid #cbd5e1; border-radius: 8px; background: white; overflow: hidden; display: flex; flex-direction: column; height: 100%; box-sizing: border-box;">
        <div style="background: #1e293b; height: 30px; display: flex; align-items: center; justify-content: flex-start; border-bottom: 2px solid ${themeColor}; box-sizing: border-box;">
          <div style="background: ${themeColor}; color: white; font-weight: 900; font-size: 11px; padding: 0 16px 0 12px; height: 100%; display: flex; align-items: center; clip-path: polygon(16px 0, 100% 0, 100% 100%, 0 100%);">
            <svg viewBox="0 0 24 24" fill="currentColor" style="width: 12px; height: 12px; margin-left: 4px; display: inline-block;">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
            </svg>
            كود الـ QR / الملاحظات
          </div>
        </div>
        <div style="padding: 12px; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: 1;">
          ${
            showQrCode && qrCodeUrl
              ? `
            <div style="border: 1.5px dashed ${themeColor}; border-radius: 8px; padding: 12px; text-align: center; background: rgba(${rgb}, 0.015); display: flex; flex-direction: column; align-items: center; gap: 8px; width: 85%;">
              <div style="background: white; border: 1px solid #e2e8f0; padding: 6px; border-radius: 6px; width: 100px; height: 100px; display: flex; align-items: center; justify-content: center; box-sizing: border-box;">
                <img src="${qrCodeUrl}" style="width: 100%; height: 100%; object-fit: contain;" crossorigin="anonymous"/>
              </div>
              <span style="font-size: 9px; font-weight: 900; color: ${themeColor};">
                امسح الرمز لعرض المنهج التفاعلي
              </span>
            </div>
          `
              : `
            <div style="width: 85%; height: 130px; border: 1.5px dashed #cbd5e1; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #94a3b8; font-size: 11px;">
              كود الـ QR غير مفعّل
            </div>
          `
          }
        </div>
        <div style="padding: 12px; border-top: 1px solid #f1f5f9; display: flex; flex-direction: column; gap: 6px; margin-top: auto; box-sizing: border-box; height: 75px;">
          <div style="border-bottom: 1px dashed #cbd5e1; height: 14px;"></div>
          <div style="border-bottom: 1px dashed #cbd5e1; height: 14px;"></div>
          <div style="border-bottom: 1px dashed #cbd5e1; height: 14px;"></div>
        </div>
      </div>`;
  };

  const card1 = days[0]
    ? renderWorkoutCard(days[0])
    : renderBlankWorkoutCard("WORKOUT A");
  const card2 = days[1]
    ? renderWorkoutCard(days[1])
    : renderBlankWorkoutCard("WORKOUT B");
  const card3 = days[2]
    ? renderWorkoutCard(days[2])
    : renderBlankWorkoutCard("WORKOUT C");
  const card4 = hasQrCard
    ? renderQrCard()
    : days[3]
      ? renderWorkoutCard(days[3])
      : renderBlankWorkoutCard("WORKOUT D");

  // ── Footer ────────────────────────────────────────────────────────────────
  const footerHTML = `
    <div style="
      border-top: 1.5px solid #cbd5e1;
      padding-top: 8px;
      display: flex;
      justify-content: space-between;
      font-size: 8.5px;
      color: #475569;
      font-weight: 800;
      width: calc(100% - 48px);
      box-sizing: border-box;
      position: absolute;
      bottom: 24px;
      left: 24px;
      right: 24px;
    ">
      <div style="display: flex; align-items: center; gap: 4px;">
        <svg viewBox="0 0 24 24" fill="currentColor" style="width: 10px; height: 10px; color: ${themeColor}">
          <path d="M19 5h-2V3H7v2H5C3.9 5 3 5.9 3 7v1c0 2.55 1.92 4.67 4.41 4.96C8.4 14.22 10 15 12 15s3.6-.78 4.59-2.04C19.08 12.67 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.45 5 9.33 5 8zm14 0c0 1.33-.84 2.45-2 2.82V7h2v1z" />
        </svg>
        <span>الاستمرارية تبني القوة (CONSISTENCY BUILDS STRENGTH)</span>
      </div>
      <div style="display: flex; align-items: center; gap: 4px; border-right: 1.5px solid #cbd5e1; border-left: 1.5px solid #cbd5e1; padding: 0 16px;">
        <svg viewBox="0 0 24 24" fill="currentColor" style="width: 10px; height: 10px; color: ${themeColor}">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
        <span>الانضباط يصنع النتائج (DISCIPLINE CREATES RESULTS)</span>
      </div>
      <div style="display: flex; align-items: center; gap: 4px;">
        <svg viewBox="0 0 24 24" fill="currentColor" style="width: 10px; height: 10px; color: ${themeColor}">
          <path d="M7 2v11h3v9l7-12h-4l4-8z" />
        </svg>
        <span>كن أقوى من الأمس (BE STRONGER THAN YESTERDAY)</span>
      </div>
    </div>`;

  return `
    <div style="
      direction: rtl;
      font-family: 'Cairo', 'Outfit', sans-serif;
      width: 794px;
      height: 1123px;
      background: white;
      color: #0f172a;
      padding: 24px;
      box-sizing: border-box;
      position: relative;
    ">
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
      <div>
        ${headerHTML}
        <!-- Top row profile cards -->
        <div style="display: flex; gap: 12px; margin-bottom: 16px; width: 100%; box-sizing: border-box;">
          ${profileCardsHTML}
        </div>
        <!-- 2x2 Workouts Grid -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; width: 100%; box-sizing: border-box;">
          ${card1}
          ${card2}
          ${card3}
          ${card4}
        </div>
      </div>
      <!-- Footer -->
      ${footerHTML}
    </div>`;
}

/**
 * Main PDF generation function.
 * Splits days into chunks of DAYS_PER_PAGE, renders each page via html2canvas,
 * then assembles the final PDF with jsPDF.
 */
async function generatePDF({
  plan,
  gym,
  themeColor,
  coverType,
  showQrCode,
  showWeightsColumn,
  showCoachInfo,
  showNotes,
}) {
  const { default: jsPDF } = await import("jspdf");
  const { default: html2canvas } = await import("html2canvas-pro");

  const DAYS_PER_PAGE = 3;
  const days = plan.days || [];

  // Build page chunks
  const pages = [];
  if (days.length === 0) {
    pages.push([]);
  } else if (days.length === 4) {
    pages.push(days); // exactly 1 page with 4 days
  } else {
    // First page includes header, so allow 3 days
    // Subsequent pages also 3 days
    for (let i = 0; i < days.length; i += DAYS_PER_PAGE) {
      pages.push(days.slice(i, i + DAYS_PER_PAGE));
    }
  }

  const qrCodeUrl = showQrCode
    ? `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
        `${window.location.origin}/view/${plan.id}`
      )}`
    : null;

  // Create hidden container
  const container = document.createElement("div");
  container.style.cssText =
    "position:fixed;top:0;left:0;width:794px;height:1123px;opacity:0;pointer-events:none;z-index:-1000;";
  document.body.appendChild(container);

  // A4 dimensions in mm
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const A4_W_MM = 210;
  const A4_H_MM = 297;
  const PAGE_W_PX = 794; // ~A4 at 96dpi

  try {
    for (let pageIdx = 0; pageIdx < pages.length; pageIdx++) {
      const isFirstPage = pageIdx === 0;
      const isLastPage = pageIdx === pages.length - 1;

      const html = buildPageHTML({
        days: pages[pageIdx],
        themeColor,
        showWeightsColumn,
        isFirstPage,
        plan,
        gym,
        showNotes,
        showCoachInfo,
        coverType,
        showQrCode,
        qrCodeUrl,
        isLastPage,
      });

      container.innerHTML = html;

      // Wait for images to load
      const imgs = container.querySelectorAll("img");
      await Promise.all(
        Array.from(imgs).map(
          (img) =>
            new Promise((resolve) => {
              if (img.complete) return resolve();
              img.onload = resolve;
              img.onerror = resolve; // continue even if image fails
            })
        )
      );

      // Wait for fonts to be fully loaded
      if (typeof document !== "undefined" && document.fonts) {
        try {
          await document.fonts.load("900 11px Cairo");
          await document.fonts.load("bold 11px Cairo");
          await document.fonts.load("normal 10px Cairo");
        } catch (e) {
          console.warn("Failed to preload Cairo font weights:", e);
        }
        await document.fonts.ready;
      }

      const canvas = await html2canvas(container.firstElementChild, {
        scale: 4,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        width: PAGE_W_PX,
        logging: false,
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      const canvasH = canvas.height;
      const canvasW = canvas.width;

      // Calculate rendered height in mm
      const renderedHmm = (canvasH / canvasW) * A4_W_MM;

      if (pageIdx > 0) pdf.addPage();

      // If rendered height < A4 height, just add the image as-is
      if (renderedHmm <= A4_H_MM) {
        pdf.addImage(imgData, "JPEG", 0, 0, A4_W_MM, renderedHmm);
      } else {
        // Tall page: fit to A4 height (shouldn't happen with 3 tables/page)
        pdf.addImage(imgData, "JPEG", 0, 0, A4_W_MM, A4_H_MM);
      }
    }

    const playerName = plan.member?.name?.replace(/\s+/g, "_") || "player";
    const planTitle = plan.title?.replace(/\s+/g, "_") || "workout";
    pdf.save(`${playerName}_${planTitle}.pdf`);
  } finally {
    document.body.removeChild(container);
  }
}

/**
 * Triggers native browser print via an isolated hidden iframe.
 * Renders the exact same HTML, resulting in a 100% sharp vector PDF with zero pixelation.
 */
async function printViaIframe({
  plan,
  gym,
  themeColor,
  coverType,
  showQrCode,
  showWeightsColumn,
  showCoachInfo,
  showNotes,
}) {
  const DAYS_PER_PAGE = 3;
  const days = plan.days || [];

  // Build page chunks
  const pages = [];
  if (days.length === 0) {
    pages.push([]);
  } else if (days.length === 4) {
    pages.push(days);
  } else {
    for (let i = 0; i < days.length; i += DAYS_PER_PAGE) {
      pages.push(days.slice(i, i + DAYS_PER_PAGE));
    }
  }

  const qrCodeUrl = showQrCode
    ? `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
        `${window.location.origin}/view/${plan.id}`
      )}`
    : null;

  let allPagesHtml = "";
  for (let pageIdx = 0; pageIdx < pages.length; pageIdx++) {
    const isFirstPage = pageIdx === 0;
    const isLastPage = pageIdx === pages.length - 1;

    const pageContent = buildPageHTML({
      days: pages[pageIdx],
      themeColor,
      showWeightsColumn,
      isFirstPage,
      plan,
      gym,
      showNotes,
      showCoachInfo,
      coverType,
      showQrCode,
      qrCodeUrl,
      isLastPage,
    });

    allPagesHtml += `
      <div class="a4-print-page-wrapper">
        ${pageContent}
      </div>
    `;
  }

  // Create hidden iframe
  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  iframe.style.zIndex = "-1000";

  const iframeLoaded = new Promise((resolve) => {
    iframe.onload = resolve;
  });

  document.body.appendChild(iframe);
  await iframeLoaded;

  const doc = iframe.contentDocument || iframe.contentWindow.document;
  doc.open();
  doc.write(`
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
    <head>
      <meta charset="utf-8">
      <title>${plan.member?.name || "workout"}</title>
      <style>
        @page {
          size: A4;
          margin: 0mm;
        }
        body {
          margin: 0;
          padding: 0;
          background: white;
          color: #0f172a;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .a4-print-page-wrapper {
          page-break-after: always;
          break-after: page;
        }
        .a4-print-page-wrapper:last-child {
          page-break-after: avoid;
          break-after: avoid-page;
        }
      </style>
    </head>
    <body>
      ${allPagesHtml}
    </body>
    </html>
  `);
  doc.close();

  // Wait for images to load
  const imgs = doc.querySelectorAll("img");
  await Promise.all(
    Array.from(imgs).map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete) return resolve();
          img.onload = resolve;
          img.onerror = resolve;
        })
    )
  );

  // Wait for fonts to load
  if (iframe.contentWindow.document.fonts) {
    try {
      await iframe.contentWindow.document.fonts.load("900 11px Cairo");
      await iframe.contentWindow.document.fonts.load("bold 11px Cairo");
      await iframe.contentWindow.document.fonts.load("normal 10px Cairo");
    } catch (e) {
      console.warn("Failed to load fonts in iframe:", e);
    }
    await iframe.contentWindow.document.fonts.ready;
  }

  // Setup safe cleanup listener
  iframe.contentWindow.onafterprint = () => {
    try {
      if (iframe.parentNode) {
        document.body.removeChild(iframe);
      }
    } catch (e) {}
  };

  // Wait a small delay to allow browser painting of styles and fonts before opening the blocking print dialog
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Focus and Print
  iframe.contentWindow.focus();
  iframe.contentWindow.print();

  // Fallback cleanup (60 seconds) if onafterprint doesn't trigger
  setTimeout(() => {
    try {
      if (iframe.parentNode) {
        document.body.removeChild(iframe);
      }
    } catch (e) {}
  }, 60000);
}

// ─── PrintModalVew Component ──────────────────────────────────────────────────
const PrintModalVew = ({
  customizerPlan,
  gym,
  themeColor,
  setThemeColor,
  coverType,
  setCoverType,
  showQrCode,
  setCustomizerOpen,
  setShowQrCode,
  setCustomizerPlan,
  setPrintPlan,
  showWeightsColumn,
  setShowWeightsColumn,
  showCoachInfo,
  setShowCoachInfo,
  showNotes,
  setShowNotes,
  onClose,
  onPrint,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);

  const currentGymName = gym?.name || "صالتك الرياضية";

  const previewDays = customizerPlan.days || [];
  const previewPageDays =
    previewDays.length === 4 ? previewDays : previewDays.slice(0, 3);
  const hasQrCard = previewPageDays.length < 4;
  const previewMaxExercises = Math.max(
    5,
    ...previewPageDays.map((d) => d.exercises?.length || 0)
  );

  const renderPreviewWorkoutCard = (day, fallbackLabel) => {
    if (!day) {
      const blankRows = Array(previewMaxExercises).fill({});
      return (
        <div
          style={{
            border: "1px solid #cbd5e1",
            borderRadius: "6px",
            background: "white",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            boxSizing: "border-box",
            opacity: 0.65,
          }}
        >
          <div
            style={{
              background: "#334155",
              height: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1.5px solid #64748b",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                background: "#64748b",
                color: "white",
                fontWeight: "900",
                fontSize: "7.5px",
                padding: "0 10px 0 8px",
                height: "100%",
                display: "flex",
                alignItems: "center",
                clipPath: "polygon(10px 0, 100% 0, 100% 100%, 0 100%)",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                style={{ width: "8px", height: "8px", marginLeft: "3px" }}
              >
                <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
              </svg>
              {fallbackLabel}
            </div>
            <div
              style={{
                color: "#cbd5e1",
                fontSize: "7px",
                paddingLeft: "8px",
                fontWeight: "bold",
              }}
            >
              التركيز:{" "}
            </div>
          </div>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "right",
              fontSize: "7px",
              tableLayout: "fixed",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#f8fafc",
                  borderBottom: "1px solid #cbd5e1",
                  color: "#64748b",
                  fontWeight: "bold",
                }}
              >
                <th
                  style={{
                    padding: "2px 4px",
                    width: "15px",
                    textAlign: "center",
                  }}
                >
                  #
                </th>
                <th style={{ padding: "2px 4px", textAlign: "right" }}>
                  التمرين
                </th>
                <th
                  style={{
                    padding: "2px 4px",
                    width: "22px",
                    textAlign: "center",
                  }}
                >
                  جولات
                </th>
                <th
                  style={{
                    padding: "2px 4px",
                    width: "35px",
                    textAlign: "center",
                  }}
                >
                  تكرار
                </th>
                {showWeightsColumn && (
                  <th
                    style={{
                      padding: "2px 4px",
                      width: "35px",
                      textAlign: "center",
                    }}
                  >
                    أداء
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {blankRows.map((_, idx) => (
                <tr
                  key={idx}
                  style={{ borderBottom: "1px solid #f1f5f9", height: "16px" }}
                >
                  <td
                    style={{
                      padding: "2px 4px",
                      textAlign: "center",
                      color: "#cbd5e1",
                      fontWeight: "bold",
                    }}
                  >
                    {idx + 1}
                  </td>
                  <td></td>
                  <td></td>
                  <td></td>
                  {showWeightsColumn && <td></td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    const paddedExercises = [...(day.exercises || [])].slice(
      0,
      previewMaxExercises
    );
    while (paddedExercises.length < previewMaxExercises) {
      paddedExercises.push({ name: "", sets: "", reps: "" });
    }

    return (
      <div
        style={{
          border: "1px solid #cbd5e1",
          borderRadius: "6px",
          background: "white",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            height: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `1.5px solid ${themeColor}`,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              background: themeColor,
              color: "white",
              fontWeight: "900",
              fontSize: "7.5px",
              padding: "0 10px 0 8px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              clipPath: "polygon(10px 0, 100% 0, 100% 100%, 0 100%)",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              style={{ width: "8px", height: "8px", marginLeft: "3px" }}
            >
              <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
            </svg>
            {day.dayName}
          </div>
          <div
            style={{
              color: "#cbd5e1",
              fontSize: "7px",
              paddingLeft: "8px",
              fontWeight: "bold",
            }}
          >
            التركيز:{" "}
          </div>
        </div>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "right",
            fontSize: "7px",
            tableLayout: "fixed",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#f8fafc",
                borderBottom: "1px solid #cbd5e1",
                color: "#475569",
                fontWeight: "bold",
              }}
            >
              <th
                style={{
                  padding: "2px 4px",
                  width: "15px",
                  textAlign: "center",
                }}
              >
                #
              </th>
              <th style={{ padding: "2px 4px", textAlign: "right" }}>
                التمرين
              </th>
              <th
                style={{
                  padding: "2px 4px",
                  width: "22px",
                  textAlign: "center",
                }}
              >
                جولات
              </th>
              <th
                style={{
                  padding: "2px 4px",
                  width: "35px",
                  textAlign: "center",
                }}
              >
                تكرار
              </th>
              {showWeightsColumn && (
                <th
                  style={{
                    padding: "2px 4px",
                    width: "35px",
                    textAlign: "center",
                  }}
                >
                  أداء
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {paddedExercises.map((ex, exIdx) => (
              <tr
                key={exIdx}
                style={{
                  borderBottom: "1px solid #e2e8f0",
                  background: exIdx % 2 === 0 ? "transparent" : "#f8fafc",
                  height: "16px",
                }}
              >
                <td
                  style={{
                    padding: "2px 4px",
                    textAlign: "center",
                    color: "#64748b",
                    fontWeight: "bold",
                  }}
                >
                  {ex.name ? String(exIdx + 1).padStart(2, "0") : ""}
                </td>
                <td
                  style={{
                    padding: "2px 4px",
                    color: "#0f172a",
                    fontWeight: "bold",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    textAlign: "right",
                  }}
                >
                  {ex.name || ""}
                </td>
                <td style={{ padding: "2px 4px", textAlign: "center" }}>
                  {ex.sets ? (
                    <span
                      style={{
                        background: `rgba(${getThemeColorRgb(themeColor)}, 0.08)`,
                        color: themeColor,
                        padding: "1px 4px",
                        borderRadius: "3px",
                        fontWeight: "800",
                        fontSize: "7.5px",
                      }}
                    >
                      {ex.sets}
                    </span>
                  ) : (
                    ""
                  )}
                </td>
                <td
                  style={{
                    padding: "2px 4px",
                    textAlign: "center",
                    color: "#334155",
                    fontWeight: "bold",
                    direction: "ltr",
                  }}
                >
                  {ex.reps || ""}
                </td>
                {showWeightsColumn && (
                  <td style={{ padding: "2px 4px", textAlign: "center" }}>
                    {ex.name ? (
                      <span
                        style={{
                          borderBottom: "1px dashed #cbd5e1",
                          display: "inline-block",
                          height: "6px",
                          width: "25px",
                          verticalAlign: "bottom",
                        }}
                      ></span>
                    ) : (
                      ""
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        <div
          style={{
            padding: "4px 8px",
            marginTop: "auto",
            fontSize: "7px",
            color: "#64748b",
            display: "flex",
            alignItems: "center",
            borderTop: "1px solid #f1f5f9",
            height: "16px",
            boxSizing: "border-box",
          }}
        >
          <span>ملاحظات:</span>
          <span
            style={{
              borderBottom: "1px dashed #cbd5e1",
              flex: 1,
              marginRight: "4px",
              height: "8px",
            }}
          ></span>
        </div>
      </div>
    );
  };

  const renderPreviewQrCard = () => {
    return (
      <div
        style={{
          border: "1px solid #cbd5e1",
          borderRadius: "6px",
          background: "white",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            height: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            borderBottom: `1.5px solid ${themeColor}`,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              background: themeColor,
              color: "white",
              fontWeight: "900",
              fontSize: "7.5px",
              padding: "0 10px 0 8px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              clipPath: "polygon(10px 0, 100% 0, 100% 100%, 0 100%)",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              style={{ width: "8px", height: "8px", marginLeft: "3px" }}
            >
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
            </svg>
            كود الـ QR
          </div>
        </div>
        <div
          style={{
            padding: "8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justify: "center",
            flex: 1,
          }}
        >
          {showQrCode ? (
            <div
              style={{
                border: `1px dashed ${themeColor}`,
                borderRadius: "6px",
                padding: "6px",
                textAlign: "center",
                background: `rgba(${getThemeColorRgb(themeColor)}, 0.01)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
                width: "90%",
              }}
            >
              <div
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  padding: "3px",
                  borderRadius: "4px",
                  width: "50px",
                  height: "50px",
                  display: "flex",
                  alignItems: "center",
                  justify: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: "14px" }}>📱</span>
              </div>
              <span
                style={{
                  fontSize: "6.5px",
                  fontWeight: "900",
                  color: themeColor,
                }}
              >
                المنهج التفاعلي
              </span>
            </div>
          ) : (
            <div
              style={{
                width: "90%",
                height: "65px",
                border: "1px dashed #cbd5e1",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justify: "center",
                justifyContent: "center",
                color: "#94a3b8",
                fontSize: "7px",
              }}
            >
              QR غير مفعّل
            </div>
          )}
        </div>
        <div
          style={{
            padding: "4px 8px",
            borderTop: "1px solid #f1f5f9",
            display: "flex",
            flexDirection: "column",
            gap: "2px",
            marginTop: "auto",
            height: "35px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{ borderBottom: "1px dashed #cbd5e1", height: "10px" }}
          ></div>
          <div
            style={{ borderBottom: "1px dashed #cbd5e1", height: "10px" }}
          ></div>
        </div>
      </div>
    );
  };

  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    try {
      await generatePDF({
        plan: customizerPlan,
        gym,
        themeColor,
        coverType,
        showQrCode,
        showWeightsColumn,
        showCoachInfo,
        showNotes,
      });
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("حدث خطأ أثناء توليد الـ PDF. يرجى المحاولة مجدداً.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrintVector = async () => {
    setIsPrinting(true);
    try {
      await printViaIframe({
        plan: customizerPlan,
        gym,
        themeColor,
        coverType,
        showQrCode,
        showWeightsColumn,
        showCoachInfo,
        showNotes,
      });
    } catch (err) {
      console.error("Vector print failed:", err);
      alert("حدث خطأ أثناء إعداد الطباعة. يرجى المحاولة مجدداً.");
    } finally {
      setIsPrinting(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(9, 13, 22, 0.85)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "20px",
        direction: "rtl",
      }}
      className="no-print print-modal-container"
    >
      <style>{`
        .customizer-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          overflow: hidden;
        }
        .options-panel, .preview-panel {
          overflow-y: auto;
        }
        @media (max-width: 900px) {
          .customizer-grid {
            display: flex;
            flex-direction: column-reverse;
            overflow-y: auto;
          }
          .options-panel, .preview-panel {
            overflow: visible !important;
          }
          .print-modal-content {
            max-height: 98vh !important;
            width: 100% !important;
            border-radius: 16px !important;
          }
          .print-modal-container {
            padding: 10px !important;
          }
        }
        @media (max-width: 600px) {
          .preview-panel-inner {
            transform: scale(0.85);
            transform-origin: top center;
          }
        }
        @media (max-width: 450px) {
          .preview-panel-inner {
            transform: scale(0.65);
            transform-origin: top center;
            margin-bottom: -150px;
          }
        }
      `}</style>
      <div
        className="print-modal-content"
        style={{
          background: "var(--bg-glass-bright)",
          border: "1px solid var(--border-color)",
          borderRadius: "28px",
          width: "100%",
          maxWidth: "1100px",
          maxHeight: "92vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid var(--border-color)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h2
              style={{
                color: "var(--text-primary)",
                fontSize: "18px",
                fontWeight: "900",
                margin: 0,
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <PaletteIcon />
              مصمم ومخصّص كورس الـ A4 PDF الاحترافي
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "12.5px",
                margin: "4px 0 0 0",
              }}
            >
              قم بتخصيص السمة اللونية للجم، محتويات الطباعة وتفاصيل الورقة بدقة
              عالية.
            </p>
          </div>
          <button
            onClick={() => {
              setCustomizerOpen(false);
              setCustomizerPlan(null);
            }}
            style={{
              background: "var(--bg-elevated)",
              border: "none",
              color: "var(--text-secondary)",
              borderRadius: "10px",
              height: "36px",
              width: "36px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div
          style={{
            flex: 1,
          }}
          className="customizer-grid"
        >
          {/* Left Side: Live A4 Preview Page */}
          <div
            className="preview-panel"
            style={{
              background: "rgba(0,0,0,0.15)",
              padding: "24px",
              borderLeft: "1px solid var(--border-color)",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              className="preview-panel-inner"
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                padding: "10px",
              }}
            >
              {/* Paper sheet */}
              <div
                style={{
                  background: "#ffffff",
                  width: "100%",
                  maxWidth: "500px",
                  height: "700px",
                  margin: "0 auto",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                  borderRadius: "4px",
                  padding: "22px 26px",
                  color: "#111827",
                  fontFamily: "Cairo, sans-serif",
                  fontSize: "12px",
                  lineHeight: "1.5",
                  boxSizing: "border-box",
                }}
              >
                {/* Preview Banner Cover */}
                {coverType === "image" && (
                  <div
                    style={{
                      position: "relative",
                      height: "55px",
                      borderRadius: "6px",
                      overflow: "hidden",
                      marginBottom: "12px",
                    }}
                  >
                    <img
                      src={gym?.courseCoverUrl || "/workout-cover.png"}
                      alt="Cover"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        position: "absolute",
                        zIndex: 1,
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(${getThemeColorRgb(themeColor)}, 0.2) 100%)`,
                        zIndex: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0 12px",
                        color: "white",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth={3}
                          style={{ width: "16px", height: "16px" }}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                          />
                        </svg>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textAlign: "right",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "11px",
                              fontWeight: "900",
                              color: "white",
                              lineHeight: 1.1,
                            }}
                          >
                            {currentGymName.toUpperCase()}
                          </span>
                          <span
                            style={{
                              fontSize: "6.5px",
                              fontWeight: "700",
                              color: "#cbd5e1",
                            }}
                          >
                            WORKOUT ROUTINE PLANNER
                          </span>
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <div
                            style={{
                              textLeft: "left",
                              textAlign: "left",
                              fontSize: "6px",
                              fontWeight: "800",
                              lineHeight: 1.2,
                            }}
                          >
                            <div style={{ color: "#38bdf8" }}>TRAIN HARD.</div>
                            <div>STAY FOCUSED.</div>
                          </div>
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            style={{
                              width: "14px",
                              height: "14px",
                              color: "white",
                            }}
                          >
                            <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
                          </svg>
                        </div>
                        {showQrCode && !hasQrCard && (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                              background: "rgba(255, 255, 255, 0.15)",
                              padding: "2px 4px",
                              borderRadius: "4px",
                              border: "1px solid rgba(255,255,255,0.2)",
                            }}
                          >
                            <div
                              style={{
                                background: "white",
                                padding: "1px",
                                borderRadius: "2px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: "24px",
                                height: "24px",
                              }}
                            >
                              <span style={{ fontSize: "10px", lineHeight: 1 }}>
                                📱
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                textAlign: "right",
                                color: "white",
                                transform: "scale(0.8)",
                                transformOrigin: "right center",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: "8px",
                                  fontWeight: "900",
                                  lineHeight: 1,
                                }}
                              >
                                المنهج
                              </span>
                              <span
                                style={{
                                  fontSize: "6px",
                                  color: "#cbd5e1",
                                  marginTop: "1px",
                                }}
                              >
                                امسح الكود
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
                {coverType === "gradient" && (
                  <div
                    style={{
                      height: "55px",
                      borderRadius: "6px",
                      background: `linear-gradient(135deg, ${themeColor} 0%, #1f2937 100%)`,
                      marginBottom: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 12px",
                      color: "#ffffff",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth={3}
                        style={{ width: "16px", height: "16px" }}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                        />
                      </svg>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          textAlign: "right",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: "900",
                            color: "white",
                            lineHeight: 1.1,
                          }}
                        >
                          {currentGymName.toUpperCase()}
                        </span>
                        <span
                          style={{
                            fontSize: "6.5px",
                            fontWeight: "700",
                            color: "#cbd5e1",
                          }}
                        >
                          WORKOUT ROUTINE PLANNER
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        <div
                          style={{
                            textLeft: "left",
                            textAlign: "left",
                            fontSize: "6px",
                            fontWeight: "800",
                            lineHeight: 1.2,
                          }}
                        >
                          <div style={{ color: "#38bdf8" }}>TRAIN HARD.</div>
                          <div>STAY FOCUSED.</div>
                        </div>
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          style={{
                            width: "14px",
                            height: "14px",
                            color: "white",
                          }}
                        >
                          <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
                        </svg>
                      </div>
                      {showQrCode && !hasQrCard && (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            background: "rgba(255, 255, 255, 0.15)",
                            padding: "2px 4px",
                            borderRadius: "4px",
                            border: "1px solid rgba(255,255,255,0.2)",
                          }}
                        >
                          <div
                            style={{
                              background: "white",
                              padding: "1px",
                              borderRadius: "2px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "24px",
                              height: "24px",
                            }}
                          >
                            <span style={{ fontSize: "10px", lineHeight: 1 }}>
                              📱
                            </span>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              textAlign: "right",
                              color: "white",
                              transform: "scale(0.8)",
                              transformOrigin: "right center",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "8px",
                                fontWeight: "900",
                                lineHeight: 1,
                              }}
                            >
                              المنهج
                            </span>
                            <span
                              style={{
                                fontSize: "6px",
                                color: "#cbd5e1",
                                marginTop: "1px",
                              }}
                            >
                              امسح الكود
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
                {coverType === "logo" && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderBottom: `2px solid ${themeColor}`,
                      paddingBottom: "6px",
                      marginBottom: "12px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={themeColor}
                        strokeWidth={3}
                        style={{ width: "20px", height: "20px" }}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                        />
                      </svg>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          textAlign: "right",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: "900",
                            color: themeColor,
                            lineHeight: 1.1,
                          }}
                        >
                          {currentGymName.toUpperCase()}
                        </span>
                        <span
                          style={{
                            fontSize: "7px",
                            fontWeight: "800",
                            color: "#1e293b",
                          }}
                        >
                          WORKOUT ROUTINE PLANNER
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        color: "#475569",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        <div
                          style={{
                            textLeft: "left",
                            textAlign: "left",
                            fontSize: "6px",
                            fontWeight: "800",
                            lineHeight: 1.2,
                          }}
                        >
                          <div style={{ color: themeColor }}>TRAIN HARD.</div>
                          <div style={{ color: "#1e293b" }}>STAY FOCUSED.</div>
                        </div>
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          style={{
                            width: "14px",
                            height: "14px",
                            color: themeColor,
                          }}
                        >
                          <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
                        </svg>
                      </div>
                      {showQrCode && !hasQrCard && (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            background: "#f8fafc",
                            padding: "2px 4px",
                            borderRadius: "4px",
                            border: "1px solid #cbd5e1",
                          }}
                        >
                          <div
                            style={{
                              background: "white",
                              padding: "1px",
                              borderRadius: "2px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "24px",
                              height: "24px",
                              border: "1px solid #e2e8f0",
                            }}
                          >
                            <span style={{ fontSize: "10px", lineHeight: 1 }}>
                              📱
                            </span>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              textAlign: "right",
                              color: "#1e293b",
                              transform: "scale(0.8)",
                              transformOrigin: "right center",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "8px",
                                fontWeight: "900",
                                lineHeight: 1,
                                color: themeColor,
                              }}
                            >
                              المنهج
                            </span>
                            <span
                              style={{
                                fontSize: "6px",
                                color: "#64748b",
                                marginTop: "1px",
                              }}
                            >
                              امسح الكود
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Profile Cards Row */}
                <div
                  style={{ display: "flex", gap: "8px", marginBottom: "12px" }}
                >
                  {/* Athlete Profile */}
                  <div
                    style={{
                      flex: 1,
                      border: "1px solid #cbd5e1",
                      borderRadius: "6px",
                      background: "white",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      height: "85px",
                    }}
                  >
                    <div
                      style={{
                        background: "#1e293b",
                        height: "18px",
                        display: "flex",
                        alignItems: "center",
                        position: "relative",
                      }}
                    >
                      <div
                        style={{
                          background: themeColor,
                          color: "white",
                          fontWeight: "bold",
                          fontSize: "7.5px",
                          padding: "0 8px",
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                          clipPath: "polygon(8px 0, 100% 0, 100% 100%, 0 100%)",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          style={{
                            width: "8px",
                            height: "8px",
                            marginLeft: "3px",
                          }}
                        >
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                        ملف اللاعب
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "4px 6px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "2px",
                        fontSize: "7.5px",
                        color: "#334155",
                      }}
                    >
                      <div
                        style={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        الاسم:{" "}
                        <span
                          style={{
                            fontWeight: "bold",
                            borderBottom: "1px solid #94a3b8",
                            display: "inline-block",
                            width: "65%",
                          }}
                        >
                          {customizerPlan.member?.name}
                        </span>
                      </div>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <div style={{ flex: 1 }}>
                          العمر:{" "}
                          <span
                            style={{
                              borderBottom: "1px dashed #cbd5e1",
                              display: "inline-block",
                              width: "40%",
                              height: "8px",
                            }}
                          ></span>
                        </div>
                        <div style={{ flex: 1 }}>
                          الجنس:{" "}
                          <span
                            style={{
                              borderBottom: "1px dashed #cbd5e1",
                              display: "inline-block",
                              width: "40%",
                              height: "8px",
                            }}
                          ></span>
                        </div>
                      </div>
                      <div>
                        الهدف:{" "}
                        <span
                          style={{
                            borderBottom: "1px dashed #cbd5e1",
                            display: "inline-block",
                            width: "70%",
                            height: "8px",
                          }}
                        ></span>
                      </div>
                    </div>
                  </div>

                  {/* Coach / Date Card */}
                  <div
                    style={{
                      flex: 1,
                      border: "1px solid #cbd5e1",
                      borderRadius: "6px",
                      background: "white",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      height: "85px",
                    }}
                  >
                    <div
                      style={{
                        background: "#1e293b",
                        height: "18px",
                        display: "flex",
                        alignItems: "center",
                        position: "relative",
                      }}
                    >
                      <div
                        style={{
                          background: themeColor,
                          color: "white",
                          fontWeight: "bold",
                          fontSize: "7.5px",
                          padding: "0 8px",
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                          clipPath: "polygon(8px 0, 100% 0, 100% 100%, 0 100%)",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          style={{
                            width: "8px",
                            height: "8px",
                            marginLeft: "3px",
                          }}
                        >
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                        </svg>
                        الكابتن والمنهاج
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "6px 8px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "4px",
                        fontSize: "7.5px",
                        color: "#334155",
                      }}
                    >
                      <div>
                        اسم الكابتن:{" "}
                        <span style={{ fontWeight: "bold" }}>
                          {gym?.managerName || "غير محدد"}
                        </span>
                      </div>
                      <div>
                        رقم الهاتف:{" "}
                        <span
                          style={{
                            fontWeight: "bold",
                            direction: "ltr",
                            display: "inline-block",
                          }}
                        >
                          {gym?.phone || "غير محدد"}
                        </span>
                      </div>
                      <div>
                        تاريخ المنهج:{" "}
                        <span style={{ fontWeight: "bold" }}>
                          {new Date(
                            customizerPlan.createdAt
                          ).toLocaleDateString("ar-IQ", {
                            day: "numeric",
                            month: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Trainer Notes */}
                  <div
                    style={{
                      flex: 1,
                      border: "1px solid #cbd5e1",
                      borderRadius: "6px",
                      background: "white",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      height: "85px",
                    }}
                  >
                    <div
                      style={{
                        background: "#1e293b",
                        height: "18px",
                        display: "flex",
                        alignItems: "center",
                        position: "relative",
                      }}
                    >
                      <div
                        style={{
                          background: themeColor,
                          color: "white",
                          fontWeight: "bold",
                          fontSize: "7.5px",
                          padding: "0 8px",
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                          clipPath: "polygon(8px 0, 100% 0, 100% 100%, 0 100%)",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          style={{
                            width: "8px",
                            height: "8px",
                            marginLeft: "3px",
                          }}
                        >
                          <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                        </svg>
                        توصيات الكابتن
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "4px 6px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "2px",
                        fontSize: "7px",
                        color: "#475569",
                        overflow: "hidden",
                        flex: 1,
                      }}
                    >
                      {showNotes && customizerPlan.notes ? (
                        <div
                          style={{
                            lineHeight: "1.2",
                            fontSize: "6.5px",
                            height: "55px",
                            overflow: "hidden",
                          }}
                        >
                          {customizerPlan.notes}
                        </div>
                      ) : (
                        <>
                          <div
                            style={{
                              borderBottom: "1px dashed #cbd5e1",
                              height: "10px",
                            }}
                          ></div>
                          <div
                            style={{
                              borderBottom: "1px dashed #cbd5e1",
                              height: "10px",
                            }}
                          ></div>
                          <div
                            style={{
                              borderBottom: "1px dashed #cbd5e1",
                              height: "10px",
                            }}
                          ></div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* 2x2 Workouts Grid Preview */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "10px",
                    marginBottom: "12px",
                  }}
                >
                  {/* Card 1 */}
                  {renderPreviewWorkoutCard(previewPageDays[0], "Workout A")}
                  {/* Card 2 */}
                  {renderPreviewWorkoutCard(previewPageDays[1], "Workout B")}
                  {/* Card 3 */}
                  {renderPreviewWorkoutCard(previewPageDays[2], "Workout C")}
                  {/* Card 4 (Notes / QR Code or Workout D) */}
                  {hasQrCard
                    ? renderPreviewQrCard()
                    : renderPreviewWorkoutCard(previewPageDays[3], "Workout D")}
                </div>

                {/* Footer Preview */}
                <div
                  style={{
                    borderTop: "1px solid #cbd5e1",
                    paddingTop: "6px",
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "5.5px",
                    color: "#475569",
                    fontWeight: "800",
                    direction: "rtl",
                  }}
                >
                  {/* <span>الاستمرارية تبني القوة 💪</span>
                  <span>الانضباط يصنع النتائج ⭐</span>
                  <span>كن أقوى من الأمس ⚡</span> */}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Options Panel */}
          <div
            className="options-panel"
            style={{
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            {/* 1. Theme Color selector */}
            <div>
              <label
                style={{
                  color: "var(--text-primary)",
                  fontWeight: "bold",
                  fontSize: "14px",
                  display: "block",
                  marginBottom: "10px",
                }}
              >
                اختر السمة اللونية للطباعة:
              </label>
              <div style={{ display: "flex", gap: "10px" }}>
                {[
                  { hex: "#7c3aed", name: "بنفسجي" },
                  { hex: "#10b981", name: "أخضر" },
                  { hex: "#2563eb", name: "أزرق" },
                  { hex: "#dc2626", name: "أحمر" },
                  { hex: "#111827", name: "أسود" },
                  { hex: "#c8c80e", name: "أصفر" },
                ].map((col) => (
                  <button
                    key={col.hex}
                    onClick={() => setThemeColor(col.hex)}
                    style={{
                      background: col.hex,
                      height: "36px",
                      width: "36px",
                      borderRadius: "50%",
                      border:
                        themeColor === col.hex
                          ? "3px solid #ffffff"
                          : "1px solid rgba(255,255,255,0.2)",
                      boxShadow:
                        themeColor === col.hex
                          ? "0 0 10px rgba(255,255,255,0.4)"
                          : "none",
                      cursor: "pointer",
                      position: "relative",
                    }}
                    title={col.name}
                  >
                    {themeColor === col.hex && (
                      <span
                        style={{
                          color: "white",
                          fontSize: "12px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        ✓
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Cover image settings */}
            <div>
              <label
                style={{
                  color: "var(--text-primary)",
                  fontWeight: "bold",
                  fontSize: "14px",
                  display: "block",
                  marginBottom: "10px",
                }}
              >
                شكل غلاف المنهج (Header):
              </label>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                {[
                  {
                    id: "image",
                    label: "صورة رياضية متكاملة (مع فلتر ألوان الصالة)",
                  },
                  {
                    id: "gradient",
                    label: "تدرج لوني يعتمد على لون الصالة فقط (كلاسيكي)",
                  },
                  { id: "logo", label: "تنسيق أبيض نظيف مع شعار الصالة" },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      color: "var(--text-secondary)",
                      fontSize: "13px",
                      cursor: "pointer",
                      padding: "8px 12px",
                      borderRadius: "10px",
                      background:
                        coverType === opt.id
                          ? "var(--bg-elevated)"
                          : "transparent",
                    }}
                  >
                    <input
                      type="radio"
                      name="coverType"
                      checked={coverType === opt.id}
                      onChange={() => setCoverType(opt.id)}
                      style={{ accentColor: "var(--accent-violet)" }}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>

            {/* 3. Content Toggles */}
            <div>
              <label
                style={{
                  color: "var(--text-primary)",
                  fontWeight: "bold",
                  fontSize: "14px",
                  display: "block",
                  marginBottom: "10px",
                }}
              >
                محتويات ورقة الـ A4:
              </label>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {/* QR code */}
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    color: "var(--text-secondary)",
                    fontSize: "13px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={showQrCode}
                    onChange={(e) => setShowQrCode(e.target.checked)}
                    style={{
                      height: "16px",
                      width: "16px",
                      accentColor: "var(--accent-violet)",
                    }}
                  />
                  <div>
                    <strong>توليد QR Code تفاعلي للاعب 📱</strong>
                    <span
                      style={{
                        display: "block",
                        fontSize: "11px",
                        color: "var(--text-muted)",
                        marginTop: "2px",
                      }}
                    >
                      يتيح للاعب مسح الكود لمتابعة التمارين ومؤقت الراحة من
                      هاتفه بالصالة
                    </span>
                  </div>
                </label>

                {/* Weight columns */}
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    color: "var(--text-secondary)",
                    fontSize: "13px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={showWeightsColumn}
                    onChange={(e) => setShowWeightsColumn(e.target.checked)}
                    style={{
                      height: "16px",
                      width: "16px",
                      accentColor: "var(--accent-violet)",
                    }}
                  />
                  <div>
                    <strong>إضافة عمود "الأداء الفعلي" ورقي ✍️</strong>
                    <span
                      style={{
                        display: "block",
                        fontSize: "11px",
                        color: "var(--text-muted)",
                        marginTop: "2px",
                      }}
                    >
                      يترك مسافة فارغة بالقرب من كل تمرين ليكتب اللاعب الوزن
                      الفعلي بالقلم
                    </span>
                  </div>
                </label>

                {/* Coach Notes */}
                {/* <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    color: "var(--text-secondary)",
                    fontSize: "13px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={showNotes}
                    onChange={(e) => setShowNotes(e.target.checked)}
                    style={{
                      height: "16px",
                      width: "16px",
                      accentColor: "var(--accent-violet)",
                    }}
                  />
                  <div>
                    <strong>تضمين توصيات وملاحظات الكابتن</strong>
                  </div>
                </label> */}

                {/* Coach info */}
                {/* <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    color: "var(--text-secondary)",
                    fontSize: "13px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={showCoachInfo}
                    onChange={(e) => setShowCoachInfo(e.target.checked)}
                    style={{
                      height: "16px",
                      width: "16px",
                      accentColor: "var(--accent-violet)",
                    }}
                  />
                  <div>
                    <strong>
                      تضمين معلومات الاتصال والجم في الأعلى والأسفل
                    </strong>
                  </div>
                </label> */}
              </div>
            </div>

            {/* PDF Info Banner */}
            <div
              style={{
                background: "rgba(16, 185, 129, 0.05)",
                border: "1px solid rgba(16, 185, 129, 0.15)",
                borderRadius: "14px",
                padding: "14px 18px",
                fontSize: "12px",
                color: "var(--text-secondary)",
                lineHeight: "1.6",
              }}
            >
              <strong
                style={{
                  color: "var(--accent-emerald)",
                  display: "block",
                  marginBottom: "4px",
                }}
              >
                🖨️ طباعة وحفظ كـ PDF (Vector عالي الدقة)
              </strong>
              سيتم فتح نافذة الطباعة الخاصة بالمتصفح. يرجى اختيار{" "}
              <strong>"حفظ بتنسيق PDF" (Save as PDF)</strong> من قائمة الطابعات
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div
          style={{
            padding: "16px 24px",
            borderTop: "1px solid var(--border-color)",
            display: "flex",
            justifyContent: "flex-end",
            gap: "12px",
            background: "rgba(0,0,0,0.05)",
          }}
        >
          <button
            onClick={() => {
              setCustomizerOpen(false);
              setCustomizerPlan(null);
            }}
            style={{
              background: "transparent",
              border: "1px solid var(--border-color)",
              color: "var(--text-secondary)",
              padding: "10px 20px",
              borderRadius: "12px",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            إلغاء
          </button>
          <button
            onClick={handlePrintVector}
            disabled={isPrinting}
            style={{
              background: isPrinting
                ? "rgba(16, 185, 129, 0.5)"
                : "var(--accent-emerald)",
              color: "white",
              border: "none",
              padding: "10px 24px",
              borderRadius: "12px",
              fontSize: "13px",
              fontWeight: "700",
              cursor: isPrinting ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "background 0.2s",
            }}
          >
            {isPrinting ? (
              <>
                <SpinnerIcon />
                جاري تحضير الطباعة...
              </>
            ) : (
              <>
                <PrintIcon />
                طباعة وحفظ كـ PDF (عالي الدقة) 🖨️
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrintModalVew;
