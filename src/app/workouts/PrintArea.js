"use client";

import React from "react";

// Helper to convert hex colors to rgb for inline opacity styles
const getThemeColorRgb = (hex) => {
  if (hex === "#7c3aed") return "124, 58, 237"; // Violet
  if (hex === "#10b981") return "16, 185, 129"; // Emerald
  if (hex === "#2563eb") return "37, 99, 235"; // Blue
  if (hex === "#dc2626") return "220, 38, 38"; // Red
  if (hex === "#111827") return "17, 24, 39"; // Dark
  return "124, 58, 237";
};

const PrintArea = ({
  printPlan,
  gym,
  themeColor,
  coverType,
  showQrCode,
  showWeightsColumn,
  showCoachInfo,
  showNotes,
}) => {
  if (!printPlan) return null;

  const currentGymName = gym?.name || "صالتك الرياضية";
  const gymPhone = gym?.phone || "";
  const managerName = gym?.managerName || "";
  const rgb = getThemeColorRgb(themeColor);

  const publicPlayerViewUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/view/${printPlan.id}`
      : `https://gymos.app/view/${printPlan.id}`;

  const qrCodeImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
    publicPlayerViewUrl
  )}`;

  const issueDate = new Date(printPlan.createdAt).toLocaleDateString("ar-IQ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const days = printPlan.days || [];
  const chunkedPages = [];
  if (days.length === 0) {
    chunkedPages.push([]);
  } else if (days.length === 4) {
    chunkedPages.push(days); // exactly 1 page with 4 days
  } else {
    for (let i = 0; i < days.length; i += 3) {
      chunkedPages.slice(0); // dummy action
      chunkedPages.push(days.slice(i, i + 3));
    }
  }

  // Helper to render a Workout Card
  const renderWorkoutCard = (day, maxExercises = 8) => {
    const paddedExercises = [...(day.exercises || [])];
    while (paddedExercises.length < maxExercises) {
      paddedExercises.push({ name: "", sets: "", reps: "" });
    }
    return (
      <div
        style={{
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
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
            height: "30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `2px solid ${themeColor}`,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              background: themeColor,
              color: "white",
              fontWeight: "900",
              fontSize: "11px",
              padding: "0 16px 0 12px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              clipPath: "polygon(16px 0, 100% 0, 100% 100%, 0 100%)",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              style={{
                width: "12px",
                height: "12px",
                marginLeft: "4px",
                display: "inline-block",
              }}
            >
              <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
            </svg>
            {day.dayName}
          </div>
          <div
            style={{
              color: "#cbd5e1",
              fontSize: "9px",
              paddingLeft: "12px",
              fontWeight: "bold",
            }}
          >
            التركيز:{" "}
            <span
              style={{
                borderBottom: "1px dashed #64748b",
                display: "inline-block",
                width: "60px",
                height: "10px",
                verticalAlign: "bottom",
              }}
            ></span>
          </div>
        </div>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "right",
            fontSize: "10px",
            tableLayout: "fixed",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#f8fafc",
                borderBottom: "1.5px solid #cbd5e1",
                color: "#475569",
                fontWeight: "bold",
                height: "24px",
              }}
            >
              <th
                style={{
                  padding: "2px 4px",
                  width: "22px",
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
                  width: "38px",
                  textAlign: "center",
                }}
              >
                جولات
              </th>
              <th
                style={{
                  padding: "2px 4px",
                  width: "60px",
                  textAlign: "center",
                }}
              >
                تكرار
              </th>
              {showWeightsColumn && (
                <th
                  style={{
                    padding: "2px 4px",
                    width: "60px",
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
                  height: "26px",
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
                        background: `rgba(${rgb}, 0.08)`,
                        color: themeColor,
                        padding: "1px 5px",
                        borderRadius: "4px",
                        fontWeight: "800",
                        fontSize: "9.5px",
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
                          borderBottom: "1.5px dashed #cbd5e1",
                          display: "inline-block",
                          height: "10px",
                          width: "45px",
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
            padding: "6px 12px",
            marginTop: "auto",
            fontSize: "9px",
            color: "#64748b",
            display: "flex",
            alignItems: "center",
            borderTop: "1px solid #f1f5f9",
            boxSizing: "border-box",
            height: "24px",
          }}
        >
          <span>ملاحظات:</span>
          <span
            style={{
              borderBottom: "1px dashed #cbd5e1",
              flex: 1,
              marginRight: "6px",
              height: "10px",
            }}
          ></span>
        </div>
      </div>
    );
  };

  // Helper to render a Placeholder Card
  const renderBlankWorkoutCard = (label, maxExercises = 8) => {
    const blankRows = Array(maxExercises).fill({
      name: "",
      sets: "",
      reps: "",
    });
    return (
      <div
        style={{
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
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
            height: "30px",
            display: "flex",
            alignItems: "center",
            justify: "space-between",
            borderBottom: "2px solid #64748b",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              background: "#64748b",
              color: "white",
              fontWeight: "900",
              fontSize: "11px",
              padding: "0 16px 0 12px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              clipPath: "polygon(16px 0, 100% 0, 100% 100%, 0 100%)",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              style={{
                width: "12px",
                height: "12px",
                marginLeft: "4px",
                display: "inline-block",
              }}
            >
              <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
            </svg>
            {label}
          </div>
          <div
            style={{
              color: "#94a3b8",
              fontSize: "9px",
              paddingLeft: "12px",
              fontWeight: "bold",
            }}
          >
            التركيز:{" "}
            <span
              style={{
                borderBottom: "1px dashed #94a3b8",
                display: "inline-block",
                width: "60px",
                height: "10px",
                verticalAlign: "bottom",
              }}
            ></span>
          </div>
        </div>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "right",
            fontSize: "10px",
            tableLayout: "fixed",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#f8fafc",
                borderBottom: "1.5px solid #cbd5e1",
                color: "#64748b",
                fontWeight: "bold",
                height: "24px",
              }}
            >
              <th
                style={{
                  padding: "2px 4px",
                  width: "22px",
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
                  width: "38px",
                  textAlign: "center",
                }}
              >
                جولات
              </th>
              <th
                style={{
                  padding: "2px 4px",
                  width: "60px",
                  textAlign: "center",
                }}
              >
                تكرار
              </th>
              {showWeightsColumn && (
                <th
                  style={{
                    padding: "2px 4px",
                    width: "60px",
                    textAlign: "center",
                  }}
                >
                  أداء
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {blankRows.map((ex, exIdx) => (
              <tr
                key={exIdx}
                style={{ borderBottom: "1px solid #f1f5f9", height: "26px" }}
              >
                <td
                  style={{
                    padding: "2px 4px",
                    textAlign: "center",
                    color: "#cbd5e1",
                    fontWeight: "bold",
                  }}
                >
                  {String(exIdx + 1).padStart(2, "0")}
                </td>
                <td style={{ padding: "2px 4px" }}></td>
                <td style={{ padding: "2px 4px" }}></td>
                <td style={{ padding: "2px 4px" }}></td>
                {showWeightsColumn && <td style={{ padding: "2px 4px" }}></td>}
              </tr>
            ))}
          </tbody>
        </table>
        <div
          style={{
            padding: "6px 12px",
            marginTop: "auto",
            fontSize: "9px",
            color: "#cbd5e1",
            display: "flex",
            alignItems: "center",
            borderTop: "1px solid #f1f5f9",
            boxSizing: "border-box",
            height: "24px",
          }}
        >
          <span>ملاحظات:</span>
          <span
            style={{
              borderBottom: "1px dashed #cbd5e1",
              flex: 1,
              marginRight: "6px",
              height: "10px",
            }}
          ></span>
        </div>
      </div>
    );
  };

  // Helper to render the QR Card
  // const renderQrCard = () => {
  //   return (
  //     <div style={{ border: "1px solid #cbd5e1", borderRadius: "8px", background: "white", overflow: "hidden", display: "flex", flexDirection: "column", height: "350px", boxSizing: "border-box" }}>

  //       <div style={{ background: "#1e293b", height: "30px", display: "flex", alignItems: "center", justify: "flex-start", borderBottom: `2px solid ${themeColor}`, boxSizing: "border-box" }}>
  //         <div style={{ background: themeColor, color: "white", fontWeight: "900", fontSize: "11px", padding: "0 16px 0 12px", height: "100%", display: "flex", alignItems: "center", clipPath: "polygon(16px 0, 100% 0, 100% 100%, 0 100%)" }}>
  //           <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "12px", height: "12px", marginLeft: "4px", display: "inline-block" }}>
  //             <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
  //           </svg>
  //           كود الـ QR / الملاحظات
  //         </div>
  //       </div>
  //       <div style={{ padding: "12px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flex: 1 }}>
  //         {showQrCode ? (
  //           <div style={{ border: `1.5px dashed ${themeColor}`, borderRadius: "8px", padding: "12px", textAlign: "center", background: `rgba(${rgb}, 0.015)`, display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", width: "85%" }}>
  //             <div style={{ background: "white", border: "1px solid #e2e8f0", padding: "6px", borderRadius: "6px", width: "100px", height: "100px", display: "flex", alignItems: "center", justify: "center", justifyContent: "center", boxSizing: "border-box" }}>
  //               <img src={qrCodeImageUrl} alt="Curriculum QR" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
  //             </div>
  //             <span style={{ fontSize: "9px", fontWeight: "900", color: themeColor }}>
  //               امسح الرمز لعرض المنهج التفاعلي
  //             </span>
  //           </div>
  //         ) : (
  //           <div style={{ width: "85%", height: "130px", border: "1.5px dashed #cbd5e1", borderRadius: "8px", display: "flex", alignItems: "center", justify: "center", justifyContent: "center", color: "#94a3b8", fontSize: "11px" }}>
  //             كود الـ QR غير مفعّل
  //           </div>
  //         )}
  //       </div>
  //       <div style={{ padding: "12px", borderTop: "1px solid #f1f5f9", display: "flex", flexDirection: "column", gap: "6px", marginTop: "auto", boxSizing: "border-box", height: "75px" }}>
  //         <div style={{ border-bottom: "1px dashed #cbd5e1", height: "14px" }}></div>
  //         <div style={{ border-bottom: "1px dashed #cbd5e1", height: "14px" }}></div>
  //         <div style={{ border-bottom: "1px dashed #cbd5e1", height: "14px" }}></div>
  //       </div>
  //     </div>
  //   );
  // };

  const renderQrCard = () => {
    return (
      <div
        style={{
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
          background: "white",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          boxSizing: "border-box",
        }}
      >
        {/* الهيدر العلوي */}
        <div
          style={{
            background: "#1e293b",
            height: "30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            borderBottom: `2px solid ${themeColor}`,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              background: themeColor,
              color: "white",
              fontWeight: "900",
              fontSize: "11px",
              padding: "0 16px 0 12px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              clipPath: "polygon(16px 0, 100% 0, 100% 100%, 0 100%)",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              style={{
                width: "12px",
                height: "12px",
                marginLeft: "4px",
                display: "inline-block",
              }}
            >
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
            </svg>
            كود الـ QR / الملاحظات
          </div>
        </div>

        {/* منطقة الـ QR كود */}
        <div
          style={{
            padding: "12px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
          }}
        >
          {showQrCode ? (
            <div
              style={{
                border: `1.5px dashed ${themeColor}`,
                borderRadius: "8px",
                padding: "12px",
                textAlign: "center",
                background: `rgba(${rgb}, 0.015)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                width: "85%",
              }}
            >
              <div
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  padding: "6px",
                  borderRadius: "6px",
                  width: "100px",
                  height: "100px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxSizing: "border-box",
                }}
              >
                <img
                  src={qrCodeImageUrl}
                  alt="Curriculum QR"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: "9px",
                  fontWeight: "900",
                  color: themeColor,
                }}
              >
                امسح الرمز لعرض المنهج التفاعلي
              </span>
            </div>
          ) : (
            <div
              style={{
                width: "85%",
                height: "130px",
                border: "1.5px dashed #cbd5e1",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#94a3b8",
                fontSize: "11px",
              }}
            >
              كود الـ QR غير مفعّل
            </div>
          )}
        </div>

        {/* أسطر الملاحظات في الأسفل */}
        <div
          style={{
            padding: "12px",
            borderTop: "1px solid #f1f5f9",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            marginTop: "auto",
            boxSizing: "border-box",
            height: "75px",
          }}
        >
          <div
            style={{ borderBottom: "1px dashed #cbd5e1", height: "14px" }}
          ></div>
          <div
            style={{ borderBottom: "1px dashed #cbd5e1", height: "14px" }}
          ></div>
          <div
            style={{ borderBottom: "1px dashed #cbd5e1", height: "14px" }}
          ></div>
        </div>
      </div>
    );
  };

  return (
    <div id="print-area-wrapper" style={{ width: "100%", background: "white" }}>
      <style>{`
        @page {
          size: A4;
          margin: 0mm;
        }
        @media print {
          body {
            background: white;
            color: #0f172a;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .a4-print-page {
            page-break-after: always !important;
            break-after: page !important;
            box-shadow: none !important;
          }
          .a4-print-page:last-child {
            page-break-after: avoid !important;
break-after: avoid-page !important;
          }
        }
      `}</style>

      <div
        id="print-area"
        style={{
          direction: "rtl",
          fontFamily: "Cairo, sans-serif",
          width: "100%",
          background: "white",
          color: "#0f172a",
          padding: 0,
        }}
      >
        {chunkedPages.map((pageDays, pageIdx) => {
          const hasQrCard = pageDays.length < 4;
          const maxExercises = Math.max(
            5,
            ...pageDays.map((d) => d.exercises?.length || 0)
          );

          const qrBadgeHTML =
            showQrCode && !hasQrCard ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(255, 255, 255, 0.15)",
                  padding: "5px 8px",
                  borderRadius: "6px",
                  border: "1.5px solid rgba(255, 255, 255, 0.25)",
                  height: "50px",
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    background: "white",
                    padding: "2px",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "38px",
                    height: "38px",
                    boxSizing: "border-box",
                  }}
                >
                  <img
                    src={qrCodeImageUrl}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    textAlign: "right",
                    color: "white",
                  }}
                >
                  <span
                    style={{
                      fontSize: "8.5px",
                      fontWeight: "900",
                      lineHeight: "1.1",
                    }}
                  >
                    المنهج التفاعلي
                  </span>
                  <span
                    style={{
                      fontSize: "6.5px",
                      fontWeight: "bold",
                      color: "#cbd5e1",
                      marginTop: "2px",
                    }}
                  >
                    امسح الرمز
                  </span>
                </div>
              </div>
            ) : null;

          const qrBadgeCleanHTML =
            showQrCode && !hasQrCard ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#f8fafc",
                  padding: "5px 8px",
                  borderRadius: "6px",
                  border: "1.5px solid #e2e8f0",
                  height: "50px",
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    background: "white",
                    padding: "2px",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "38px",
                    height: "38px",
                    boxSizing: "border-box",
                    border: "1px solid #cbd5e1",
                  }}
                >
                  <img
                    src={qrCodeImageUrl}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    textAlign: "right",
                    color: "#1e293b",
                  }}
                >
                  <span
                    style={{
                      fontSize: "8.5px",
                      fontWeight: "900",
                      lineHeight: "1.1",
                      color: themeColor,
                    }}
                  >
                    المنهج التفاعلي
                  </span>
                  <span
                    style={{
                      fontSize: "6.5px",
                      fontWeight: "bold",
                      color: "#64748b",
                      marginTop: "2px",
                    }}
                  >
                    امسح الرمز
                  </span>
                </div>
              </div>
            ) : null;

          // ── Header / Cover ──────────────────────────────────────────────────
          let headerHTML = null;
          if (coverType === "image") {
            headerHTML = (
              <div
                style={{
                  position: "relative",
                  height: "80px",
                  width: "100%",
                  borderRadius: "8px",
                  overflow: "hidden",
                  marginBottom: "16px",
                  boxSizing: "border-box",
                }}
              >
                <img
                  src={gym?.courseCoverUrl || "/workout-cover.png"}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    position: "absolute",
                    top: 0,
                    left: 0,
                    zIndex: 1,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    left: 0,
                    bottom: 0,
                    background: `linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(${rgb}, 0.7) 100%)`,
                    zIndex: 2,
                    padding: "12px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    color: "white",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      style={{ width: "28px", height: "28px" }}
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
                          fontSize: "16px",
                          fontWeight: "900",
                          color: "white",
                          lineHeight: "1.1",
                          letterSpacing: "0.5px",
                        }}
                      >
                        {currentGymName.toUpperCase()}
                      </span>
                      <span
                        style={{
                          fontSize: "9.5px",
                          fontWeight: "700",
                          color: "#cbd5e1",
                          letterSpacing: "0.5px",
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
                      gap: "12px",
                      color: "white",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <div
                        style={{
                          textAlign: "left",
                          fontSize: "9px",
                          fontWeight: "800",
                          lineHeight: "1.2",
                        }}
                      >
                        <div style={{ color: "#38bdf8" }}>TRAIN HARD.</div>
                        <div>STAY FOCUSED.</div>
                      </div>
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        style={{
                          width: "24px",
                          height: "24px",
                          color: "white",
                        }}
                      >
                        <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
                      </svg>
                    </div>
                    {qrBadgeHTML}
                  </div>
                </div>
              </div>
            );
          } else if (coverType === "gradient") {
            headerHTML = (
              <div
                style={{
                  position: "relative",
                  height: "80px",
                  width: "100%",
                  borderRadius: "8px",
                  overflow: "hidden",
                  marginBottom: "16px",
                  boxSizing: "border-box",
                  background: `linear-gradient(135deg, ${themeColor} 0%, #1f2937 100%)`,
                  padding: "12px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  color: "white",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="3"
                    style={{ width: "28px", height: "28px" }}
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
                        fontSize: "16px",
                        fontWeight: "900",
                        color: "white",
                        lineHeight: "1.1",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {currentGymName.toUpperCase()}
                    </span>
                    <span
                      style={{
                        fontSize: "9.5px",
                        fontWeight: "700",
                        color: "#cbd5e1",
                        letterSpacing: "0.5px",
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
                    gap: "12px",
                    color: "white",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <div
                      style={{
                        textAlign: "left",
                        fontSize: "9px",
                        fontWeight: "800",
                        lineHeight: "1.2",
                      }}
                    >
                      <div style={{ color: "#38bdf8" }}>TRAIN HARD.</div>
                      <div>STAY FOCUSED.</div>
                    </div>
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      style={{ width: "24px", height: "24px", color: "white" }}
                    >
                      <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
                    </svg>
                  </div>
                  {qrBadgeHTML}
                </div>
              </div>
            );
          } else {
            headerHTML = (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: `2.5px solid ${themeColor}`,
                  paddingBottom: "8px",
                  marginBottom: "16px",
                  width: "100%",
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={themeColor}
                    strokeWidth="3"
                    style={{ width: "32px", height: "32px" }}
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
                        fontSize: "18px",
                        fontWeight: "900",
                        color: themeColor,
                        lineHeight: "1.1",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {currentGymName.toUpperCase()}
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: "800",
                        color: "#1e293b",
                        letterSpacing: "0.5px",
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
                    gap: "12px",
                    color: "#475569",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <div
                      style={{
                        textAlign: "left",
                        fontSize: "9px",
                        fontWeight: "800",
                        lineHeight: "1.2",
                      }}
                    >
                      <div style={{ color: themeColor }}>TRAIN HARD.</div>
                      <div style={{ color: "#1e293b" }}>STAY FOCUSED.</div>
                    </div>
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      style={{
                        width: "24px",
                        height: "24px",
                        color: themeColor,
                      }}
                    >
                      <path d="M5 9h2v6H5V9zm12 0h2v6h-2V9zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM7 11h10v2H7v-2z" />
                    </svg>
                  </div>
                  {qrBadgeCleanHTML}
                </div>
              </div>
            );
          }

          // ── Profile cards HTML (Row of 3 cards) ────────────────────────────
          const profileCardsHTML = (
            <div
              style={{
                display: "flex",
                gap: "12px",
                marginBottom: "16px",
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              {/* Athlete Profile Card */}
              <div
                style={{
                  flex: 1,
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  background: "white",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  height: "120px",
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    background: "#1e293b",
                    height: "24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      background: themeColor,
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "10px",
                      padding: "0 12px",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      clipPath: "polygon(12px 0, 100% 0, 100% 100%, 0 100%)",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      style={{
                        width: "11px",
                        height: "11px",
                        marginLeft: "4px",
                      }}
                    >
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                    ملف اللاعب
                  </div>
                </div>
                <div
                  style={{
                    padding: "6px 10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                    fontSize: "9.5px",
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
                        paddingBottom: "1px",
                        display: "inline-block",
                        width: "70%",
                      }}
                    >
                      {printPlan.member?.name || ""}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <div style={{ flex: 1 }}>
                      العمر:{" "}
                      <span
                        style={{
                          borderBottom: "1px dashed #cbd5e1",
                          display: "inline-block",
                          width: "50%",
                          height: "11px",
                        }}
                      ></span>
                    </div>
                    <div style={{ flex: 1 }}>
                      الجنس:{" "}
                      <span
                        style={{
                          borderBottom: "1px dashed #cbd5e1",
                          display: "inline-block",
                          width: "50%",
                          height: "11px",
                        }}
                      ></span>
                    </div>
                  </div>
                  <div
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    الهدف:{" "}
                    <span
                      style={{
                        borderBottom: "1px dashed #cbd5e1",
                        display: "inline-block",
                        width: "75%",
                        height: "11px",
                      }}
                    ></span>
                  </div>
                  <div
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    المستوى:{" "}
                    <span
                      style={{
                        borderBottom: "1px dashed #cbd5e1",
                        display: "inline-block",
                        width: "70%",
                        height: "11px",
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
                  borderRadius: "8px",
                  background: "white",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  height: "120px",
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    background: "#1e293b",
                    height: "24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      background: themeColor,
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "10px",
                      padding: "0 12px",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      clipPath: "polygon(12px 0, 100% 0, 100% 100%, 0 100%)",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      style={{
                        width: "11px",
                        height: "11px",
                        marginLeft: "4px",
                      }}
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                    </svg>
                    الكابتن والمنهاج
                  </div>
                </div>
                <div
                  style={{
                    padding: "8px 10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    fontSize: "9.5px",
                    color: "#334155",
                  }}
                >
                  <div>
                    اسم الكابتن:{" "}
                    <span style={{ fontWeight: "bold" }}>
                      {managerName || "غير محدد"}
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
                      {gymPhone || "غير محدد"}
                    </span>
                  </div>
                  <div>
                    تاريخ المنهج:{" "}
                    <span style={{ fontWeight: "bold" }}>
                      {issueDate}
                    </span>
                  </div>
                </div>
              </div>

              {/* Trainer Notes Card */}
              <div
                style={{
                  flex: 1,
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  background: "white",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  height: "120px",
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    background: "#1e293b",
                    height: "24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      background: themeColor,
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "10px",
                      padding: "0 12px",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      clipPath: "polygon(12px 0, 100% 0, 100% 100%, 0 100%)",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      style={{
                        width: "11px",
                        height: "11px",
                        marginLeft: "4px",
                      }}
                    >
                      <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                    </svg>
                    توصيات الكابتن
                  </div>
                </div>
                <div
                  style={{
                    padding: "6px 10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    fontSize: "9px",
                    color: "#475569",
                    overflow: "hidden",
                    flex: 1,
                  }}
                >
                  {showNotes && printPlan.notes ? (
                    <div
                      style={{
                        lineHeight: "1.3",
                        fontSize: "8.5px",
                        height: "80px",
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitLineClamp: 6,
                        WebkitBoxOrient: "vertical",
                      }}
                    >
                      {printPlan.notes}
                    </div>
                  ) : (
                    <>
                      <div
                        style={{
                          borderBottom: "1px dashed #cbd5e1",
                          height: "14px",
                          marginTop: "2px",
                        }}
                      ></div>
                      <div
                        style={{
                          borderBottom: "1px dashed #cbd5e1",
                          height: "14px",
                        }}
                      ></div>
                      <div
                        style={{
                          borderBottom: "1px dashed #cbd5e1",
                          height: "14px",
                        }}
                      ></div>
                    </>
                  )}
                </div>
              </div>
            </div>
          );

          const card1 = pageDays[0]
            ? renderWorkoutCard(pageDays[0], maxExercises)
            : renderBlankWorkoutCard("WORKOUT A", maxExercises);
          const card2 = pageDays[1]
            ? renderWorkoutCard(pageDays[1], maxExercises)
            : renderBlankWorkoutCard("WORKOUT B", maxExercises);
          const card3 = pageDays[2]
            ? renderWorkoutCard(pageDays[2], maxExercises)
            : renderBlankWorkoutCard("WORKOUT C", maxExercises);
          const card4 = hasQrCard
            ? renderQrCard()
            : pageDays[3]
              ? renderWorkoutCard(pageDays[3], maxExercises)
              : renderBlankWorkoutCard("WORKOUT D", maxExercises);

          // ── Footer ──────────────────────────────────────────────────────────
          const footerHTML = (
            <div
              style={{
                borderTop: "1.5px solid #cbd5e1",
                paddingTop: "8px",
                display: "flex",
                justifyContent: "space-between",
                fontSize: "8.5px",
                color: "#475569",
                fontWeight: "800",
                width: "calc(100% - 48px)",
                boxSizing: "border-box",
                position: "absolute",
                bottom: "24px",
                left: "24px",
                right: "24px",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ width: "10px", height: "10px", color: themeColor }}
                >
                  <path d="M19 5h-2V3H7v2H5C3.9 5 3 5.9 3 7v1c0 2.55 1.92 4.67 4.41 4.96C8.4 14.22 10 15 12 15s3.6-.78 4.59-2.04C19.08 12.67 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.45 5 9.33 5 8zm14 0c0 1.33-.84 2.45-2 2.82V7h2v1z" />
                </svg>
                <span>
                  الاستمرارية تبني القوة (CONSISTENCY BUILDS STRENGTH)
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  borderRight: "1.5px solid #cbd5e1",
                  borderLeft: "1.5px solid #cbd5e1",
                  padding: "0 16px",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ width: "10px", height: "10px", color: themeColor }}
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <span>الانضباط يصنع النتائج (DISCIPLINE CREATES RESULTS)</span>
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ width: "10px", height: "10px", color: themeColor }}
                >
                  <path d="M7 2v11h3v9l7-12h-4l4-8z" />
                </svg>
                <span>كن أقوى من الأمس (BE STRONGER THAN YESTERDAY)</span>
              </div>
            </div>
          );

          return (
            <div
              key={pageIdx}
              className="a4-print-page"
              style={{
                direction: "rtl",
                fontFamily: "'Cairo', 'Outfit', sans-serif",
                width: "794px",
                height: "1123px",
                background: "white",
                color: "#0f172a",
                padding: "24px",
                boxSizing: "border-box",
                position: "relative",
                margin: "0 auto 20px auto",
                boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
              }}
            >
              <div>
                {headerHTML}
                {profileCardsHTML}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "16px",
                    width: "100%",
                    boxSizing: "border-box",
                  }}
                >
                  {card1}
                  {card2}
                  {card3}
                  {card4}
                </div>
              </div>
              {footerHTML}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PrintArea;
