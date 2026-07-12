"use client";

import React from "react";
import Modal from "@/components/Modal";
import { useTheme } from "@/components/ThemeProvider";
import { Tooltip } from "antd";

export default function ThemeSelectorModal() {
  const {
    colorTheme,
    setColorTheme,
    themes,
    colorPickerOpen,
    setColorPickerOpen,
    isDarkMode,
  } = useTheme();

  return (
    <Modal
      title={
        <div className="text-center w-full">
          <span
            className="text-[17px] font-black"
            style={{ color: "var(--text-primary)" }}
          >
            اختر لون النظام الرياضي
          </span>
        </div>
      }
      open={colorPickerOpen}
      onCancel={() => setColorPickerOpen(false)}
      footer={null}
      width={380}
      centered
    >
      <div className="py-3" dir="rtl">
        {/* Simple responsive grid of color squares */}
        <div className="grid grid-cols-3 gap-4 justify-items-center">
          {Object.values(themes).map((t) => {
            const isSelected = colorTheme === t.id;
            const primaryColor = isDarkMode ? t.primary.dark : t.primary.light;

            return (
              <Tooltip key={t.id} title={t.name} placement="top">
                <button
                  onClick={() => setColorTheme(t.id)}
                  style={{
                    background: `linear-gradient(135deg, ${t.primary.light} 0%, ${t.primary.dark} 100%)`,
                    // boxShadow: isSelected
                    //   ? `0 0 16px ${primaryColor}aa`
                    //   : `0 4px 8px rgba(0, 0, 0, 0.15)`,
                    border: isSelected ? `3px solid var(--text-primary)` : ``,
                  }}
                  className={`w-14 h-14 rounded-2xl cursor-pointer hover:scale-108 active:scale-95 transition-all duration-200 flex items-center justify-center`}
                >
                  {isSelected && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3.5}
                      className="w-5 h-5 text-white drop-shadow-md"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  )}
                </button>
              </Tooltip>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setColorPickerOpen(false)}
            style={{
              background:
                "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)",

              color: "var(--accent-text-solid)",
            }}
            className="w-[200px] py-2.5 rounded-2xl font-bold text-[13px] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            اغلاق
          </button>
        </div>
      </div>
    </Modal>
  );
}
