"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Container from "@/components/shopcomponent/container";

const demoPackages = [
  {
    id: 1,
    title: "الاشتراك الأول",
    daynumber: 30,
    price: "25,000 د.ع",
    description: "وصف اختياري للباقة الأولى",
  },
  {
    id: 2,
    title: "الاشتراك الثاني",
    daynumber: 60,
    price: "45,000 د.ع",
    description: "وصف اختياري للباقة الثانية",
  },
  {
    id: 3,
    title: "الاشتراك الذهبي",
    daynumber: 90,
    price: "60,000 د.ع",
    description: "وصف اختياري للباقة الثالثة",
  },
  {
    id: 4,
    title: "الاشتراك البلاتيني",
    daynumber: 120,
    price: "80,000 د.ع",
    description: "وصف اختياري للباقة الرابعة",
  },
  {
    id: 5,
    title: "الاشتراك السنوي",
    daynumber: 365,
    price: "200,000 د.ع",
    description: "وصف اختياري للباقة السنوية",
  },
];

const toEnglishNumerals = (val) => {
  if (val === null || val === undefined) return "";
  return String(val).replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
};

const PackageCard = ({ title, daynumber, price, isActive }) => {
  return (
    <div
      className={`relative flex flex-col items-center justify-between p-5 sm:p-8 bg-white rounded-[28px] sm:rounded-[36px] border w-full min-h-[310px] sm:min-h-[390px] text-center overflow-hidden transition-all duration-500 ease-out select-none ${
        isActive
          ? "shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-black/10"
          : "shadow-[0_8px_25px_rgba(0,0,0,0.04)] border-black/5"
      }`}
    >
      {/* Subtitle / Title */}
      <p className="text-[#737373] text-xs sm:text-base font-bold tracking-wide">
        {title}
      </p>

      {/* Main Center Typography */}
      <div className="flex flex-col items-center justify-center my-3 sm:my-5 space-y-1">
        <span className="text-6xl sm:text-7xl md:text-8xl font-black text-black tracking-tight leading-none">
          {toEnglishNumerals(daynumber)}
        </span>
        <span className="text-2xl sm:text-3xl md:text-4xl font-black text-black tracking-tight">
          يوم
        </span>
      </div>

      {/* Mechanical Odometer Style Counter Box */}
      <div className="relative w-full h-[76px] sm:h-[100px] bg-[#121212] text-white rounded-[18px] sm:rounded-[24px] flex items-center justify-center overflow-hidden border border-white/10 shadow-inner">
        {/* Odometer Horizontal Hairline */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-white/20 z-10 pointer-events-none" />

        {/* Odometer Vertical Digit Dividers */}
        <div className="absolute inset-0 flex justify-evenly pointer-events-none z-10 opacity-15">
          <div className="w-[1px] h-full bg-white/90" />
          <div className="w-[1px] h-full bg-white/90" />
          <div className="w-[1px] h-full bg-white/90" />
        </div>

        {/* 3D Roller Top & Bottom Gradient Shadows */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-85 z-10 pointer-events-none" />

        {/* Price Text */}
        <span className="relative z-20 text-3xl sm:text-2xl md:text-3xl font-black tracking-wider text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          {toEnglishNumerals(price)}
        </span>
      </div>
    </div>
  );
};

const Packages = ({ fetchedPackages = [] }) => {
  const packagesList =
    fetchedPackages && fetchedPackages.length > 0
      ? fetchedPackages
      : demoPackages;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: packagesList.length > 1,
    align: "center",
    direction: "rtl",
    containScroll: false,
    skipSnaps: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("scroll", onSelect);
  }, [emblaApi, onSelect]);

  const handleCardClick = (index) => {
    if (!emblaApi) return;
    if (index !== selectedIndex) {
      emblaApi.scrollTo(index);
    }
  };

  if (!packagesList || packagesList.length === 0) return null;

  return (
    <section
      id="packages"
      className="bg-white py-20 flex justify-center w-full overflow-hidden"
    >
      <Container className="border-t border-black/10 pt-16 flex flex-col items-center w-full">
        {/* Navigation & Header */}
        <div className="w-full flex items-center justify-between mb-12 px-2 md:px-6">
          <div className="text-right">
            <h2 className="text-3xl md:text-5xl text-black font-black mb-3 uppercase tracking-tighter">
              باقات اشتراك الصالة
            </h2>
            <div className="w-24 md:w-36 h-1 bg-black rounded-full" />
          </div>
        </div>

        {/* 3D Coverflow Carousel Container */}
        <div
          className="-mx-5 sm:mx-0 w-[calc(100%+2.5rem)] sm:w-full bg-[#1c1c1c] shadow-lg rounded-none sm:rounded-4xl py-10 sm:py-12 overflow-hidden cursor-grab active:cursor-grabbing select-none"
          style={{ perspective: "1000px" }}
          ref={emblaRef}
        >
          <div className="flex">
            {packagesList.map((product, index) => {
              const total = packagesList.length;
              let diff = index - selectedIndex;

              // Normalize difference for infinite loop calculation
              if (diff > total / 2) diff -= total;
              if (diff < -total / 2) diff += total;

              const isActive = diff === 0;
              const isNext = diff === 1 || (total === 2 && diff === -1);
              const isPrev = diff === -1;

              // 3D Coverflow transformation styles
              let transformStyle = "scale(0.72) translateZ(-160px)";
              let opacityStyle = 0.25;
              let zIndexStyle = 0;
              let filterStyle = "brightness(0.5) blur(1px)";

              if (isActive) {
                transformStyle =
                  "scale(1.02) translateZ(0px) rotateY(0deg) translateY(0px)";
                opacityStyle = 1;
                zIndexStyle = 30;
                filterStyle = "brightness(1) blur(0px)";
              } else if (isNext) {
                transformStyle =
                  "scale(0.88) rotateY(-12deg) rotate(3deg) translateY(6px)";
                opacityStyle = 0.85;
                zIndexStyle = 10;
                filterStyle = "brightness(0.9) blur(0px)";
              } else if (isPrev) {
                transformStyle =
                  "scale(0.88) rotateY(12deg) rotate(-3deg) translateY(6px)";
                opacityStyle = 0.85;
                zIndexStyle = 10;
                filterStyle = "brightness(0.9) blur(0px)";
              }

              const rawPrice = product.price || "";
              const formattedPrice =
                typeof rawPrice === "number"
                  ? `${rawPrice.toLocaleString("en-US")} د.ع`
                  : toEnglishNumerals(rawPrice);

              return (
                <div
                  key={product.id || index}
                  className="flex-[0_0_68%] sm:flex-[0_0_55%] md:flex-[0_0_360px] lg:flex-[0_0_380px] min-w-0 px-2 sm:px-3"
                  style={{ zIndex: zIndexStyle }}
                >
                  <div
                    onClick={() => handleCardClick(index)}
                    className="w-full transition-all duration-500 ease-out "
                    style={{
                      transform: transformStyle,
                      opacity: opacityStyle,
                      filter: filterStyle,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <PackageCard
                      title={product.title || product.name}
                      daynumber={product.daynumber || product.durationDays}
                      price={formattedPrice}
                      isActive={isActive}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Indicators / Dots */}
        {packagesList.length > 1 && (
          <div className="flex gap-2.5 mt-6">
            {packagesList.map((_, i) => (
              <button
                key={i}
                onClick={() => handleCardClick(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === selectedIndex
                    ? "w-8 bg-black"
                    : "w-2.5 bg-black/20 hover:bg-black/40"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
};

export default Packages;
