"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/cart-context";

const CartBagIcon = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M23.23 8.448c-.927-.439-2.544-.439-5.697-.588c0-.08-.34-2.535-.35-2.625c-.2-1.217-.718-3.692.49-3.902c.1 0 .179.05.259.12C19.668 2.86 19.339 7.6 20.387 7.69a.34.34 0 0 0 .379-.34c0-.09-.679-4.989-1.477-6.107C18.809.615 18.27.026 17.463.186a1.84 1.84 0 0 0-1.477 1.387c-.33 1.137.18 2.864.419 3.832c.09.359.41 1.996.569 2.435c-.918 0-6.876-.18-8.572-.21c.918-2.345 1.846-3.552 1.906-5.369A1.82 1.82 0 0 0 9.649.535a2.17 2.17 0 0 0-1.936.23C6.256 1.881 5.568 4.246 5.01 5.873a10 10 0 0 0-.68 1.697h-.26C2.804 7.44.719 7.77.16 9.197a1.557 1.557 0 0 0 .738 2.095l.35.13q.037.388.12.769c.488 4.21.468 9.71 4.34 10.857c1.662.465 3.375.726 5.1.778a34.5 34.5 0 0 0 7.983-.698c3.223-1.068 3.183-4.082 3.602-6.986a21 21 0 0 0 .47-3.253a.344.344 0 0 0-.69 0a22 22 0 0 1-.538 3.104c-.499 2.774-.479 5.318-3.133 6.107c-.886.2-1.788.318-2.695.349a28 28 0 0 1-9.8-.469c-3.612-.928-3.302-7.474-4.15-10.338q1.014.193 2.045.25c.27 0 15.158.139 16.486.109a10.8 10.8 0 0 0 2.335-.26a1.876 1.876 0 0 0 .509-3.293M5.728 6.173c.56-1.157 1.657-3.732 2.685-4.47C9.44.963 9.23 2.7 9 3.697C8.681 4.976 7.593 7.291 7.713 7.69L5.01 7.58c-.07-.2.499-.938.718-1.407m16.845 4.73c-1.776.4-4.61 0-7.195 0c-8.602-.2-11.087 0-13.302-.429c-.669-.13-1.078-.19-.838-.828c.32-.828 2.145-.998 2.754-.948c2.046.13 16.755-.629 18.96.459c.43.21.36 1.577-.379 1.746"
    />
    <path
      fill="currentColor"
      d="M7.094 13.368c-.479-.469-1.377.788-1.437 1.996a23 23 0 0 0-.1 2.485c.2 2.993 2.775 3.782 3.344 2.145a10.8 10.8 0 0 0-.58-4.74a5.3 5.3 0 0 0-1.227-1.886m.769 6.616c-.16.05-.3-.11-.44-.23a3.1 3.1 0 0 1-.837-1.766c-.769-5.089 1.337-4.33 1.357.799c0 .04.06 1.197-.08 1.197m9.47-6.416c-1.367 1.317-1.706 3.113-1.856 4.99c-.07.997-.16 1.995.798 2.334a1.996 1.996 0 0 0 2.116-1.147c.718-1.367.449-2.794.369-4.241c-.05-1.148-.948-2.395-1.427-1.936m.499 4.58a3 3 0 0 1-.848 1.836c-.13.12-.27.28-.43.23s-.09-1.188-.08-1.278c.03-5.119 2.136-5.877 1.358-.788m-5.169-4.59c-.23-.25-1.627-.659-1.727 1.437c-.16 3.063-.489 4.42.3 5.319c.788.898 2.604.399 2.425-2.994c-.05-.878-.41-3.094-.998-3.762m-.55 5.987c-.338.1-.298-2.944-.428-4.56c-.13-1.617.688-.28.738 0q.19.989.21 1.996c.01.588-.16 2.474-.52 2.574z"
    />
  </svg>
);

