import Header from "@/components/shopcomponent/header";
import Footer from "@/components/shopcomponent/footer";
import { CartProvider } from "@/context/cart-context";
import CartDrawer from "@/components/shopcomponent/cart/cart-drawer";
import CartNotification from "@/components/shopcomponent/cart/cart-notification";
import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";

export default async function ShopLayout({ children, params }) {
  const resolvedParams = await params;
  const { uniquename } = resolvedParams;

  const gym = await prisma.gym.findUnique({
    where: { uniquename },
    include: { shopInfo: true },
  });

  if (!gym) {
    notFound();
  }

  const shopInfo = gym.shopInfo ? JSON.parse(JSON.stringify(gym.shopInfo)) : null;
  const gymName = gym.name;
  const logoUrl = gym.logoUrl || shopInfo?.logo;

  return (
    <CartProvider>
      <div className="min-h-full flex flex-col shop-font">
        <Suspense fallback={<div className="h-20 bg-white" />}>
          <Header gymName={gymName} logoUrl={logoUrl} />
        </Suspense>
        <main className="flex-grow">{children}</main>
        <Footer gymName={gymName} shopInfo={shopInfo} />
        <CartDrawer />
        <CartNotification />
      </div>
    </CartProvider>
  );
}
