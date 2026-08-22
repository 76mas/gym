"use client";
import Image from "next/image";
import Container from "@/components/shopcomponent/container";
import { useRouter } from "next/navigation";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useState, useEffect } from "react";
import ProductDrawer from "@/components/shopcomponent/product/product-drawer";
import { motion } from "framer-motion";
import { useCart } from "@/context/cart-context";

// مصفوفة المنتجات (الأكثر مبيعاً)

const BestSeller = ({ fetchedProducts = [] }) => {
  const displayProducts = fetchedProducts.length > 0 ? fetchedProducts : [];
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const { addItem } = useCart();

  const handleQuickAdd = (e, product) => {
    e.stopPropagation();
    const flavors = Array.isArray(product.flavors) ? product.flavors : [];
    const sizes = Array.isArray(product.sizes) ? product.sizes : [];
    addItem(product, {
      flavor: flavors[0] ?? null,
      size: sizes[0] ?? null,
      quantity: 1,
    });
  };

  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: "rtl",
    align: "start",
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsDrawerOpen(true);
  };

  return (
    <section
      id="bestseller"
      className="py-20 bg-white flex justify-center w-full"
    >
      <Container className={"md:px-5 !px-0"}>
        {/* العنوان الرئيسي */}
        <div className="text-right mb-12">
          <h2 className="text-3xl md:text-5xl text-black font-black mb-4 uppercase tracking-tighter">
            الأكثر مبيعاً
          </h2>
          <div className="w-32 md:w-44 h-1 bg-black rounded-2xl"></div>
        </div>

        {/* الكاروسيل داخل حاوية بلون مختلف للدسكوتوب مع أزرار تنقل زجاجية عائمة */}
        <div className="relative group/carousel md:bg-[#1c1c1c] py-24 md:rounded-[36px] overflow-hidden select-none">
          {/* زر التمرير العائم - اليمين (الرجوع للبداية في RTL) */}
          {canScrollPrev && (
            <button
              onClick={scrollPrev}
              aria-label="السابق"
              className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/20 hover:bg-white text-white hover:text-black backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.3)] border border-white/20 items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          )}

          {/* زر التمرير العائم - اليسار (التقدم للأمام في RTL) */}
          {canScrollNext && (
            <button
              onClick={scrollNext}
              aria-label="التالي"
              className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/20 hover:bg-white text-white hover:text-black backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.3)] border border-white/20 items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          <div
            className="-mx-5 md:mx-0 px-0 overflow-hidden w-auto md:w-full cursor-grab active:cursor-grabbing select-none"
            ref={emblaRef}
          >
            <div className="flex gap-6 ml-10 mr-8 md:gap-8 select-none">
              {displayProducts.map((product) => {
                const isAvailable = product.isAvailable !== false;
                return (
                  <div
                    key={product.id}
                    onClick={() => handleProductClick(product)}
                    className={`flex-[0_0_85%] active:scale-[0.97] transition-all duration-500 sm:flex-[0_0_45%] lg:flex-[0_0_23%] min-w-0 group cursor-pointer select-none ${!isAvailable ? "opacity-80" : ""}`}
                  >
                    {/* حاوية الصورة */}
                    <div className="relative aspect-square bg-[#f0f0f0] rounded-[24px] overflow-hidden mb-5 select-none">
                      {product.discount && isAvailable && (
                        <span className="absolute top-4 right-4 bg-black text-white px-3.5 py-1 rounded-full text-xs font-bold z-10 select-none">
                          {product.discount}
                        </span>
                      )}

                      {/* Out of stock overlay */}
                      {!isAvailable && (
                        <>
                          {/* Diagonal stripes */}
                          <div
                            className="absolute inset-0 z-20 pointer-events-none"
                            style={{
                              background:
                                "repeating-linear-gradient(45deg, rgba(0,0,0,0.07) 0px, rgba(0,0,0,0.07) 2px, transparent 2px, transparent 12px)",
                            }}
                          />
                          {/* Badge */}
                          <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none select-none">
                            <span className="bg-black/80 text-white text-xs font-black px-4 py-2 rounded-full tracking-wider backdrop-blur-sm select-none">
                              غير متوفر
                            </span>
                          </div>
                        </>
                      )}

                      <img
                        src={product.image}
                        alt={product.name}
                        draggable={false}
                        className={`object-contain pointer-events-none select-none transition-transform duration-500 ${isAvailable ? "group-hover:scale-110" : "grayscale-[30%]"}`}
                      />

                      {isAvailable && (
                        <motion.div
                          style={{
                            maskImage: `url(${product.image})`,
                            maskSize: "contain",
                            maskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskImage: `url(${product.image})`,
                            WebkitMaskSize: "contain",
                            WebkitMaskRepeat: "no-repeat",
                            WebkitMaskPosition: "center",
                            background:
                              "linear-gradient(110deg, transparent 0%, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%, transparent 100%)",
                            backgroundSize: "200% 100%",
                            backgroundRepeat: "no-repeat",
                          }}
                          animate={{
                            backgroundPosition: ["200% 0%", "-200% 0%"],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear",
                            repeatDelay: 1,
                          }}
                          className="absolute inset-0 z-20 pointer-events-none w-full h-auto select-none"
                        />
                      )}

                      {/* Quick Add Button */}
                      {isAvailable && (
                        <div className="absolute inset-0 bg-black/5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity flex items-end justify-center p-4 z-30">
                          <button
                            onClick={(e) => handleQuickAdd(e, product)}
                            className="w-full cursor-pointer active:scale-[0.98] bg-white/90 backdrop-blur-sm text-black py-2 rounded-xl text-xs font-bold transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-300 shadow-sm"
                          >
                            إضافة للسلة
                          </button>
                        </div>
                      )}
                    </div>

                    {/* تفاصيل المنتج */}
                    <div className="text-right space-y-2 select-none">
                      <h3 className="text-lg md:text-xl font-bold md:text-white text-black truncate select-none">
                        {product.name}
                      </h3>

                      <div className="flex items-center justify-start gap-3 font-bold select-none">
                        {product.discountPrice ? (
                          <>
                            <span className="text-xl md:text-2xl md:text-white text-black select-none">
                              {product.discountPrice.toLocaleString()} د.ع
                            </span>
                            <span className="text-gray-400 md:text-gray-300 line-through text-base font-normal select-none">
                              {product.price.toLocaleString()} د.ع
                            </span>
                          </>
                        ) : (
                          <span className="text-xl md:text-2xl md:text-white text-black select-none">
                            {product.price.toLocaleString()} د.ع
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* زر مشاهدة الكل */}
        <div className="mt-6 text-center">
          <button
            onClick={() => {
              router.push(`/products`);
            }}
            className="border active:scale-95 hover:bg-black/3 hover:border-black active:border-black active:bg-black active:text-white  border-black/10 px-12 py-2 text-black/70 cursor-pointer uppercase rounded-full text-lg font-medium transition-all duration-300"
          >
            مشاهدة الكل
          </button>
        </div>

        {/* Product Details Drawer */}
        <ProductDrawer
          product={selectedProduct}
          open={isDrawerOpen}
          onOpenChange={setIsDrawerOpen}
        />
      </Container>
    </section>
  );
};

export default BestSeller;
