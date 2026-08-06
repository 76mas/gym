"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/cart-context";

const ShoppingBagIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const CartNotification = () => {
  const { notifications, removeNotification, setOpen } = useCart();

  const typeConfig = {
    success: {
      iconBg: "bg-emerald-500 text-black",
      ringColor: "#10b981",
      textColor: "text-emerald-400",
      icon: (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <motion.polyline
            points="20 6 9 17 4 12"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: 0.1 }}
          />
        </svg>
      ),
    },
    info: {
      iconBg: "bg-amber-500 text-black",
      ringColor: "#f59e0b",
      textColor: "text-amber-400",
      icon: (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
    },
    update: {
      iconBg: "bg-blue-500 text-white",
      ringColor: "#3b82f6",
      textColor: "text-blue-400",
      icon: (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <motion.path
            d="M20 6L9 17l-5-5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: 0.1 }}
          />
        </svg>
      ),
    },
  };

  const reversedNotifications = [...notifications].reverse();

  return (
    <div className="fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-[99999] w-[calc(100%-1.5rem)] max-w-[420px] pointer-events-none flex flex-col items-center justify-end">
      <AnimatePresence mode="popLayout">
        {reversedNotifications.map((notification, index) => {
          const currentConfig =
            typeConfig[notification.type] || typeConfig.success;
          const isVisible = index < 3;

          return (
            <motion.div
              key={notification.id}
              layout
              initial={{ opacity: 0, y: 35, scale: 0.88 }}
              animate={{
                opacity: isVisible ? 1 - index * 0.18 : 0,
                y: -index * 10,
                scale: 1 - index * 0.04,
                zIndex: reversedNotifications.length - index,
                display: isVisible ? "block" : "none",
              }}
              exit={{
                opacity: 0,
                scale: 0.85,
                y: 15,
                transition: { duration: 0.18 },
              }}
              transition={{ type: "spring", stiffness: 360, damping: 26 }}
              className="absolute w-full pointer-events-auto origin-bottom"
            >
              <motion.div
                whileHover={{ y: -2, scale: 1.008 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="relative overflow-hidden bg-[#141517]/95 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] rounded-[22px] p-3.5 sm:p-4 flex items-center justify-between gap-3.5 dir-rtl text-right"
              >
                {/* Icon Wrapper with Circular Countdown SVG Ring */}
                <div className="relative w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center shrink-0">
                  {/* Circular SVG Timer Ring */}
                  <svg
                    className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                    viewBox="0 0 44 44"
                  >
                    <circle
                      cx="22"
                      cy="22"
                      r="19"
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth="2.2"
                    />
                    <motion.circle
                      cx="22"
                      cy="22"
                      r="19"
                      fill="none"
                      stroke={currentConfig.ringColor}
                      strokeWidth="2.2"
                      strokeDasharray="119.38"
                      initial={{ strokeDashoffset: 0 }}
                      animate={{ strokeDashoffset: 119.38 }}
                      transition={{ duration: 4.5, ease: "linear" }}
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Inner Animated Icon Circle */}
                  <motion.div
                    initial={{ scale: 0.6, rotate: -15 }}
                    animate={{ scale: [0.6, 1.12, 1], rotate: 0 }}
                    transition={{
                      duration: 0.38,
                      ease: [0.175, 0.885, 0.32, 1.275],
                    }}
                    className={`w-8 h-8 sm:w-9 sm:h-9 ${currentConfig.iconBg} rounded-full flex items-center justify-center shadow-md z-10`}
                  >
                    {currentConfig.icon}
                  </motion.div>
                </div>

                {/* Content Details */}
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, delay: 0.06 }}
                  className="flex-1 min-w-0"
                >
                  <h4 className="text-gray-100 font-extrabold text-xs sm:text-sm truncate leading-snug">
                    {notification.name}
                  </h4>
                  <p
                    className={`${currentConfig.textColor} font-semibold text-[11px] sm:text-xs truncate mt-0.5`}
                  >
                    {notification.message || "تمت الإضافة للسلة بنجاح"}
                  </p>
                </motion.div>

                {/* Action Controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      setOpen(true);
                      removeNotification(notification.id);
                    }}
                    className="bg-white text-black font-extrabold text-xs px-3.5 py-2 rounded-xl hover:bg-gray-100 active:scale-95 transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingBagIcon />
                    <span>السلة</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => removeNotification(notification.id)}
                    className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-white rounded-full hover:bg-white/10 active:scale-90 transition-all cursor-pointer"
                    title="إغلاق"
                  >
                    <svg
                      width="14"
                      height="14"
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
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default CartNotification;
