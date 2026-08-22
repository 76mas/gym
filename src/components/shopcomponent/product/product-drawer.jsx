"use client";
import * as React from "react";
import { Drawer } from "@base-ui/react/drawer";
import { motion } from "framer-motion";
import styles from "@/app/[uniquename]/products/drawer.module.css";
import ProductDetailsContent from "./product-details-content";
import Container from "@/components/shopcomponent/container";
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

export default function ProductDrawer({ product, open, onOpenChange }) {
  const [quantity, setQuantity] = React.useState(1);

  // ──── نختار النكهة/الحجم هنا لنمررها لزر الموبايل ────
  const [selectedFlavor, setSelectedFlavor] = React.useState(0);
  const [selectedSize, setSelectedSize] = React.useState(0);
  const { addItem, count, setOpen: setCartOpen, getItemQuantity } = useCart();
  const [added, setAdded] = React.useState(false);

  const snapPoints = [0.6, 1];

  const flavors = Array.isArray(product?.flavors) 
    ? product.flavors 
    : (typeof product?.flavors === 'string' ? JSON.parse(product.flavors) : []);

  const sizes = Array.isArray(product?.sizes) 
    ? product.sizes 
    : (typeof product?.sizes === 'string' ? JSON.parse(product.sizes) : []);

  // ─── مزامنة الكمية مع السلة عند فتح الدرور أو تغيير النكهة/الحجم ───
  React.useEffect(() => {
    if (product) {
      const currentQty = getItemQuantity(
        product.id, 
        flavors[selectedFlavor]?.name, 
        sizes[selectedSize]?.name
      );
      setQuantity(currentQty);
    }
  }, [product?.id, selectedFlavor, selectedSize, open, getItemQuantity]);

  const handleAddToCart = () => {
    if (!product || !product.isAvailable) return;
    
    const isFirstItem = count === 0;

    addItem(product, {
      flavor: flavors[selectedFlavor] ?? null,
      size: sizes[selectedSize] ?? null,
      quantity,
      isUpdate: true, // تحديث الكمية بدلاً من الإضافة عليها
    });
    setAdded(true);
    
    // 1. انتظر قليلاً ليرى المستخدم علامة الصح
    setTimeout(() => {
      // 2. أغلق نافذة المنتج أولاً
      onOpenChange(false);
      setAdded(false);
      
      // 3. إذا كان أول منتج، افتح السلة بعد أن تنغلق نافذة المنتج تماماً
      if (isFirstItem) {
        setTimeout(() => {
          setCartOpen(true);
        }, 500); // مهلة انتظار لغلق الدرور الأول
      }
    }, 600);
  };

  // Reset flavor/size when product changes (but quantity is handled by sync useEffect)
  React.useEffect(() => {
    setSelectedFlavor(0);
    setSelectedSize(0);
    setAdded(false);
  }, [product?.id]);

  return (
    <Drawer.Root
      open={open}
      onOpenChange={onOpenChange}
      snapPoints={snapPoints}
      className={"shop-font"}
      dismissible={true}
    >
      <Drawer.Portal className={"shop-font"}>
        <Drawer.Backdrop className={styles.Backdrop} />
        <Drawer.Viewport className={styles.Viewport}>
          <Drawer.Popup className={`${styles.Popup} flex flex-col shop-font`} dir="rtl">
            {/* Header / Drag Area */}
            <div className={styles.DragArea}>
              <div className={styles.Handle} />
            </div>

            {/* Scrollable Content */}
            <Drawer.Content className={styles.Scroll}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={styles.Content}
              >
                <div className="w-full lg:max-w-6xl lg:mx-auto lg:px-5">

                  {/* ── شريط "غير متوفر" ─────────────────────── */}
                  {product && !product.isAvailable && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mb-6 flex items-center gap-4 border border-neutral-200/80 rounded-2xl px-5 py-4 relative overflow-hidden select-none"
                      style={{
                        background:
                          "repeating-linear-gradient(45deg, rgba(0,0,0,0.015) 0px, rgba(0,0,0,0.015) 1.5px, transparent 1.5px, transparent 10px), #FAF9F9",
                      }}
                      dir="rtl"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="w-7 h-7 text-neutral-800 flex-shrink-0"
                      >
                        <path d="M0 0h24v24H0z" fill="none" />
                        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5">
                          <path strokeLinejoin="round" d="M12 22c-.818 0-1.6-.33-3.163-.988C4.946 19.373 3 18.554 3 17.175V7.542M12 22c.818 0 1.6-.33 3.163-.988C19.054 19.373 21 18.554 21 17.175V7.542M12 22v-9.97m9-4.488c0 .613-.802 1-2.405 1.773l-2.92 1.41c-1.804.87-2.705 1.304-3.675 1.304m9-4.487c0-.612-.802-.999-2.405-1.772L17 5M3 7.542c0 .613.802 1 2.405 1.773l2.92 1.41c1.804.87 2.705 1.304 3.675 1.304M3 7.542c0-.612.802-.999 2.405-1.772L7 5m-1 8.026l2 .997" />
                          <path d="m10 2l2 2m0 0l2 2m-2-2l-2 2m2-2l2-2" />
                        </g>
                      </svg>
                      <div className="z-10">
                        <p className="font-black text-neutral-800 text-sm">
                          هذا المنتج غير متوفر حالياً
                        </p>
                        <p className="text-neutral-500 text-xs font-bold mt-0.5">
                          عذراً، نفدت الكمية من المخزون
                        </p>
                      </div>
                    </motion.div>
                  )}

                  <ProductDetailsContent
                    product={product}
                    quantity={quantity}
                    setQuantity={setQuantity}
                    selectedFlavor={selectedFlavor}
                    setSelectedFlavor={setSelectedFlavor}
                    selectedSize={selectedSize}
                    setSelectedSize={setSelectedSize}
                  />
                  {/* Spacer for the fixed bottom buttons - Mobile Only */}
                  <div className="h-32 lg:hidden" />
                </div>
              </motion.div>
            </Drawer.Content>

            {/* Fixed Bottom Actions - Mobile Only */}
            <div className={`${styles.FixedActions} lg:hidden`}>
              <div className="w-full lg:max-w-6xl lg:mx-auto p-6 pb-8 flex items-center gap-4 text-black">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="flex items-center gap-4 text-black w-full"
                >
                  {product?.isAvailable ? (
                    <>
                      {/* Quantity Stepper */}
                      <div className="flex items-center justify-between bg-neutral-100/90 rounded-2xl p-1.5 w-36 border border-neutral-200/80 shadow-inner">
                        <button
                          type="button"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          disabled={quantity <= 1}
                          className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-200 cursor-pointer ${
                            quantity <= 1
                              ? "opacity-30 cursor-not-allowed bg-transparent text-neutral-400"
                              : "bg-white hover:bg-black hover:text-white text-neutral-800 shadow-xs active:scale-90"
                          }`}
                          aria-label="تقليل الكمية"
                        >
                          <MinusIcon className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-black text-base text-neutral-900 select-none tabular-nums px-1">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center rounded-xl bg-white hover:bg-black hover:text-white text-neutral-800 shadow-xs active:scale-90 transition-all duration-200 cursor-pointer"
                          aria-label="زيادة الكمية"
                        >
                          <PlusIcon className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Add to Cart */}
                      <button
                        type="button"
                        onClick={handleAddToCart}
                        className={`flex-1 flex items-center justify-center gap-2.5 rounded-2xl py-4 font-black text-base transition-all duration-300 active:scale-[0.97] cursor-pointer shadow-lg group ${
                          added
                            ? "bg-emerald-600 text-white shadow-emerald-600/30 scale-[1.01]"
                            : "bg-black text-white hover:bg-neutral-900 shadow-black/20 hover:shadow-black/30"
                        }`}
                      >
                        {added ? (
                          <>
                            <span className="text-lg">✓</span>
                            <span>تمت الإضافة!</span>
                          </>
                        ) : (
                          <>
                            <CartBagIcon className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
                            <span>إضافة للسلة</span>
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    /* Out of stock state */
                    <div className="flex-1 relative flex items-center justify-center w-full">
                      <button
                        type="button"
                        disabled
                        className="w-full flex items-center justify-center gap-2 rounded-2xl py-4 px-6 font-bold text-base bg-[#F5F5F5] text-neutral-400 border border-neutral-200/60 cursor-not-allowed select-none relative"
                      >
                        <div className="relative flex items-center">
                          <CartBagIcon className="w-5 h-5 text-neutral-300" />
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-0.5 bg-neutral-400 rotate-45" />
                        </div>
                        <span>غير متوفر حالياً</span>
                      </button>
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