const MinusIcon = ({ className = "w-4 h-4" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const PlusIcon = ({ className = "w-4 h-4" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const ProductDetailsContent = ({
  product,
  quantity,
  setQuantity,
  // Controlled from parent (mobile drawer sync)
  selectedFlavor: controlledFlavor,
  setSelectedFlavor: controlledSetFlavor,
  selectedSize: controlledSize,
  setSelectedSize: controlledSetSize,
  onAddedToCart,
}) => {
  const [activeImage, setActiveImage] = useState(0);
  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const descRef = useRef(null);

  useEffect(() => {
    setIsDescExpanded(false);
    const checkOverflow = () => {
      if (descRef.current) {
        setCanExpand(
          descRef.current.scrollHeight > descRef.current.clientHeight + 1
        );
      }
    };
    checkOverflow();
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, [product?.description, product?.id]);

  // Use controlled state if provided, else internal
  const [internalFlavor, setInternalFlavor] = useState(0);
  const [internalSize, setInternalSize] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const selectedFlavor =
    controlledFlavor !== undefined ? controlledFlavor : internalFlavor;
  const setSelectedFlavor = controlledSetFlavor ?? setInternalFlavor;
  const selectedSize =
    controlledSize !== undefined ? controlledSize : internalSize;
  const setSelectedSize = controlledSetSize ?? setInternalSize;

  if (!product) return null;

  const isAvailable = product.isAvailable !== false;

  const images = product.images?.length
    ? product.images
    : (product.productImages?.map((i) => i.image) ?? []);

  const flavors = Array.isArray(product?.flavors)
    ? product.flavors
    : typeof product?.flavors === "string"
      ? JSON.parse(product.flavors)
      : [];

  const sizes = Array.isArray(product?.sizes)
    ? product.sizes
    : typeof product?.sizes === "string"
      ? JSON.parse(product.sizes)
      : [];

  const selectedSizePrice = Number(sizes[selectedSize]?.price || 0);

  const baseDisplayPrice = Number(product.endPrice ?? product.price ?? 0);

  const displayPrice = baseDisplayPrice + selectedSizePrice;

  const originalPrice =
    product.price && Number(product.price) !== baseDisplayPrice
      ? Number(product.price) + selectedSizePrice
      : null;

  const handleAddToCart = () => {
    if (!product.isAvailable) return; // حماية إضافية
    addItem(product, {
      flavor: flavors[selectedFlavor] ?? null,
      size: sizes[selectedSize] ?? null,
      quantity: quantity ?? 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
    onAddedToCart?.();
  };

  return (
    <div
      className="flex flex-col-reverse  shop-font lg:flex-row gap-8 lg:gap-12 w-full text-black px-1"
      dir="rtl"
    >
      {" "}
      {/* Details Section */}
      <div className="flex flex-col flex-1 lg:py-4">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-2xl lg:text-3xl font-black leading-tight tracking-tight uppercase">
            {product.name}
          </h1>
        </div>

        {/* Price */}
        <div className="flex items-center gap-5 flex-wrap mb-8">
          <div className="flex items-baseline gap-1.5">
            <span className="text-4xl lg:text-5xl font-black text-black tracking-tight">
              {displayPrice.toLocaleString()}
            </span>
            <span className="text-sm font-black text-neutral-400 uppercase tracking-wider">
              د.ع
            </span>
          </div>

          {originalPrice && (
            <div className="flex items-center gap-3 bg-neutral-50 border border-neutral-200/60 rounded-2xl px-3.5 py-2">
              <span className="text-neutral-400 line-through decoration-neutral-300 font-bold text-sm lg:text-base">
                {originalPrice.toLocaleString()} د.ع
              </span>
              <span className="w-1 h-1 rounded-full bg-neutral-300" />
              <span className="text-xs font-black text-white bg-black px-2.5 py-0.5 rounded-lg select-none">
                وفر {(originalPrice - displayPrice).toLocaleString()} د.ع
              </span>
            </div>
          )}
        </div>

        <div className="h-px bg-gray-100 w-full mb-10" />

        {product.description && (
          <div className="mb-8 max-w-xl">
            <p
              ref={descRef}
              className={`text-[#444] leading-relaxed text-base lg:text-lg font-medium transition-all duration-300 ${
                !isDescExpanded ? "line-clamp-3" : ""
              }`}
            >
              {product.description}
            </p>
            {(canExpand || isDescExpanded) && (
              <button
                type="button"
                onClick={() => setIsDescExpanded((prev) => !prev)}
                className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 hover:bg-black hover:text-white text-neutral-800 font-bold text-xs border border-neutral-200/70 transition-all duration-200 active:scale-95 cursor-pointer shadow-2xs group"
              >
                <span>{isDescExpanded ? "عرض أقل" : "عرض المزيد ..."}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`w-3 h-3 transition-transform duration-300 ${
                    isDescExpanded ? "rotate-180" : ""
                  }`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Flavor Selection */}
        {flavors.length > 0 && (
          <div className="mb-10">
            <div className="flex justify-between items-center mb-5">
              <p className="text-sm lg:text-base font-black uppercase tracking-wider text-black/40">
                النكهة المتوفرة
              </p>
              <span className="text-sm lg:text-base font-black text-black">
                {flavors[selectedFlavor]?.name}
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {flavors.map((flavor, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedFlavor(idx)}
                  className={`px-5 py-3 rounded-2xl border transition-all duration-200 flex items-center gap-3 cursor-pointer ${
                    selectedFlavor === idx
                      ? "border-black bg-black text-white"
                      : "border-neutral-200 bg-white text-neutral-800 hover:border-neutral-400 hover:bg-neutral-50"
                  }`}
                >
                  {flavor.color && (
                    <div
                      className="w-3 h-3 rounded-full border border-white/20 shadow-inner"
                      style={{ backgroundColor: flavor.color }}
                    />
                  )}
                  <span className="font-bold text-sm lg:text-base">
                    {flavor.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Size Selection */}
        {sizes.length > 0 && (
          <div className="mb-12">
            <div className="flex justify-between items-center mb-5">
              <p className="text-sm lg:text-base font-black uppercase tracking-wider text-black/40">
                الحجم
              </p>
              <span className="text-sm lg:text-base font-black text-black">
                {sizes[selectedSize]?.name}
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {sizes.map((size, idx) => {
                const extraPrice = Number(size?.price || 0);
                const isSelected = selectedSize === idx;

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedSize(idx)}
                    className={`px-5 py-3 rounded-2xl border transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer ${
                      isSelected
                        ? "border-black bg-black text-white"
                        : "border-neutral-200 bg-white text-neutral-800 hover:border-neutral-400 hover:bg-neutral-50"
                    }`}
                  >
                    <span className="font-bold text-sm lg:text-base">
                      {size.name}
                    </span>
                    {extraPrice > 0 && (
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full transition-colors ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-black/5 text-black/60"
                        }`}
                      >
                        +{extraPrice.toLocaleString()} د.ع
                      </span>
                    )}
                    {size.price_suffix && (
                      <span
                        className={`text-xs font-bold ${
                          isSelected ? "text-white/70" : "text-black/40"
                        }`}
                      >
                        {size.price_suffix}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-6 mt-4 w-full">
          {isAvailable ? (
            <>
              {" "}
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-3 rounded-2xl py-4.5 px-8 font-black text-lg lg:text-xl transition-all duration-300 active:scale-[0.98] cursor-pointer shadow-lg group ${
                  added
                    ? "bg-emerald-600 text-white shadow-emerald-600/30 scale-[1.01]"
                    : "bg-black text-white hover:bg-neutral-900 shadow-black/20 hover:shadow-black/30 hover:-translate-y-0.5"
                }`}
              >
                {added ? (
                  <>
                    <span className="text-2xl">✓</span>
                    <span>تمت الإضافة للسلة!</span>
                  </>
                ) : (
                  <>
                    <CartBagIcon className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                    <span>إضافة للسلة</span>
                  </>
                )}
              </button>
              {/* Quantity Stepper */}
              <div className="flex items-center justify-between bg-neutral-100/90 rounded-2xl p-1.5 w-44 border border-neutral-200/80 shadow-inner">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, (quantity || 1) - 1))}
                  disabled={(quantity || 1) <= 1}
                  className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-200 cursor-pointer ${
                    (quantity || 1) <= 1
                      ? "opacity-30 cursor-not-allowed bg-transparent text-neutral-400"
                      : "bg-white hover:bg-black hover:text-white text-neutral-800 shadow-xs hover:shadow active:scale-90"
                  }`}
                  aria-label="تقليل الكمية"
                >
                  <MinusIcon className="w-4 h-4" />
                </button>

                <span className="font-black text-xl text-neutral-900 select-none tabular-nums px-2">
                  {quantity || 1}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity((quantity || 1) + 1)}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white hover:bg-black hover:text-white text-neutral-800 shadow-xs hover:shadow active:scale-90 transition-all duration-200 cursor-pointer"
                  aria-label="زيادة الكمية"
                >
                  <PlusIcon className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 relative flex items-center justify-center w-full">
              <button
                type="button"
                disabled
                className="w-full flex items-center justify-center gap-2.5 rounded-2xl py-4.5 px-8 font-bold text-base lg:text-lg bg-[#F5F5F5] text-neutral-400 border border-neutral-200/60 cursor-not-allowed select-none relative"
              >
                <div className="relative flex items-center">
                  <CartBagIcon className="w-5 h-5 text-neutral-300" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-0.5 bg-neutral-400 rotate-45" />
                </div>
                <span>غير متوفر حالياً</span>
              </button>
            </div>
          )}
        </div>
      </div>
      {/* Gallery Section */}
      <div className="w-full lg:w-1/2 flex flex-col gap-3">
        {/* Main Image */}
        <div className="w-full aspect-square rounded-3xl overflow-hidden bg-[#F7F7F7] border border-neutral-200/70 relative group flex items-center justify-center">
          <AnimatePresence mode="wait">
            {images.length > 0 ? (
              <motion.img
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                src={images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover select-none"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-neutral-300">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
              </div>
            )}
          </AnimatePresence>

          {/* Discount Badge */}
          {isAvailable &&
            (product.discount ||
              (Number(product.price) > displayPrice && product.price)) && (
              <div className="absolute top-3.5 right-3.5 z-10 bg-black text-white px-3 py-1 rounded-full text-xs font-bold select-none tracking-tight">
                {product.discount ||
                  `-${Math.round((1 - displayPrice / Number(product.price)) * 100)}%`}
              </div>
            )}

          {/* Image Navigation & Counter (if multiple images) */}
          {images.length > 1 && (
            <>
              {/* Prev Button */}
              <button
                type="button"
                onClick={() =>
                  setActiveImage((prev) =>
                    prev > 0 ? prev - 1 : images.length - 1
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 text-neutral-800 border border-neutral-200 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-black hover:text-white hover:border-black transition-all duration-200 z-10 cursor-pointer shadow-xs"
                aria-label="الصورة السابقة"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              {/* Next Button */}
              <button
                type="button"
                onClick={() =>
                  setActiveImage((prev) =>
                    prev < images.length - 1 ? prev + 1 : 0
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 text-neutral-800 border border-neutral-200 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-black hover:text-white hover:border-black transition-all duration-200 z-10 cursor-pointer shadow-xs"
                aria-label="الصورة التالية"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              {/* Counter */}
              <div className="absolute bottom-3.5 left-3.5 z-10 bg-black/80 text-white px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wider select-none">
                {activeImage + 1} / {images.length}
              </div>
            </>
          )}
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="w-full flex gap-2.5 overflow-x-auto py-1 scrollbar-hide">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`relative flex-shrink-0 w-20 h-20 rounded-2xl overflow-hidden bg-[#F7F7F7] border transition-all duration-200 cursor-pointer ${
                  activeImage === idx
                    ? "border-black ring-2 ring-black/10 opacity-100"
                    : "border-neutral-200/80 opacity-60 hover:opacity-100 hover:border-neutral-400"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// نصدّر onAddToCart handler منفصلاً للـ mobile drawer
export { ProductDetailsContent };
export default ProductDetailsContent;
