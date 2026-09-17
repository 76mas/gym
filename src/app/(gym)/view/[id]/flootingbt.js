"use client";
import {
  useState,
  useEffect,
  useRef,
  forwardRef,
  useImperativeHandle,
  useCallback,
} from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { AlarmClockICon } from "./ClinentWorkout";

const PILL_W = 145;
const PILL_H = 52;
const BOX_SIZE = 260;
const BOX_SIZE_RUNNING = 260;

const PlayIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
      d="M3 12v6.967c0 2.31 2.534 3.769 4.597 2.648l3.203-1.742M3 8V5.033c0-2.31 2.534-3.769 4.597-2.648l12.812 6.968a2.998 2.998 0 0 1 0 5.294l-6.406 3.484"
    />
  </svg>
);

const CancelIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12s4.477 10 10 10s10-4.477 10-10m-7 3L9 9m0 6l6-6"
    />
  </svg>
);

const StopIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M9 18l-2 0l0 -12l2 0l0 12M15 6l2 0l0 12l-2 0l0 -12"
    >
      <animate
        fill="freeze"
        attributeName="d"
        dur="0.6s"
        keyTimes="0;0.33;1"
        values="M13 15l-5 3l0 -12l5 3l0 0M13 9l5 3l0 0l-5 3l0 -6;M9 18l-2 0l0 -12l2 0l0 12M15 6l2 0l0 12l-2 0l0 -12"
      />
    </path>
  </svg>
);

const Resume = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M13 15l-5 3l0 -12l5 3l0 0M13 9l5 3l0 0l-5 3l0 0"
    >
      <animate
        fill="freeze"
        attributeName="d"
        dur="0.6s"
        keyTimes="0;0.33;1"
        values="M9 18l-2 0l0 -12l2 0l0 12M15 6l2 0l0 12l-2 0l0 -12;M13 15l-5 3l0 -12l5 3l0 6M13 9l5 3l0 0l-5 3l0 -6;M13 15l-5 3l0 -12l5 3l0 0M13 9l5 3l0 0l-5 3l0 0"
      />
    </path>
  </svg>
);

