"use client";

import React, { useState, useEffect, useRef } from "react";
import FlotingTimerModalButton from "./flootingbt";
import TrainEnd from "./trainEnd";
import Link from "next/link";

const Musclus = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.8em"
    height="1.8em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M2.018 20.305c1.129 1.615 6.041 2.882 8.362-.14c2.51 1.2 6.649.828 10.02-1.052c.468-.26.911-.59 1.183-1.054c.613-1.045.627-2.495-.491-4.634c-1.865-4.654-5.218-8.74-6.572-10.383c-.278-.253-2.051-.613-3.133-.96c-.478-.147-1.367-.245-2.43 1.157c-.505.664-2.796 2.297.11 3.394c.451.115.782.326 2.837-.049c.267-.046.935 0 1.406.826l.984 1.407a.96.96 0 0 1 .169.44c.172 1.499.166 3.375 1.002 4.326c-1.29-.934-4.664-2.042-7.206 1.112M2.002 12.94a6.714 6.714 0 0 1 8.416-.418"
    />
  </svg>
);

export const AlarmClockICon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 21 21"
  >
    <path d="M0 0h21v21H0z" fill="none" />
    <g
      fill="none"
      fillRule="evenodd"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11.5 4.565h-2a6 6 0 0 0-6 6V12.5a6 6 0 0 0 6 6h2a6 6 0 0 0 6-6v-1.935a6 6 0 0 0-6-6m3.032-1.068c.884-.639 2.089-.71 2.968.003c.906.734 1.258 1.96.822 2.969M6.532 3.544C5.642 2.862 4.4 2.77 3.5 3.5c-.906.734-1.258 1.96-.822 2.97" />
      <path d="M10.5 7.5v4H14M5 17l-2 2m13-2l2 2" />
    </g>
  </svg>
);

const Constainer = ({ children }) => {
  return (
    <div className="w-full h-full flex-col flex items-center  gap-3 max-w-[500px] mx-auto px-4">
      {children}
    </div>
  );
};

const CallToClickIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="2.3em"
    height="2.3em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,20a9,9,0,1,1,9-9A9,9,0,0,1,12,21Z"
      transform="matrix(0 0 0 0 12 12)"
    >
      <animateTransform
        id="SVGBGG9rcpE"
        attributeName="transform"
        begin="0;SVGryjChH5y.end"
        calcMode="spline"
        dur="1.2s"
        keySplines=".52,.6,.25,.99"
        type="translate"
        values="12 12;0 0"
      />
      <animateTransform
        additive="sum"
        attributeName="transform"
        begin="0;SVGryjChH5y.end"
        calcMode="spline"
        dur="1.2s"
        keySplines=".52,.6,.25,.99"
        type="scale"
        values="0;1"
      />
      <animate
        attributeName="opacity"
        begin="0;SVGryjChH5y.end"
        calcMode="spline"
        dur="1.2s"
        keySplines=".52,.6,.25,.99"
        values="1;0"
      />
    </path>
    <path
      fill="currentColor"
      d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,20a9,9,0,1,1,9-9A9,9,0,0,1,12,21Z"
      transform="matrix(0 0 0 0 12 12)"
    >
      <animateTransform
        id="SVG0KQtjdtU"
        attributeName="transform"
        begin="SVGBGG9rcpE.begin+0.2s"
        calcMode="spline"
        dur="1.2s"
        keySplines=".52,.6,.25,.99"
        type="translate"
        values="12 12;0 0"
      />
      <animateTransform
        additive="sum"
        attributeName="transform"
        begin="SVGBGG9rcpE.begin+0.2s"
        calcMode="spline"
        dur="1.2s"
        keySplines=".52,.6,.25,.99"
        type="scale"
        values="0;1"
      />
      <animate
        attributeName="opacity"
        begin="SVGBGG9rcpE.begin+0.2s"
        calcMode="spline"
        dur="1.2s"
        keySplines=".52,.6,.25,.99"
        values="1;0"
      />
    </path>
    <path
      fill="currentColor"
      d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,20a9,9,0,1,1,9-9A9,9,0,0,1,12,21Z"
      transform="matrix(0 0 0 0 12 12)"
    >
      <animateTransform
        id="SVGryjChH5y"
        attributeName="transform"
        begin="SVGBGG9rcpE.begin+0.4s"
        calcMode="spline"
        dur="1.2s"
        keySplines=".52,.6,.25,.99"
        type="translate"
        values="12 12;0 0"
      />
      <animateTransform
        additive="sum"
        attributeName="transform"
        begin="SVGBGG9rcpE.begin+0.4s"
        calcMode="spline"
        dur="1.2s"
        keySplines=".52,.6,.25,.99"
        type="scale"
        values="0;1"
      />
      <animate
        attributeName="opacity"
        begin="SVGBGG9rcpE.begin+0.4s"
        calcMode="spline"
        dur="1.2s"
        keySplines=".52,.6,.25,.99"
        values="1;0"
      />
    </path>
  </svg>
);
const DoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="2.3em"
    height="2.3em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <path d="M13 20.303a2.64 2.64 0 0 1-2.59-.335C7.59 17.858 2 13.035 2 8.694C2 5.826 4.105 3.5 7 3.5c1.5 0 3 .5 5 2.5c2-2 3.5-2.5 5-2.5c2.895 0 5 2.326 5 5.194q-.002.648-.157 1.306" />
      <path d="M14 17s1 0 2 2c0 0 3.177-5 6-6" />
    </g>
  </svg>
);
const TrainCard = ({
  name,
  sets,
  reps,
  rest,
  onRestClick,
  done,
  onToggle,
  cardNumber,
  elRef,
}) => {
  const [completing, setCompleting] = React.useState(false);

  const handleCheck = () => {
    if (done) {
      // unchecking — instant, no fanfare
      onToggle();
      return;
    }
    setCompleting(true);
    setTimeout(() => {
      setCompleting(false);
      onToggle();
    }, 480);
  };

  return (
    <div
      ref={elRef}
      className="flex w-full flex-col gap-4 justify-center bg-[#161717] p-4 w-full rounded-4xl"
      style={{
        opacity: done ? 0.55 : 1,
        transition: "opacity 0.35s ease",
        border: `1px solid ${done ? "#bbff0044" : "#323535"}`,
        height: "224px",
        animation: completing ? "cardFlash 0.48s ease forwards" : "none",
      }}
    >
      <div className="flex w-full justify-between items-center">
        <div className="flex flex-col items-start gap-2">
          {/* Number badge */}
          <span
            className="text-xs font-bold px-2 py-[2px] rounded-full"
            style={{
              background: done ? "#bbff0022" : "#bbff0015",
              color: done ? "#bbff00" : "#bbff0088",
              border: "1px solid #bbff0030",
              letterSpacing: "0.05em",
            }}
          >
            #{String(cardNumber).padStart(2, "0")}
          </span>
          <h1 className="text-xl font-semibold text-[#fff]">{name}</h1>
          <div className="text-sm flex gap-3">
            <p className="text-[#bbff00] p-1 px-2 bg-[#0b0b0b] rounded-xl border border-[#323535]">
              سيتات : {sets}
            </p>
            <p className="text-[#bbff00] p-1 px-2 bg-[#0b0b0b] rounded-xl border border-[#323535]">
              تكرار : {reps}
            </p>
          </div>
        </div>

        {/* Checkbox */}
        <div
          onClick={handleCheck}
          className="cursor-pointer border-2 rounded-xl w-[50px] h-[50px] flex items-center justify-center transition-all duration-300"
          style={{
            background: done || completing ? "#bbff00" : "#161717",
            borderColor: done || completing ? "#bbff00" : "#323535",
            color: done || completing ? "#0b0b0b" : "#323535",
            animation: completing
              ? "checkPop 0.48s cubic-bezier(0.36,0.07,0.19,0.97) forwards"
              : "none",
          }}
        >
          {done || completing ? <DoneIcon /> : <CallToClickIcon />}
        </div>
      </div>

      <div
        onClick={() => onRestClick && onRestClick(rest)}
        className="flex w-full text-xl cursor-pointer active:opacity-70 bg-[#202222] text-[#bbff00] h-[50px] rounded-2xl items-center justify-center gap-1"
      >
        <AlarmClockICon />
        راحة {rest} ثانية
      </div>
    </div>
  );
};

