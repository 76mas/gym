"use client";
import { useEffect, useState } from "react";

/* ── Keyframe CSS injected once ── */
const STYLES = `
@keyframes trainend-float {
  0%, 100% { transform: translateY(0px); }
  50%      { transform: translateY(-8px); }
}
@keyframes trainend-pop {
  0%   { transform: scale(0.95) translateY(20px); opacity: 0; }
  100% { transform: scale(1) translateY(0); opacity: 1; }
}
@keyframes trainend-fadein {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes trainend-slideup {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes trainend-wiggle-cw {
  0%, 100% { transform: rotate(1.5deg) translateY(0px); }
  50%      { transform: rotate(3deg) translateY(-4px); }
}
@keyframes trainend-wiggle-ccw {
  0%, 100% { transform: rotate(-1.5deg) translateY(-4px); }
  50%      { transform: rotate(0deg) translateY(0px); }
}
.trainend-trophy  { animation: trainend-float 4s ease-in-out infinite; display: inline-block; }
.trainend-card    { animation: trainend-pop 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
.trainend-overlay { animation: trainend-fadein 0.3s ease both; }
.trainend-item {
  animation: trainend-slideup 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.trainend-wiggle-cw {
  animation: trainend-wiggle-cw 7s ease-in-out infinite;
  display: block;
  width: 100%;
}
.trainend-wiggle-ccw {
  animation: trainend-wiggle-ccw 8s ease-in-out infinite;
  display: block;
  width: 100%;
}
.trainend-delay-1 { animation-delay: 0.08s; }
.trainend-delay-2 { animation-delay: 0.16s; }
.trainend-delay-3 { animation-delay: 0.24s; }
.trainend-delay-4 { animation-delay: 0.32s; }
.trainend-delay-5 { animation-delay: 0.4s; }
`;

export default function TrainEnd({ nextDayName, todayName, onClose }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Inject keyframes once
    if (!document.getElementById("trainend-styles")) {
      const el = document.createElement("style");
      el.id = "trainend-styles";
      el.textContent = STYLES;
      document.head.appendChild(el);
    }
    setMounted(true);

    const audio = new Audio("/sound/short-crowd-cheer.mp3");
    audio.play().catch(err => console.log("Audio play failed", err));
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="trainend-overlay"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(18, 20, 20, 0.85)",
        backdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      {/* Main card */}
      <div
        className="trainend-card"
        style={{
          background: "#161717",
          border: "1px solid #323535",
          borderRadius: "32px",
          padding: "40px 24px 32px",
          maxWidth: "360px",
          width: "100%",
          textAlign: "center",
          boxShadow: "none",
        }}
      >
        {/* Trophy */}
        <div
          className="trainend-trophy trainend-item trainend-delay-1"
          style={{ fontSize: "64px", marginBottom: "12px" }}
        >
          🏆
        </div>

        {/* Title */}
        <h1
          className="trainend-item trainend-delay-2"
          style={{
            fontSize: "26px",
            fontWeight: 800,
            color: "#00f5d4",
            margin: "0 0 6px",
            lineHeight: 1.2,
          }}
        >
          تم التمرين يا وحش! 🔥
        </h1>

        {/* Day done */}
        {todayName && (
          <p
            className="trainend-item trainend-delay-2"
            style={{ color: "#8a8d90", fontSize: "14px", margin: "0 0 28px" }}
          >
            أكملت تمارين {todayName} بنجاح
          </p>
        )}

        <div className="flex flex-col gap-4" style={{ marginBottom: "28px" }}>
          {/* Next workout card */}
          {nextDayName ? (
            <div className="trainend-item trainend-delay-3">
              <div className="trainend-wiggle-cw">
                <div
                  style={{
                    background: "#1e2020",
                    border: "1px solid #2d3030",
                    borderRadius: "20px",
                    padding: "16px 18px",
                    textAlign: "right",
                    transition: "transform 0.2s ease, border-color 0.2s ease",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.02)";
                    e.currentTarget.style.borderColor = "#00f5d455";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.borderColor = "#2d3030";
                  }}
                >
                  <p
                    style={{
                      color: "#8a8d90",
                      fontSize: "12px",
                      marginBottom: "4px",
                    }}
                  >
                    التمرين القادم
                  </p>
                  <p
                    style={{ color: "#ffffff", fontSize: "18px", fontWeight: 700 }}
                  >
                    💪 {nextDayName}
                  </p>
                  <p
                    style={{ color: "#00f5d4", fontSize: "12px", marginTop: "4px" }}
                  >
                    استعد واحجز الموعد بذهنك
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="trainend-item trainend-delay-3">
              <div className="trainend-wiggle-cw">
                <div
                  style={{
                    background: "#1e2020",
                    border: "1px solid #2d3030",
                    borderRadius: "20px",
                    padding: "16px 18px",
                    textAlign: "right",
                    transition: "transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.02)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  <p
                    style={{ color: "#00f5d4", fontSize: "16px", fontWeight: 700 }}
                  >
                    🎯 أكملت جميع أيام التمرين!
                  </p>
                  <p
                    style={{ color: "#8a8d90", fontSize: "12px", marginTop: "4px" }}
                  >
                    استرح واجلس، جسمك يستاهل
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Sleep tip */}
          <div className="trainend-item trainend-delay-4">
            <div className="trainend-wiggle-ccw">
              <div
                style={{
                  background: "#1e2020",
                  border: "1px solid #2d3030",
                  borderRadius: "20px",
                  padding: "16px 18px",
                  textAlign: "right",
                  transition: "transform 0.2s ease, border-color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.borderColor = "#a855f755";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.borderColor = "#2d3030";
                }}
              >
                <p
                  style={{
                    color: "#a855f7",
                    fontSize: "13px",
                    fontWeight: 700,
                    marginBottom: "4px",
                  }}
                >
                  😴 تذكر: النوم أساس النتائج
                </p>
                <p style={{ color: "#8a8d90", fontSize: "12px", lineHeight: 1.6 }}>
                  ٧–٩ ساعات نوم تساعد العضل على الإصلاح والنمو. لا تبخل على نفسك
                  بالراحة.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="trainend-item trainend-delay-5"
          style={{
            width: "100%",
            padding: "16px",
            background: "#00f5d4",
            color: "#121414",
            border: "none",
            borderRadius: "16px",
            fontSize: "16px",
            fontWeight: 800,
            cursor: "pointer",
            letterSpacing: "0.02em",
            transition: "transform 0.2s ease, opacity 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          عظيم! 💪
        </button>
      </div>
    </div>
  );
}
