"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import FlotingTimerModalButton from "./flootingbt";
import TrainEnd from "./trainEnd";
import gsap from "gsap";

const Musclus = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path fill="currentColor" d="M21 4.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0" />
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
);

export const AlarmClockICon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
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

const YoutoupIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.6em"
    height="1.6em"
    viewBox="0 0 48 48"
  >
    <path d="M0 0h48v48H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M24 5.5C39 5.5 42.5 9 42.5 24S39 42.5 24 42.5S5.5 39 5.5 24S9 5.5 24 5.5"
    />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.77 24c0-10.376-.264-10.224 8.723-5.036s8.986 4.884 0 10.072S16.77 34.376 16.77 24"
    />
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
  videoUrl,
  gifUrl,
  primaryColor = "#1cf7d0",
}) => {
  const [completing, setCompleting] = React.useState(false);
  const [showGifModal, setShowGifModal] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    queueMicrotask(() => setMounted(true));
  }, []);

  React.useEffect(() => {
    if (!showGifModal) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setShowGifModal(false);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showGifModal]);

  const effectiveGif =
    gifUrl ||
    (videoUrl?.includes(".gif") || videoUrl?.includes("exercisedb.dev")
      ? videoUrl
      : null);
  const effectiveVideo = videoUrl && !effectiveGif ? videoUrl : null;
  const hasMedia = !!effectiveGif || !!effectiveVideo;

  const checkBtnRef = React.useRef(null);

  const handleCheck = () => {
    // 3D Flip & Elastic Spring Animation with GSAP
    if (checkBtnRef.current) {
      const tl = gsap.timeline();
      tl.to(checkBtnRef.current, {
        scale: 0.8,
        rotateY: 90,
        duration: 0.12,
        ease: "power2.in",
      })
        .to(checkBtnRef.current, {
          rotateY: 360,
          scale: 1.25,
          duration: 0.28,
          ease: "back.out(2.2)",
        })
        .to(checkBtnRef.current, {
          scale: 1,
          rotateY: 0,
          duration: 0.18,
          ease: "power2.out",
          clearProps: "transform",
        });
    }

    if (done) {
      // unchecking
      onToggle();
      return;
    }
    setCompleting(true);
    setTimeout(() => {
      setCompleting(false);
      onToggle();
    }, 220);
  };

  return (
    <div
      ref={elRef}
      className="relative overflow-hidden flex w-full flex-col gap-4 justify-center bg-[#161717] p-4 rounded-4xl"
      style={{
        opacity: done ? 0.55 : 1,
        transition: "opacity 0.35s ease",
        border: `1px solid ${done ? `${primaryColor}44` : "#323535"}`,
        height: "224px",
        animation: completing ? "cardFlash 0.48s ease forwards" : "none",
      }}
    >
      {/* Giant Hollow Outlined Typography Background Watermark */}
      <span
        className="absolute left-16 -top-4 text-[160px] font-black tracking-tighter select-none pointer-events-none italic leading-none z-0"
        style={{
          color: "transparent",
          WebkitTextStroke: done
            ? `1.8px ${primaryColor}`
            : `1.8px ${primaryColor}45`,
          fontFamily:
            "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          opacity: done ? 0.45 : 0.25,
        }}
      >
        {cardNumber}
      </span>

      <div className="relative z-10 flex w-full justify-between items-center">
        <div className="flex flex-col items-start gap-1">
          <h1 className="text-xl font-semibold text-[#fff]">{name}</h1>
          <div className="text-sm flex gap-3 mt-1">
            <p
              style={{ color: primaryColor }}
              className="p-1 px-2 bg-[#0b0b0b] rounded-xl border border-[#323535]"
            >
              سيتات : {sets}
            </p>
            <p
              style={{ color: primaryColor }}
              className="p-1 px-2 bg-[#0b0b0b] rounded-xl border border-[#323535]"
            >
              تكرار : {reps}
            </p>
          </div>
        </div>

        {/* 3D Flipping Elastic Checkbox */}
        <div
          ref={checkBtnRef}
          onClick={handleCheck}
          className="cursor-pointer border-2 rounded-xl w-[50px] h-[50px] flex items-center justify-center select-none"
          style={{
            perspective: "600px",
            transformStyle: "preserve-3d",
            background: done || completing ? primaryColor : "#161717",
            borderColor: done || completing ? primaryColor : "#323535",
            color: done || completing ? "#0b0b0b" : "#323535",
            boxShadow:
              done || completing ? `0 0 20px ${primaryColor}66` : "none",
            transition:
              "background-color 0.25s, border-color 0.25s, box-shadow 0.25s",
          }}
        >
          <div className="flex items-center justify-center pointer-events-none">
            {done || completing ? <DoneIcon /> : <CallToClickIcon />}
          </div>
        </div>
      </div>

      <div className="flex w-full gap-2">
        <div
          onClick={() => onRestClick && onRestClick(rest)}
          className="flex text-xl cursor-pointer font-bold backdrop-blur-sm active:scale-90 trasation-all duration-300 active:opacity-70 bg-[#202222] h-[50px] rounded-2xl items-center justify-center gap-1 transition-all"
          style={{ width: hasMedia ? "50%" : "100%", color: primaryColor }}
        >
          <AlarmClockICon />
          <span>راحة {rest} ثانية</span>
        </div>
        {effectiveGif ? (
          <button
            type="button"
            onClick={() => setShowGifModal(true)}
            className="flex text-base active:scale-90 trasation-all duration-300 active:opacity-70 border text-[#0e0f0f] h-[50px] rounded-2xl items-center justify-center gap-2 font-bold transition-all select-none cursor-pointer"
            style={{
              width: "50%",
              backgroundColor: primaryColor,
              borderColor: primaryColor,
              color: primaryColor === "#ff1cd5" ? "#fff" : "#0e0f0f",
            }}
          >
            <PlayIcon color={primaryColor === "#ff1cd5" ? "#fff" : "#0e0f0f"} />
            <span>حركة التمرين </span>
          </button>
        ) : effectiveVideo ? (
          <a
            href={effectiveVideo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex text-lg active:scale-90 trasation-all duration-300 active:opacity-70 border text-[#0e0f0f] h-[50px] rounded-2xl items-center justify-center gap-2 font-bold transition-all select-none"
            style={{
              width: "50%",
              backgroundColor: primaryColor,
              borderColor: primaryColor,
              color: primaryColor === "#ff1cd5" ? "#fff" : "#0e0f0f",
            }}
          >
            <PlayIcon color={primaryColor === "#ff1cd5" ? "#fff" : "#0e0f0f"} />

            {primaryColor === "#ff1cd5" ? "شاهدي التمرين" : "شاهد التمرين"}
          </a>
        ) : null}
      </div>

      {/* Floating Animated GIF Preview Modal (Rendered in Body Portal) */}
      {mounted &&
        typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {showGifModal && effectiveGif && (
              <motion.div
                key="gif-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setShowGifModal(false)}
                className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                dir="rtl"
              >
                <motion.div
                  key="gif-modal-card"
                  initial={{ opacity: 0, scale: 0.92, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 15 }}
                  transition={{ type: "spring", damping: 26, stiffness: 360 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex flex-col items-center bg-[#151719] border border-white/10 p-5 rounded-3xl max-w-xs sm:max-w-sm w-full overflow-hidden shadow-2xl"
                  style={{
                    boxShadow: `0 20px 50px -10px rgba(0,0,0,0.9), 0 0 30px -10px ${primaryColor}30`,
                  }}
                >
                  {/* Top Bar: Badge & Close Button */}
                  <div className="flex items-center justify-between w-full mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex items-center justify-center px-2.5 py-1 rounded-xl text-xs font-black"
                        style={{
                          backgroundColor: `${primaryColor}20`,
                          color: primaryColor,
                          border: `1px solid ${primaryColor}40`,
                        }}
                      >
                        تمرين #{cardNumber}
                      </span>
                      <span className="text-xs text-neutral-400 font-semibold flex items-center gap-1.5">
                        <span>حركة التمرين</span>
                        <span
                          className="inline-block w-1.5 h-1.5 rounded-full animate-ping"
                          style={{ backgroundColor: primaryColor }}
                        />
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowGifModal(false)}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 active:scale-90 flex items-center justify-center text-neutral-300 hover:text-white transition-all cursor-pointer"
                      title="إغلاق"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  {/* Exercise Title */}
                  <h3 className="text-lg font-bold text-white text-center w-full leading-snug mb-2 line-clamp-2 px-1">
                    {name}
                  </h3>

                  {/* Exercise Stats Pills */}
                  <div className="flex items-center justify-center flex-wrap gap-2 mb-3.5">
                    {sets && (
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300">
                        <span className="text-neutral-400">سيتات:</span>
                        <span
                          className="font-bold"
                          style={{ color: primaryColor }}
                        >
                          {sets}
                        </span>
                      </div>
                    )}
                    {reps && (
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300">
                        <span className="text-neutral-400">تكرار:</span>
                        <span
                          className="font-bold"
                          style={{ color: primaryColor }}
                        >
                          {reps}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* GIF Display Container */}
                  <div
                    className="relative w-full max-w-[260px] mx-auto h-[215px] bg-[#090a0b] rounded-2xl overflow-hidden border flex items-center justify-center p-2.5 shadow-inner"
                    style={{ borderColor: `${primaryColor}33` }}
                  >
                    <img
                      src={effectiveGif}
                      alt={name}
                      className="max-w-[210px] max-h-[195px] rounded-xl w-auto h-auto object-contain select-none pointer-events-none"
                      style={{
                        imageRendering: "-webkit-optimize-contrast",
                        transform: "translateZ(0)",
                      }}
                    />
                    <div className="absolute bottom-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-sm border border-white/10 text-[10px] font-bold text-neutral-300">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: primaryColor }}
                      />
                      <span>GIF</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2.5 w-full mt-4">
                    {videoUrl &&
                      !videoUrl.includes(".gif") &&
                      !videoUrl.includes("exercisedb") && (
                        <a
                          href={videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
                          style={{
                            backgroundColor: primaryColor,
                            color:
                              primaryColor === "#ff1cd5"
                                ? "#ffffff"
                                : "#0e0f0f",
                          }}
                        >
                          <YoutoupIcon
                            color={
                              primaryColor === "#ff1cd5" ? "#ffffff" : "#0e0f0f"
                            }
                          />
                          <span>فيديو يوتيوب</span>
                        </a>
                      )}
                    <button
                      type="button"
                      onClick={() => setShowGifModal(false)}
                      className="flex-1 py-2.5 px-4 rounded-xl font-bold text-sm bg-white/10 hover:bg-white/15 active:scale-95 text-white transition-all cursor-pointer border border-white/10"
                    >
                      إغلاق
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

export default function ClientWorkoutView({ plan }) {
  const primaryColor = plan.member?.gender === "FEMALE" ? "#ff1cd5" : "#1cf7d0";
  // console.log(plan);
  const timerRef = useRef(null);
  const itemRefs = useRef({});
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [doneSet, setDoneSet] = useState(new Set());
  const [showCelebration, setShowCelebration] = useState(false);
  const [dismissedDays, setDismissedDays] = useState(new Set());
  const [domainname, setDomainname] = useState("");
  const [isTimerModalOpen, setIsTimerModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // الحصول على الدومين الأساسي (مثلاً alkhashin.site) من الرابط الحالي
      const host = window.location.host; // يجيب الدومين مع البورت لو كان لوكال
      const hostParts = host.split(".");
      // إذا كان الرابط فيه subdomain (مثل admin.alkhashin.site)، نأخذ الدومين الأساسي فقط
      const baseDomain =
        hostParts.length > 2 ? hostParts.slice(1).join(".") : host;
      queueMicrotask(() => setDomainname(baseDomain));
    }
  }, []);

  const handleRestClick = (seconds) => {
    timerRef.current?.openWithDuration(seconds);
  };

  // GSAP FLIP animation: record positions → update state → animate cards to new slots
  const handleToggleDone = (key) => {
    // Step 1: snapshot every card's Y position before state update
    const snapshots = {};
    Object.entries(itemRefs.current).forEach(([k, el]) => {
      if (el) snapshots[k] = el.getBoundingClientRect().top;
    });

    const isNowDone = !doneSet.has(key);

    // Step 2: update state (triggers list reorder: undone top, done bottom)
    setDoneSet((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

    // Step 3: GSAP FLIP glide animation after DOM re-renders
    requestAnimationFrame(() => {
      Object.entries(itemRefs.current).forEach(([k, el]) => {
        if (!el || snapshots[k] === undefined) return;
        const deltaY = snapshots[k] - el.getBoundingClientRect().top;
        if (Math.abs(deltaY) < 1) return;

        const isToggledCard = k === key;

        if (isToggledCard) {
          if (isNowDone) {
            // Card marked DONE: slide down with glow highlight & soft scale pop
            gsap.fromTo(
              el,
              {
                y: deltaY,
                scale: 0.96,
                borderColor: primaryColor,
                boxShadow: `0 0 25px ${primaryColor}55`,
              },
              {
                y: 0,
                scale: 1,
                borderColor: `${primaryColor}44`,
                boxShadow: "0 0 0px transparent",
                duration: 0.55,
                ease: "power3.out",
                clearProps: "transform,boxShadow",
              }
            );
          } else {
            // Card UNCHECKED: slide back up to active list
            gsap.fromTo(
              el,
              {
                y: deltaY,
                scale: 0.96,
                borderColor: primaryColor,
              },
              {
                y: 0,
                scale: 1,
                borderColor: "#323535",
                duration: 0.5,
                ease: "power3.out",
                clearProps: "transform",
              }
            );
          }
        } else {
          // Other cards shifting up/down to adjust layout
          gsap.fromTo(
            el,
            { y: deltaY },
            {
              y: 0,
              duration: 0.45,
              ease: "power3.out",
              clearProps: "transform",
            }
          );
        }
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
      queueMicrotask(() => {
        setDismissedDays((prev) => {
          if (prev.has(selectedDayIndex)) {
            const next = new Set(prev);
            next.delete(selectedDayIndex);
            return next;
          }
          return prev;
        });
        setShowCelebration(false);
      });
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
        {!isAllDone && (
          <FlotingTimerModalButton
            primaryColor={primaryColor}
            onOpenChange={setIsTimerModalOpen}
            ref={timerRef}
          />
        )}
        <div className=" w-full bg-[#0b0b0b] ">
          <div className="flex justify-between items-center max-w-[500px] mx-auto px-4 py-4">
            <h1
              style={{ color: primaryColor }}
              className="text-2xl font-semibold"
            >
              {plan.gym.name}
            </h1>
            <div
              className="flex w-10 h-10 rounded-full overflow-hidden"
              style={{
                border: `1px solid ${primaryColor}`,
              }}
            >
              <img
                src={plan.gym?.logoUrl || "/images/logo.png"}
                alt={plan.gym?.name || "logo"}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 mt-5">
          <Constainer>
            <div className="flex flex-col w-full ">
              {/* <!-- From Uiverse.io by Masoodaykhan -->  */}

              <div className="flex mb-5  justify-between items-center w-full">
                <h4
                  style={{ color: primaryColor }}
                  className="text-xl flex font-semibold"
                >
                  المنهاج التدريبي
                </h4>
              </div>

              <AnimatePresence>
                {isTimerModalOpen && (
                  <motion.a
                    key="our-website-btn"
                    initial={{ opacity: 0, width: 42, scale: 0.8, y: 15 }}
                    animate={{
                      opacity: 1,
                      width: 118,
                      scale: 1,
                      y: 0,
                      transition: {
                        width: {
                          type: "spring",
                          stiffness: 340,
                          damping: 26,
                          delay: 0.28,
                        },
                        opacity: { duration: 0.2, delay: 0.25 },
                        y: {
                          type: "spring",
                          stiffness: 340,
                          damping: 26,
                          delay: 0.25,
                        },
                      },
                    }}
                    exit={{
                      opacity: 0,
                      width: 42,
                      scale: 0.8,
                      y: 10,
                      transition: {
                        duration: 0.15,
                        ease: "easeInOut",
                      },
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.93 }}
                    href={`http${window?.location?.hostname === "localhost" ? "" : "s"}://${plan.gym.uniquename}.${domainname}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    draggable={false}
                    style={{
                      WebkitTouchCallout: "none",
                      "--primary": primaryColor,
                    }}
                    className="select-none font-sans fixed h-[42px] z-[20000] mt-40 top-[50%] translate-y-[90%] right-[50%] translate-x-[50%] flex items-center justify-center gap-2 px-1 shadow-2xl bg-[#161717]/95 backdrop-blur-md border border-[#323535] rounded-full group overflow-hidden transition-colors duration-200 active:bg-[var(--primary)] active:border-[var(--primary)]"
                  >
                    {/* Icon Circle with layout tracking */}
                    <motion.div
                      layout
                      className="w-[34px] h-[34px] bg-gray-50 text-gray-800 group-active:bg-[#0b0b0b] rounded-full flex items-center justify-center shrink-0 shadow-md overflow-hidden relative transition-colors duration-200"
                    >
                      {/* Arrow 1: Shoots up-right on hover/click */}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 16 19"
                        className="w-3.5 h-3.5 fill-gray-800 group-active:fill-[var(--primary)] rotate-45 transition-transform duration-300 ease-out group-hover:translate-x-5 group-hover:-translate-y-5 group-active:translate-x-5 group-active:-translate-y-5"
                      >
                        <path d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z" />
                      </svg>
                      {/* Arrow 2: Enters from bottom-left on hover/click */}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 16 19"
                        className="w-3.5 h-3.5 fill-gray-800 group-active:fill-[var(--primary)] rotate-45 absolute -translate-x-5 translate-y-5 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-active:translate-x-0 group-active:translate-y-0"
                      >
                        <path d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z" />
                      </svg>
                    </motion.div>

                    {/* Animated Text "موقعنا" */}
                    <motion.span
                      initial={{ opacity: 0, filter: "blur(4px)", scale: 0.9 }}
                      animate={{
                        opacity: 1,
                        filter: "blur(0px)",
                        scale: 1,
                        transition: {
                          delay: 0.45,
                          duration: 0.2,
                          ease: "easeOut",
                        },
                      }}
                      exit={{
                        opacity: 0,
                        filter: "blur(4px)",
                        transition: { duration: 0.08 },
                      }}
                      className="text-sm font-bold whitespace-nowrap text-gray-100 group-active:text-[#0b0b0b] pl-1 transition-colors duration-200"
                    >
                      موقعنا
                    </motion.span>
                  </motion.a>
                )}
              </AnimatePresence>

              <h1 className="text-4xl font-semibold text-white">
                {/* أهلا البطل {plan.member?.name} */}
                {plan.member?.gender === "MALE"
                  ? `أهلا البطل ${plan.member?.name}`
                  : `أهلا البطلة ${plan.member?.name}`}
              </h1>
              <p className="text-[#757575] text-lg">
                جاهز لبدأ حصة تدريبة قوية اليوم؟{" "}
              </p>
            </div>
            <div className="relative overflow-hidden w-full flex flex-col gap-3 bg-[#161717] border border-[#242626] p-5 rounded-3xl">
              {/* Absolute Watermark Gym Art */}
              <div
                style={{
                  position: "absolute",
                  left: "15px",
                  top: "0px",
                  width: "100px",
                  height: "100px",
                  pointerEvents: "none",
                  zIndex: 0,
                }}
                className="opacity-[0.10] dark:opacity-[0.15]"
              >
                <img
                  src="https://3mh43jqkxu.ucarecd.net/6ad0f7b6-6ff6-458a-95be-ef0095ee1aa7/-/preview/1000x1000/"
                  alt="workout-art"
                  className="w-full h-full object-contain dark:invert"
                />
              </div>

              {/* Card Content Wrapper */}
              <div className="relative z-10 flex w-full flex-col gap-3">
                <div className="flex w-full justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center "
                      style={{
                        // borderColor: `${primaryColor}40`,
                        backgroundColor: `${primaryColor}15`,
                        color: primaryColor,
                      }}
                    >
                      <Musclus />
                    </div>
                    <div>
                      <h4 className="text-xl font-extrabold text-white">
                        {plan.title}
                      </h4>
                      <p className="text-xs text-neutral-400">
                        تاريخ بدء الخطة: {plan.createdAt?.slice(0, 10)}
                      </p>
                    </div>
                  </div>
                </div>

                {plan.notes && (
                  <div className="relative mt-1 p-4 rounded-2xl bg-[#0D0E0E] border border-[#242626] flex gap-3 items-start">
                    <span
                      className="text-3xl leading-none select-none"
                      style={{ color: `${primaryColor}90` }}
                    >
                      “
                    </span>
                    <p className="text-neutral-200 text-base leading-relaxed font-normal flex-1">
                      {plan.notes}
                    </p>
                  </div>
                )}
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
                      if (
                        typeof navigator !== "undefined" &&
                        typeof navigator.vibrate === "function"
                      ) {
                        navigator.vibrate(15);
                      }
                    }
                  }}
                  className="relative flex cursor-pointer shrink-0 min-w-max h-12 px-5 rounded-2xl items-center justify-center border transition-colors duration-300 select-none"
                  style={{
                    borderColor: active ? "transparent" : "#323535",
                    backgroundColor: active ? "transparent" : "#0B0B0B",
                  }}
                >
                  {active && (
                    <motion.div
                      layoutId="activeDayTabPill"
                      style={{ backgroundColor: primaryColor }}
                      className="absolute inset-0 rounded-2xl z-0"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span
                    className="relative z-10 font-bold text-lg"
                    style={{
                      color: active
                        ? primaryColor === "#ff1cd5"
                          ? "#ffffff"
                          : "#0b0b0b"
                        : "#ffffff",
                    }}
                  >
                    {day.dayName}
                  </span>
                </button>
              );
            })}
          </div>

          <style>{`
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
              0%   { box-shadow: 0 0 0 0 ${primaryColor}00; border-color: #323535; }
              30%  { box-shadow: 0 0 0 12px ${primaryColor}30; border-color: ${primaryColor}; }
              70%  { box-shadow: 0 0 0 6px ${primaryColor}18; border-color: ${primaryColor}88; }
              100% { box-shadow: 0 0 0 0 ${primaryColor}00; border-color: ${primaryColor}44; }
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
              0%   { box-shadow: 0 0 8px ${primaryColor}20;  border-color: ${primaryColor}30; }
              50%  { box-shadow: 0 0 18px ${primaryColor}55; border-color: ${primaryColor}70; }
              100% { box-shadow: 0 0 8px ${primaryColor}20;  border-color: ${primaryColor}30; }
            }
            .supplement-store-btn {
              border-color: #323535 !important;
            }
            .supplement-store-btn:active {
              background: ${primaryColor} !important;
              border-color: ${primaryColor} !important;
              color: #0b0b0b !important;
              transform: scale(0.9) !important;
            }
          `}</style>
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
                    videoUrl={item.videoUrl}
                    gifUrl={item.gifUrl}
                    primaryColor={primaryColor}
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
            primaryColor={primaryColor}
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
              boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px ${primaryColor}20`,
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
                e.currentTarget.style.borderColor = `${primaryColor}55`;
                e.currentTarget.style.color = primaryColor;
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
