import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export const AnimatedItem = ({
  children,
  delay = 0,
  index,
  onMouseEnter,
  onClick,
  className = "mb-4 cursor-pointer",
  initial = { scale: 0.8, opacity: 0 },
  animate = { scale: 1, opacity: 1 },
  transition = { duration: 0.2 },
  style = {},
}) => {
  const ref = useRef(null);
  // triggerOnce: true prevents continuous re-animation during scroll
  const inView = useInView(ref, { amount: 0.1, triggerOnce: true });
  return (
    <motion.div
      ref={ref}
      data-index={index}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      initial={initial}
      animate={inView ? animate : initial}
      transition={{ ...transition, delay }}
      className={className}
      style={{
        willChange: "transform, opacity",
        transform: "translateZ(0)",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
};

const AnimatedList = ({
  items = [],
  onItemSelect,
  showGradients = true,
  enableArrowNavigation = true,
  className = "",
  containerClassName = "",
  itemClassName = "",
  activeItemClassName = "",
  displayScrollbar = true,
  initialSelectedIndex = -1,
  renderItem,
  staggerDelay = 0.03,
  gradientColor = "var(--bg-glass)",
}) => {
  const listRef = useRef(null);
  const tickingRef = useRef(false);
  const [selectedIndex, setSelectedIndex] = useState(initialSelectedIndex);
  const [keyboardNav, setKeyboardNav] = useState(false);
  const [topGradientOpacity, setTopGradientOpacity] = useState(0);
  const [bottomGradientOpacity, setBottomGradientOpacity] = useState(1);

  // Only update selectedIndex on hover if arrow navigation or onItemSelect is enabled to avoid unnecessary list re-renders
  const handleItemMouseEnter = useCallback(
    (index) => {
      if (enableArrowNavigation) {
        setSelectedIndex((prev) => (prev === index ? prev : index));
      }
    },
    [enableArrowNavigation]
  );

  const handleItemClick = useCallback(
    (item, index) => {
      setSelectedIndex(index);
      if (onItemSelect) {
        onItemSelect(item, index);
      }
    },
    [onItemSelect]
  );

  const handleScroll = useCallback(
    (e) => {
      if (!showGradients) return;
      if (!tickingRef.current) {
        const target = e.target;
        requestAnimationFrame(() => {
          const { scrollTop, scrollHeight, clientHeight } = target;
          const newTop = Math.min(scrollTop / 50, 1);
          const bottomDistance = scrollHeight - (scrollTop + clientHeight);
          const newBottom =
            scrollHeight <= clientHeight ? 0 : Math.min(bottomDistance / 50, 1);

          setTopGradientOpacity((prev) =>
            Math.abs(prev - newTop) > 0.05 || newTop === 0 || newTop === 1
              ? newTop
              : prev
          );
          setBottomGradientOpacity((prev) =>
            Math.abs(prev - newBottom) > 0.05 || newBottom === 0 || newBottom === 1
              ? newBottom
              : prev
          );
          tickingRef.current = false;
        });
        tickingRef.current = true;
      }
    },
    [showGradients]
  );

  useEffect(() => {
    if (showGradients && listRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = listRef.current;
      setTopGradientOpacity(Math.min(scrollTop / 50, 1));
      const bottomDistance = scrollHeight - (scrollTop + clientHeight);
      setBottomGradientOpacity(
        scrollHeight <= clientHeight ? 0 : Math.min(bottomDistance / 50, 1)
      );
    }
  }, [items, showGradients]);

  useEffect(() => {
    if (!enableArrowNavigation) return;
    const handleKeyDown = (e) => {
      if (e.key === "ArrowDown" || (e.key === "Tab" && !e.shiftKey)) {
        e.preventDefault();
        setKeyboardNav(true);
        setSelectedIndex((prev) => Math.min(prev + 1, items.length - 1));
      } else if (e.key === "ArrowUp" || (e.key === "Tab" && e.shiftKey)) {
        e.preventDefault();
        setKeyboardNav(true);
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter") {
        if (selectedIndex >= 0 && selectedIndex < items.length) {
          e.preventDefault();
          if (onItemSelect) {
            onItemSelect(items[selectedIndex], selectedIndex);
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [items, selectedIndex, onItemSelect, enableArrowNavigation]);

  useEffect(() => {
    if (!keyboardNav || selectedIndex < 0 || !listRef.current) return;
    const container = listRef.current;
    const selectedItem = container.querySelector(
      `[data-index="${selectedIndex}"]`
    );
    if (selectedItem) {
      const extraMargin = 50;
      const containerScrollTop = container.scrollTop;
      const containerHeight = container.clientHeight;
      const itemTop = selectedItem.offsetTop;
      const itemBottom = itemTop + selectedItem.offsetHeight;
      if (itemTop < containerScrollTop + extraMargin) {
        container.scrollTo({ top: itemTop - extraMargin, behavior: "smooth" });
      } else if (
        itemBottom >
        containerScrollTop + containerHeight - extraMargin
      ) {
        container.scrollTo({
          top: itemBottom - containerHeight + extraMargin,
          behavior: "smooth",
        });
      }
    }
    setKeyboardNav(false);
  }, [selectedIndex, keyboardNav]);

  return (
    <div className={`relative ${className}`}>
      <div
        ref={listRef}
        className={`overflow-y-auto ${containerClassName} ${
          displayScrollbar
            ? displayScrollbar === "custom"
              ? ""
              : "[&::-webkit-scrollbar]:w-[8px] [&::-webkit-scrollbar-track]:bg-[#120F17] [&::-webkit-scrollbar-thumb]:bg-[#222] [&::-webkit-scrollbar-thumb]:rounded-[4px]"
            : "scrollbar-hide"
        }`}
        onScroll={handleScroll}
        style={
          displayScrollbar && displayScrollbar !== "custom"
            ? {
                scrollbarWidth: "thin",
                scrollbarColor: "#222 #120F17",
              }
            : {}
        }
      >
        {items.map((item, index) => {
          const itemKey = item?.id || item?.key || index;
          // Cap maximum stagger delay to prevent deep items from lagging (max 0.25s)
          const animDelay = Math.min(index * staggerDelay, 0.25);

          return (
            <AnimatedItem
              key={itemKey}
              delay={animDelay}
              index={index}
              onMouseEnter={() => handleItemMouseEnter(index)}
              onClick={() => handleItemClick(item, index)}
              className={itemClassName}
            >
              {renderItem ? (
                renderItem(item, index, selectedIndex === index)
              ) : (
                <div
                  className={`p-4 bg-[#111] rounded-lg transition-colors ${
                    selectedIndex === index
                      ? `bg-[#222] ${activeItemClassName}`
                      : ""
                  }`}
                >
                  <p className="text-white m-0">{item}</p>
                </div>
              )}
            </AnimatedItem>
          );
        })}
      </div>
      {showGradients && (
        <>
          <div
            className="absolute top-0 left-0 right-0 h-[32px] pointer-events-none transition-opacity duration-300 ease z-10"
            style={{
              opacity: topGradientOpacity,
              background: `linear-gradient(to bottom, ${gradientColor}, transparent)`,
            }}
          ></div>
          <div
            className="absolute bottom-0 left-0 right-0 h-[40px] pointer-events-none transition-opacity duration-300 ease z-10"
            style={{
              opacity: bottomGradientOpacity,
              background: `linear-gradient(to top, ${gradientColor}, transparent)`,
            }}
          ></div>
        </>
      )}
    </div>
  );
};

export default AnimatedList;
