"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import useEmblaCarousel from "embla-carousel-react";
import Container from "@/components/shopcomponent/container";

const BranchMap = dynamic(() => import("./BranchMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#121212] flex items-center justify-center text-white/50 text-xs">
      جاري تحميل الخريطة...
    </div>
  ),
});

const gymBranchesDemo = [
  {
    id: 1,
    gymName: "فرع المنصور",
    location: "بغداد - المنصور - شارع الرواد - مجاور مول المنصور",
    hours: "6:00 ص - 12:00 منتصف الليل",
    link: "https://maps.google.com/?q=33.3152,44.3524",
    lat: 33.3152,
    lng: 44.3524,
  },
  {
    id: 2,
    gymName: "فرع زيونة",
    location: "بغداد - زيونة - الشارع الخدمي - مقابل زيونة مول",
    hours: "6:00 ص - 12:00 منتصف الليل",
    link: "https://maps.google.com/?q=33.3289,44.4518",
    lat: 33.3289,
    lng: 44.4518,
  },
  {
    id: 3,
    gymName: "فرع الكرادة",
    location: "بغداد - الكرادة داخل - قرب ساحة قهرمانة",
    hours: "24 ساعة / 7 أيام",
    link: "https://maps.google.com/?q=33.3121,44.4215",
    lat: 33.3121,
    lng: 44.4215,
  },
  {
    id: 4,
    gymName: "فرع الجادرية",
    location: "بغداد - الجادرية - قرب تقاطع الجامعة",
    hours: "6:00 ص - 12:00 منتصف الليل",
    link: "https://maps.google.com/?q=33.2785,44.3892",
    lat: 33.2785,
    lng: 44.3892,
  },
  {
    id: 5,
    gymName: "فرع الأعظمية",
    location: "بغداد - الأعظمية - شارع 20 - قرب ساحة العنتري",
    hours: "6:00 ص - 12:00 منتصف الليل",
    link: "https://maps.google.com/?q=33.3712,44.3685",
    lat: 33.3712,
    lng: 44.3685,
  },
];

const WazeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 512 512"
  >
    <path d="M0 0h512v512H0z" fill="none" />
    <path
      fill="#fff"
      d="M230.1 434.2c17.6 0 35.2.8 52.7-.4c16-.8 32.8-2.3 48.5-6.2C455.6 397.1 522 260 467.6 144c-32.8-70-89.1-109.8-166-118c-59-6.2-111.7 11.3-156.3 51.2c-43.7 39.5-66.4 88.7-68 147.7c-.4 13.7 0 27.7 0 41.4c-.3 29.6-17.1 52.7-45.7 61.6c-.4 0-1.2.8-1.6.8c11 28.9 55.5 71.5 83.2 82c34.9-47.6 105.2-30.8 116.9 23.5"
    />
    <path d="M229.3 460.4c-4.3 19.5-14.8 34-32 43c-21.9 11.3-44.2 11-64.9-2.3c-21.5-13.7-30.9-34.4-29.3-59.8c.4-4.3-.8-5.9-4.3-7.8c-37.9-19.9-68-47.7-88.7-85.2c-3.9-7.4-7-15.2-9-23.5c-2.7-11.3 1.6-16.8 13.3-18c14.1-1.6 26.6-7 32.8-20.3c2.7-5.9 4.3-12.9 4.3-19.5c.8-16.8 0-33.6.8-50.4c4.3-64.9 31.2-118.7 80.5-161C178.1 16.6 231.2-1.7 291 .2c104.3 3.9 193.8 77.4 214.9 180.1c19.1 93-9.7 170.7-83.6 231.3c-4.3 3.5-9 7-14.1 10.2c-2.7 2-3.5 3.5-2.3 6.6c9.7 29.7-3.9 62.5-31.2 76.6c-37.1 18.4-80.1-.4-91.4-40.2c-.4-1.6-2.3-3.5-3.5-3.5c-16.5-1.3-33.3-.9-50.5-.9m.8-26.2c17.6 0 35.2.8 52.7-.4c16-.8 32.8-2.3 48.5-6.2C455.6 397.1 522 260 467.6 144c-32.8-70-89.1-109.8-166-118c-59-6.2-111.7 11.3-156.3 51.2c-43.7 39.5-66.4 88.7-68 147.7c-.4 13.7 0 27.7 0 41.4c-.3 29.6-17.1 52.7-45.7 61.6c-.4 0-1.2.8-1.6.8c11 28.9 55.5 71.5 83.2 82c34.9-47.6 105.2-30.8 116.9 23.5m82.4-101.9c-46.1-2.3-76.6-20.7-96.1-57.4c-4.7-9-.4-18 8.6-19.9c5.5-1.2 10.5 2.7 14.5 9c5.1 7.8 10.2 15.6 16.8 21.9c36.7 34.7 96.9 23.8 120-21.1c2.7-5.5 6.2-9.7 12.9-9.7c9.7.4 15.2 10.2 11 19.1c-12.1 24.6-31.2 42.6-57 51.2c-11.5 3.7-23.3 5.3-30.7 6.9m-81.6-128.2c-14.1 0-25.4-11.3-25.4-25.4s11.3-25.4 25.4-25.4s25.4 11.3 25.4 25.4c0 13.7-11.4 25.4-25.4 25.4m178.9-25.8c0 14.1-11.3 25.4-25 25.8c-14.1 0-25.4-11-25.4-25.4c0-14.1 11-25.4 25-25.8c13.7 0 25 11.4 25.4 25.4" />
  </svg>
);
const GymBranches = ({ fetchedBranches = [] }) => {
  const branchesList =
    fetchedBranches && fetchedBranches.length > 0
      ? fetchedBranches
      : gymBranchesDemo;

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedBranch, setSelectedBranch] = useState(branchesList[0]);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    axis: "y",
    loop: true,
    direction: "rtl",
    align: "start",
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const index = emblaApi.selectedScrollSnap();
    setSelectedIndex(index);
    setSelectedBranch(branchesList[index]);
  }, [emblaApi, branchesList]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  if (!branchesList || branchesList.length === 0) return null;

  return (
    <section
      id="branches"
      className="bg-white py-12 sm:py-16 flex justify-center w-full"
    >
      <Container className=" sm:pt-12 flex flex-col w-full">
        {/* Section Header */}
        <div className="w-full flex flex-col items-start mb-6 sm:mb-8 text-right">
          <h2 className="text-2xl md:text-4xl text-black font-black mb-2 uppercase tracking-tighter">
            قم بزيارة أفرعنا
          </h2>
          <p className="text-[#737373] text-xs md:text-sm font-medium mb-2">
            تصفح أفرع الصالة الرياضية المتاحة واستكشف مواقعها المباشرة على
            الخريطة
          </p>
          <div className="w-20 md:w-32 h-1 bg-black rounded-full" />
        </div>

        {/* Outer Frame: Desktop = Hero Map with Floating Overlay Card, Mobile = Stacked (Map top, Card bottom) */}
        <div className="flex flex-col sm:relative w-full h-auto sm:h-[560px] md:h-[580px] sm:rounded-[2.5rem] sm:overflow-hidden sm:border sm:border-black/20 sm:shadow-2xl sm:bg-[#121212] gap-4 sm:gap-0 z-0 isolate">
          {/* 1. Google Map (Desktop: absolute inset-0 background map, Mobile: top rounded card h-[330px]) */}
          <div className="order-1 sm:order-none relative w-full h-[330px] sm:h-full rounded-3xl sm:rounded-none overflow-hidden border border-black/15 sm:border-0 shadow-lg sm:shadow-none bg-[#121212] sm:absolute sm:inset-0 z-0 isolate">
            <BranchMap selectedBranch={selectedBranch} />

            {/* Live Map Coverage Badge */}
            <div className="absolute top-3 left-3 sm:top-6 sm:left-6 z-10 flex items-center gap-2 bg-[#1a1a1a]/90 backdrop-blur-md text-white text-[11px] sm:text-xs font-bold px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl border border-white/10 shadow-lg">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>خريطة التغطية المباشرة — {selectedBranch.gymName}</span>
            </div>
          </div>

          {/* 2. Interactive Branch Card (Desktop: floating top-right overlay, Mobile: positioned BELOW map) */}
          <div className="order-2 sm:order-none relative sm:absolute sm:top-6 sm:right-6 z-30 w-full sm:w-[380px] md:w-[400px] bg-white sm:bg-white/95 backdrop-blur-md rounded-[50px]  p-6 border border-black/15 shadow-xl sm:shadow-2xl text-right">
            {/* Top Bar: Title & Loop Arrows */}
            <div className="flex items-center justify-between pb-3.5 border-b border-black/30">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-neutral-900 via-black to-neutral-800 text-white flex items-center justify-center   border border-white/10 shrink-0 group">
                  <span className="absolute inset-0 rounded-2xl bg-red-500/10  transition-all" />
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="relative z-10 text-white transition-transform group-hover:scale-110"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle
                      cx="12"
                      cy="10"
                      r="3"
                      fill="#ef4444"
                      stroke="none"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-black leading-tight">
                    أفرعنا في العراق
                  </h3>
                  <span className="text-[11px] text-neutral-500 font-semibold flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    اختر الفرع لعرض الموقع
                  </span>
                </div>
              </div>

              {/* Loop Navigation Buttons */}
              {branchesList.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={scrollPrev}
                    aria-label="الفرع السابق"
                    className="w-9 h-9 rounded-2xl border border-neutral-200/80 flex items-center justify-center bg-neutral-100/90 text-black hover:bg-black hover:text-white hover:border-black transition-all duration-200 cursor-pointer active:scale-90 shadow-sm"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m18 15-6-6-6 6" />
                    </svg>
                  </button>
                  <button
                    onClick={scrollNext}
                    aria-label="الفرع التالي"
                    className="w-9 h-9 rounded-2xl border border-neutral-200/80 flex items-center justify-center bg-neutral-100/90 text-black hover:bg-black hover:text-white hover:border-black transition-all duration-200 cursor-pointer active:scale-90 shadow-sm"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </div>
              )}
            </div>

            {/* Vertical Embla Viewport for Branch Content */}
            <div className="flex gap-3 ml-4 items-center ">
              {/* Pagination Dots on the side */}
              {branchesList.length > 1 && (
                <div className="flex flex-col items-center justify-center gap-1.5 py-1 shrink-0">
                  {branchesList.map((branch, idx) => (
                    <button
                      key={branch.id}
                      onClick={() => scrollTo(idx)}
                      aria-label={`الذهاب إلى ${branch.gymName}`}
                      className={`transition-all duration-300 rounded-full cursor-pointer ${
                        selectedIndex === idx
                          ? "w-2.5 h-6 bg-black shadow-sm"
                          : "w-2.5 h-2.5 bg-black/20 hover:bg-black/50"
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Embla Viewport (Gap Pattern - Outer padding py-1.5, Inner bg-black) */}
              <div
                className="w-full overflow-hidden h-[160px] select-none cursor-grab active:cursor-grabbing touch-pan-x"
                ref={emblaRef}
              >
                <div className="flex flex-col h-full">
                  {branchesList.map((branch, idx) => {
                    return (
                      <div
                        key={branch.id}
                        className="flex-[0_0_100%] h-full w-full py-1.5"
                      >
                        <div className="bg-black text-white rounded-4xl p-4 sm:p-5 h-full w-full flex flex-col justify-between text-right shadow-md">
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="text-base sm:text-lg font-extrabold text-white">
                                {branch.gymName}
                              </h4>
                              <span className="bg-white/10 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                                فرع {idx + 1} من {branchesList.length}
                              </span>
                            </div>

                            <p className="text-xs sm:text-sm text-white/70 font-medium leading-relaxed line-clamp-2 my-1">
                              {branch.location}
                            </p>
                          </div>

                          <div className="flex items-center justify-between text-xs bg-neutral-900/90 text-white/90 px-3 py-1.5 rounded-xl border border-white/10">
                            <span className="font-semibold text-white/70">
                              أوقات العمل:
                            </span>
                            <span className="font-bold text-white">
                              {branch.hours || "6:00 ص - 12:00 م"}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-center pt-3 border-t border-black/30 gap-2">
              <div className="flex items-center gap-2 m-auto">
                <a
                  href={`https://waze.com/ul?ll=${selectedBranch.lat},${selectedBranch.lng}&navigate=yes`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#33ccff] text-black  hover:bg-[#20bceb] text-xs font-black px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm active:scale-95 shrink-0"
                  title="فتح التوجيه المباشر في Waze"
                >
                  <WazeIcon />
                  <span>Waze</span>
                </a>

                <a
                  href={selectedBranch.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black text-white hover:bg-neutral-800 text-xs font-bold px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm active:scale-95 shrink-0"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1.5em"
                    height="1.5em"
                    viewBox="0 0 512 512"
                  >
                    <path d="M0 0h512v512H0z" fill="none" />
                    <path
                      fill="#1a73e8"
                      d="M310.1 8.5c-17-5.4-35.6-8.5-54.5-8.5C201.1 0 152 24.7 119.1 63.8l84.3 70.8z"
                    />
                    <path
                      fill="#ea4335"
                      d="M119.1 63.8C93.2 94.7 77.3 135 77.3 178.3c0 33.6 6.6 60.7 17.8 85.1l108.3-128.8z"
                    />
                    <path
                      fill="#4285f4"
                      d="M256 110.2c37.9 0 68.4 30.5 68.4 68.4c0 16.6-6.2 32.1-16.2 44.1c0 0 53.8-64.2 106.3-126.5c-21.7-41.8-59.2-73.5-104.4-87.8L203.4 134.6c12.8-14.7 31.3-24.4 52.6-24.4"
                    />
                    <path
                      fill="#fbbc04"
                      d="M256 246.7c-37.9 0-68.4-30.5-68.4-68.4c0-16.6 5.8-32.1 15.9-43.7L95.1 263.3c18.6 41 49.5 74.2 81.2 115.6l131.9-156.6c-12.8 15.1-31.3 24.4-52.2 24.4"
                    />
                    <path
                      fill="#34a853"
                      d="M305.9 422.3c59.6-93.2 128.8-135.3 128.8-243.6c0-29.8-7.3-57.6-20.1-82.4L176.3 379c10.1 13.1 20.5 28.2 30.5 43.7c36.4 56.1 26.3 89.3 49.5 89.3s13.2-33.6 49.6-89.7"
                    />
                  </svg>

                  <span>خرائط Google</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default GymBranches;