const FlotingTimerModalButton = forwardRef(
  ({ primaryColor = "#1cf7d0", onOpenChange }, ref) => {
    const [openModal, setOpenModal] = useState(false);
    const [selectedTime, setSelectedTime] = useState(null);
    const [running, setRunning] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);

    const timerRef = useRef(null);
    const boxRef = useRef(null);
    const backdropRef = useRef(null);
    const contentRef = useRef(null);
    const isFirstRender = useRef(true);

    const durations = [30, 60, 90, 120];

    const totalTime = selectedTime || 1;
    const progress = running || timeLeft > 0 ? timeLeft / totalTime : 1;
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference * (1 - progress);

    const formatTime = (s) => {
      const m = Math.floor(s / 60);
      const sec = s % 60;
      return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
    };

    const getPillPos = useCallback(() => {
      if (typeof window === "undefined") return { top: 0, left: 0 };
      return {
        top: window.innerHeight - 30 - PILL_H,
        left: window.innerWidth - 40 - PILL_W,
      };
    }, []);

    const getCenterPos = useCallback(() => {
      if (typeof window === "undefined") return { top: 0, left: 0 };
      return {
        top: (window.innerHeight - BOX_SIZE) / 2,
        left: (window.innerWidth - BOX_SIZE) / 2,
      };
    }, []);

    // GSAP morph animation effect when opening / closing
    useEffect(() => {
      if (typeof window === "undefined" || !boxRef.current) return;

      const targetW = openModal ? BOX_SIZE : PILL_W;
      const targetH = openModal ? BOX_SIZE : PILL_H;
      const targetPos = openModal ? getCenterPos() : getPillPos();
      const targetRadius = openModal ? "24px" : "30px";

      // Backdrop animation with GSAP
      if (backdropRef.current) {
        gsap.to(backdropRef.current, {
          opacity: openModal ? 1 : 0,
          pointerEvents: openModal ? "auto" : "none",
          duration: 0.35,
          ease: "power2.out",
        });
      }

      if (isFirstRender.current) {
        isFirstRender.current = false;
        gsap.set(boxRef.current, {
          top: targetPos.top,
          left: targetPos.left,
          width: targetW,
          height: targetH,
          borderRadius: targetRadius,
        });
        return;
      }

      // Smooth Box Morphing with GSAP (no pulse / overshoot)
      gsap.to(boxRef.current, {
        top: targetPos.top,
        left: targetPos.left,
        width: targetW,
        height: targetH,
        borderRadius: targetRadius,
        duration: 0.45,
        ease: openModal ? "power3.out" : "power3.inOut",
        overwrite: "auto",
      });

      // Animate Content Fade & Scale ONLY when modal toggles open/close
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
            overwrite: "auto",
          }
        );
      }

      // Handle body scroll
      document.body.style.overflow = openModal ? "hidden" : "auto";

      onOpenChange?.(openModal);
    }, [openModal, getCenterPos, getPillPos, onOpenChange]);

    // Keep in sync on window resize
    useEffect(() => {
      const onResize = () => {
        if (!boxRef.current) return;
        const targetPos = openModal ? getCenterPos() : getPillPos();
        gsap.to(boxRef.current, {
          top: targetPos.top,
          left: targetPos.left,
          duration: 0.2,
          ease: "power1.out",
        });
      };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }, [openModal, getCenterPos, getPillPos]);

    // Expose openWithDuration to parent ref
    useImperativeHandle(ref, () => ({
      openWithDuration(dur) {
        clearTimeout(timerRef.current);
        setSelectedTime(dur);
        setTimeLeft(dur);
        setRunning(true);
        setOpenModal(true);
      },
    }));

    const startTimer = () => {
      if (!selectedTime) return;
      setTimeLeft(selectedTime);
      setRunning(true);
    };

    useEffect(() => {
      if (running && timeLeft > 0) {
        timerRef.current = setTimeout(() => {
          setTimeLeft((t) => {
            if (t <= 1) {
              setRunning(false);
              try {
                const audio = new Audio("/sound/success.mp3");
                audio
                  .play()
                  .catch((err) => console.log("Audio play failed:", err));
              } catch (err) {
                console.log("Audio creation error:", err);
              }
              if (
                typeof navigator !== "undefined" &&
                typeof navigator.vibrate === "function"
              ) {
                navigator.vibrate([200, 100, 200]);
              }
              return 0;
            }
            return t - 1;
          });
        }, 1000);
      }
      return () => clearTimeout(timerRef.current);
    }, [running, timeLeft]);

    const handleClose = () => setOpenModal(false);

    const handlePause = (e) => {
      e.stopPropagation();
      clearTimeout(timerRef.current);
      setRunning(false);
    };

    const handleResume = (e) => {
      e.stopPropagation();
      if (timeLeft > 0) setRunning(true);
    };

    const handleCancel = (e) => {
      e.stopPropagation();
      clearTimeout(timerRef.current);
      setRunning(false);
      setTimeLeft(0);
      setSelectedTime(null);
      setOpenModal(false);
    };

    const displayTime =
      running || timeLeft > 0 ? formatTime(timeLeft) : "00:00";

    return (
      <>
        {/* Backdrop animated via GSAP */}
        <div
          ref={backdropRef}
          onClick={handleClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm opacity-0 pointer-events-none"
        />

        {/* Floating Button / Square Modal animated via GSAP */}
        <div
          ref={boxRef}
          onClick={!openModal ? () => setOpenModal(true) : undefined}
          className="fixed z-50 flex flex-row gap-2 justify-center items-center border border-[#323535] bg-[#0b0b0b] overflow-hidden select-none"
          style={{
            cursor: openModal ? "default" : "pointer",
          }}
        >
          <div
            ref={contentRef}
            className="w-full h-full flex items-center justify-center"
          >
            {!openModal ? (
              /* ---- Collapsed pill — row layout ---- */
              <div className="flex items-center gap-2.5 px-1 select-none">
                <div className="relative w-9 h-9 flex items-center justify-center shrink-0">
                  <svg
                    width="36"
                    height="36"
                    className="-rotate-90 absolute inset-0"
                  >
                    {/* Track Circle */}
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke={`${primaryColor}30`}
                      strokeWidth="2"
                    />
                    {/* Animated Progress Circle */}
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke={primaryColor}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 15}
                      strokeDashoffset={
                        2 *
                        Math.PI *
                        15 *
                        (1 - (running || timeLeft > 0 ? progress : 1))
                      }
                      style={{
                        transition: running
                          ? "stroke-dashoffset 1s linear"
                          : "none",
                      }}
                    />
                  </svg>
                  <div
                    style={{
                      color: primaryColor,
                      animation: running ? "spin 2.5s linear infinite" : "none",
                    }}
                    className="relative z-10 flex items-center justify-center scale-[0.78]"
                  >
                    <AlarmClockICon />
                  </div>
                </div>
                <span className="text-base font-bold text-white whitespace-nowrap">
                  {displayTime}
                </span>
              </div>
            ) : running || timeLeft > 0 ? (
              /* ---- Countdown circle ---- */
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col items-center gap-3"
              >
                <div className="relative flex items-center justify-center w-[140px] h-[140px]">
                  <svg
                    width="140"
                    height="140"
                    className="-rotate-90 absolute inset-0"
                  >
                    <circle
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke={`${primaryColor}20`}
                      strokeWidth="8"
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke={primaryColor}
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      style={{ transition: "stroke-dashoffset 1s linear" }}
                    />
                  </svg>
                  <span className="text-2xl font-bold text-white z-10">
                    {formatTime(timeLeft)}
                  </span>
                </div>
                {/* Pause & Cancel buttons */}
                <div className="flex gap-2 w-full px-3">
                  <button
                    onClick={running ? handlePause : handleResume}
                    className="flex-1 w-[140px] flex justify-center items-center cursor-pointer px-3 py-[6px] rounded-xl text-xs font-bold transition-all duration-200"
                    style={{
                      background: "#161717",
                      color: primaryColor,
                      border: `1.5px solid ${primaryColor}68`,
                    }}
                  >
                    {running ? (
                      <div className="flex gap-2 items-center">
                        ايقاف <StopIcon />
                      </div>
                    ) : (
                      <div className="flex gap-2 items-center">
                        استئناف <Resume />
                      </div>
                    )}
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex-1 flex justify-center items-center cursor-pointer px-3 py-[6px] rounded-xl text-xs font-bold transition-all duration-200"
                    style={{
                      background: "#2a1010",
                      color: "#ff4d4d",
                      border: "1.5px solid #ff4d4d44",
                    }}
                  >
                    <div className="flex gap-2 items-center">
                      الغاء <CancelIcon />
                    </div>
                  </button>
                </div>
              </div>
            ) : (
              /* ---- Time selection ---- */
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col items-center gap-3 px-4 w-full"
              >
                <span
                  style={{ color: primaryColor }}
                  className="font-semibold text-sm tracking-widest uppercase"
                >
                  راحة
                </span>
                <div className="grid grid-cols-2 gap-2 w-full">
                  {durations.map((d) => {
                    const active = selectedTime === d;
                    return (
                      <button
                        key={d}
                        onClick={() => setSelectedTime(d)}
                        className="relative py-2 cursor-pointer rounded-xl text-sm font-bold border transition-colors duration-300 flex items-center justify-center"
                        style={{
                          borderColor: active ? "transparent" : "#323535",
                          backgroundColor: active ? "transparent" : "#161717",
                        }}
                      >
                        {active && (
                          <motion.div
                            layoutId="activeTimerDurationPill"
                            style={{ backgroundColor: primaryColor }}
                            className="absolute inset-0 rounded-xl z-0"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
                        )}
                        <span
                          className="relative z-10 font-bold"
                          style={{
                            color: active
                              ? primaryColor === "#ff1cd5"
                                ? "#ffffff"
                                : "#0b0b0b"
                              : primaryColor,
                          }}
                        >
                          {d}s
                        </span>
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={startTimer}
                  disabled={!selectedTime}
                  className="w-full py-2 active:scale-95 transition-all duration-200 cursor-pointer rounded-xl flex items-center gap-2 justify-center font-bold text-sm"
                  style={{
                    background: selectedTime ? primaryColor : "#1a2a2a",
                    color: selectedTime
                      ? primaryColor === "#ff1cd5"
                        ? "#fff"
                        : "#0b0b0b"
                      : "#3a5a5a",
                    cursor: selectedTime ? "pointer" : "not-allowed",
                  }}
                >
                  بدأ <PlayIcon />
                </button>
              </div>
            )}
          </div>
        </div>
      </>
    );
  }
);

FlotingTimerModalButton.displayName = "FlotingTimerModalButton";

export default FlotingTimerModalButton;