const slideUpStyle = `
  @keyframes slideUpIn {
    from {
      opacity: 0;
      transform: translateY(60px) scale(0.97);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  @keyframes cardFlash {
    0%   { box-shadow: 0 0 0 0 #bbff0000; border-color: #323535; }
    30%  { box-shadow: 0 0 0 12px #bbff0030; border-color: #bbff00; }
    70%  { box-shadow: 0 0 0 6px #bbff0018; border-color: #bbff0088; }
    100% { box-shadow: 0 0 0 0 #bbff0000; border-color: #bbff0044; }
  }
  @keyframes checkPop {
    0%   { transform: scale(1); }
    35%  { transform: scale(1.35); }
    60%  { transform: scale(0.88); }
    80%  { transform: scale(1.12); }
    100% { transform: scale(1); }
  }
  @keyframes slideUpBar {
    from { opacity: 0; transform: translateY(80px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes shopPulse {
    0%   { box-shadow: 0 0 8px #bbff0020;  border-color: #bbff0030; }
    50%  { box-shadow: 0 0 18px #bbff0055; border-color: #bbff0070; }
    100% { box-shadow: 0 0 8px #bbff0020;  border-color: #bbff0030; }
  }
`;

export default function ClientWorkoutView({ plan }) {
  // console.log(plan);
  const timerRef = useRef(null);
  const itemRefs = useRef({});
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [doneSet, setDoneSet] = useState(new Set());
  const [showCelebration, setShowCelebration] = useState(false);
  const [dismissedDays, setDismissedDays] = useState(new Set());
  const [domainname, setDomainname] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      // الحصول على الدومين الأساسي (مثلاً alkhashin.site) من الرابط الحالي
      const host = window.location.host; // يجيب الدومين مع البورت لو كان لوكال
      const hostParts = host.split(".");
      // إذا كان الرابط فيه subdomain (مثل admin.alkhashin.site)، نأخذ الدومين الأساسي فقط
      const baseDomain =
        hostParts.length > 2 ? hostParts.slice(1).join(".") : host;
      setDomainname(baseDomain);
    }
  }, []);

  const handleRestClick = (seconds) => {
    timerRef.current?.openWithDuration(seconds);
  };

  // FLIP animation: record positions → update state → invert → play
  const handleToggleDone = (key) => {
    // Step 1 — First: snapshot every card's Y position
    const snapshots = {};
    Object.entries(itemRefs.current).forEach(([k, el]) => {
      if (el) snapshots[k] = el.getBoundingClientRect().top;
    });

    // Step 2 — Last: update state (triggers reorder)
    setDoneSet((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

    // Steps 3 & 4 — Invert + Play: after React rerenders new order
    requestAnimationFrame(() => {
      Object.entries(itemRefs.current).forEach(([k, el]) => {
        if (!el || snapshots[k] === undefined) return;
        const delta = snapshots[k] - el.getBoundingClientRect().top;
        if (Math.abs(delta) < 1) return;
        // Invert: move el back to where it was visually
        el.style.transition = "none";
        el.style.transform = `translateY(${delta}px)`;
        // Play: glide to new position
        requestAnimationFrame(() => {
          el.style.transition =
            "transform 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
          el.style.transform = "translateY(0)";
        });
      });
    });
  };

  const currentDay = plan.days[selectedDayIndex];

  useEffect(() => {
    if (
      !currentDay ||
      !Array.isArray(currentDay.exercises) ||
      currentDay.exercises.length === 0
    )
      return;
    const isAllDone = currentDay.exercises.every((ex, i) =>
      doneSet.has(`${selectedDayIndex}-${i}`)
    );

    if (isAllDone) {
      if (!dismissedDays.has(selectedDayIndex)) {
        const t = setTimeout(() => {
          setShowCelebration(true);
        }, 1100);
        return () => clearTimeout(t);
      }
    } else {
      setDismissedDays((prev) => {
        if (prev.has(selectedDayIndex)) {
          const next = new Set(prev);
          next.delete(selectedDayIndex);
          return next;
        }
        return prev;
      });
      setShowCelebration(false);
    }
  }, [doneSet, selectedDayIndex, currentDay, dismissedDays]);

  // Sort: undone first, done at bottom — animate reorder
  const sortedExercises =
    currentDay && Array.isArray(currentDay.exercises)
      ? [
          ...currentDay.exercises.map((ex, i) => ({
            ...ex,
            _key: `${selectedDayIndex}-${i}`,
            _origIdx: i,
          })),
        ].sort((a, b) => {
          const aDone = doneSet.has(a._key) ? 1 : 0;
          const bDone = doneSet.has(b._key) ? 1 : 0;
          return aDone - bDone;
        })
      : [];

  const isAllDone =
    sortedExercises.length > 0 &&
    sortedExercises.every((ex) => doneSet.has(ex._key));

  return (
    <>
      <div className="w-full h-full bg-[#121414] min-h-screen relative pb-30">
        {!isAllDone && <FlotingTimerModalButton ref={timerRef} />}
        <div className=" w-full bg-[#161717]  ">
          <div className="flex justify-between items-center max-w-[500px] mx-auto px-4 py-4">
            <h1 className="text-2xl font-semibold text-[#bbff00]">
              {plan.gym.name}
            </h1>
            <div className="flex w-10 h-10 rounded-full overflow-hidden">
              <img src="/images/logo.png" alt="logo" className="w-full " />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 mt-5">
          <Constainer>
            <div className="flex flex-col w-full ">
              {/* <!-- From Uiverse.io by Masoodaykhan -->  */}

              <div className="flex mb-5 justify-between items-center w-full">
                <h4 className="text-xl flex font-semibold text-[#bbff00] ">
                  المنهاج التدريبي
                </h4>
                <a
                  href={`http${window?.location?.hostname === "localhost" ? "" : "s"}://${plan.gym.uniquename}.${domainname}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  style={{ WebkitTouchCallout: "none" }}
                  className="select-none font-sans transition duration-300 hover:duration-300 active:text-[var(--accent-text-solid)] active:scale-90 active:bg-gradient-to-r active:from-[#bbff00] active:to-[#bbff00] flex justify-center gap-2 items-center shadow-xl text-lg text-gray-50 bg-[#161717] backdrop-blur-md lg:font-semibold isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-emerald-500 hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-4 py-2 overflow-hidden border-2 rounded-full group"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 19"
                    className="w-8 h-8 justify-end bg-gray-50 group-hover:rotate-90 group-active:rotate-90 group-hover:bg-gray-50 text-gray-50 ease-linear duration-300 rounded-full border border-gray-700 group-hover:border-none p-2 rotate-45"
                  >
                    <path
                      className="fill-gray-800 group-hover:fill-gray-800"
                      d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
                    />
                  </svg>
                  متجر المكملات
                </a>
              </div>

              <h1 className="text-4xl font-semibold text-white">
                أهلا البطل {plan.member?.name}
              </h1>
              <p className="text-[#757575] text-lg">
                جاهز لبدأ حصة تدريبة قوية اليوم؟{" "}
              </p>
            </div>
            <div className="flex w-full flex-col gap-4 bg-[#161717] border border-[#323535] p-4   h-[180px] w-full rounded-4xl">
              <div className="flex w-full justify-between">
                <h4 className="text-xl font-semibold text-white ">
                  {plan.title}
                </h4>
                <p className="text-white">{plan.createdAt.slice(0, 10)}</p>
              </div>
              <div className=" w-full h-[100px] gap-4 border border-[#bbff0066] bg-[#bbff0008] rounded-xl flex  items-center  px-4">
                <div className="w-[10%] text-[#bbff00]">
                  <Musclus />
                </div>
                <div className="w-full h-full text-start py-4">
                  <p className="text-[#686b6b] text-2xl line-clamp-2">
                    {plan.notes}
                  </p>
                </div>
              </div>
            </div>
          </Constainer>

          {/* Day Tabs */}
          <div className="flex gap-3 items-center w-full max-w-[500px] h-[80px] px-4 overflow-x-auto no-scroll-bar scroll-smooth">
            {plan.days.map((day, index) => {
              const active = index === selectedDayIndex;
              return (
                <button
                  key={day.id ?? index}
                  onClick={() => {
                    if (index !== selectedDayIndex) {
                      setSelectedDayIndex(index);
                      setAnimKey((k) => k + 1);
                    }
                  }}
                  className="flex shrink-0 min-w-max h-12 px-4 border rounded-2xl items-center justify-center transition-all duration-200"
                  style={{
                    background: active ? "#bbff00" : "#161717",
                    borderColor: active ? "#bbff00" : "#323535",
                    color: active ? "#0b0b0b" : "#ffffff",
                  }}
                >
                  <p className="font-semibold text-xl">{day.dayName}</p>
                </button>
              );
            })}
          </div>

          <style>{slideUpStyle}</style>
          <Constainer>
            {sortedExercises.length > 0 ? (
              sortedExercises.map((item, idx) => (
                <div
                  key={`${animKey}-${item._key}`}
                  style={{
                    animation: `slideUpIn 0.45s cubic-bezier(0.22, 0.61, 0.36, 1) both`,
                    animationDelay: `${idx * 60}ms`,
                    width: "100%",
                  }}
                >
                  <TrainCard
                    elRef={(el) => {
                      itemRefs.current[item._key] = el;
                    }}
                    name={item.name}
                    sets={item.sets}
                    reps={item.reps}
                    time={item.time}
                    rest={item.rest ?? 60}
                    onRestClick={handleRestClick}
                    done={doneSet.has(item._key)}
                    onToggle={() => handleToggleDone(item._key)}
                    cardNumber={item._origIdx + 1}
                  />
                </div>
              ))
            ) : (
              <p className="text-[#686b6b] text-center py-6">
                لا توجد تمارين لهذا اليوم
              </p>
            )}
          </Constainer>
        </div>

        {showCelebration && (
          <TrainEnd
            todayName={currentDay?.dayName}
            nextDayName={plan.days[selectedDayIndex + 1]?.dayName}
            onClose={() => {
              setDismissedDays((prev) => {
                const next = new Set(prev);
                next.add(selectedDayIndex);
                return next;
              });
              setShowCelebration(false);
            }}
          />
        )}

        {/* Floating action bar — stays visible while all exercises are done */}
        {isAllDone && (
          <div
            style={{
              position: "fixed",
              bottom: "24px",
              // left: "47%",
              right: "10px",
              transform: "translateX(-50%)",
              zIndex: 300,
              display: "flex",
              gap: "10px",
              padding: "10px 14px",
              background: "#1a1c1c",
              border: "1px solid #2d3030",
              borderRadius: "24px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px #bbff0020",
              animation:
                "slideUpBar 0.45s cubic-bezier(0.22, 0.61, 0.36, 1) both",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Reset */}
            <button
              onClick={() => {
                setDoneSet((prev) => {
                  const next = new Set(prev);
                  if (currentDay && Array.isArray(currentDay.exercises)) {
                    currentDay.exercises.forEach((_, i) => {
                      next.delete(`${selectedDayIndex}-${i}`);
                    });
                  }
                  return next;
                });
                setShowCelebration(false);
                setDismissedDays((prev) => {
                  const next = new Set(prev);
                  next.delete(selectedDayIndex);
                  return next;
                });
                setAnimKey((k) => k + 1);
              }}
              style={{
                padding: "10px 18px",
                background: "transparent",
                color: "#8a8d90",
                border: "1px solid #2d3030",
                borderRadius: "16px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#bbff0055";
                e.currentTarget.style.color = "#bbff00";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#2d3030";
                e.currentTarget.style.color = "#8a8d90";
              }}
              className="flex justify-center items-center gap-3"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <g
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                >
                  <path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12S6.477 2 12 2a9.98 9.98 0 0 1 7.6 3.5" />
                  <path d="M20 2.5V6h-3.5m-.555 6.358c-.176.626-1.012 1.07-2.682 1.955c-1.615.856-2.422 1.284-3.073 1.112a1.66 1.66 0 0 1-.712-.392C9 14.583 9 13.709 9 11.963c0-1.747 0-2.62.478-3.07c.198-.186.443-.321.712-.393c.65-.172 1.458.256 3.073 1.113c1.67.886 2.506 1.328 2.682 1.955c.073.259.073.531 0 .79" />
                </g>
              </svg>
              إعادة
            </button>
          </div>
        )}
      </div>
    </>
  );
}
