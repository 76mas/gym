import Container from "@/components/shopcomponent/container";
import MainSection from "@/components/shopcomponent/sections/home/main";
import BestSeller from "@/components/shopcomponent/sections/home/bestseller";
import NewAdded from "@/components/shopcomponent/sections/home/newadded";
import Categories from "@/components/shopcomponent/sections/home/categories";
import CustomerComments from "@/components/shopcomponent/sections/home/custmorcomints";

import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";

export default async function Home({ params }) {
  const resolvedParams = await params;
  const { uniquename } = resolvedParams;

  const gym = await prisma.gym.findUnique({
    where: { uniquename },
    include: { shopInfo: true },
  });

  if (!gym) {
    notFound();
  }

  const banners = await prisma.banner.findMany({
    where: { gymId: gym.id },
  });

  const firstBanner = banners.find((b) => b.type === "FIRST");
  const secondBanner = banners.find((b) => b.type === "SECOND");

  const serializeProduct = (p) => ({
    ...p,
    price: Number(p.price),
    endPrice: Number(p.endPrice),
    createdAt: p.createdAt?.toISOString?.() ?? String(p.createdAt),
    updatedAt: p.updatedAt?.toISOString?.() ?? String(p.updatedAt),
    deleteAt: p.deleteAt
      ? (p.deleteAt?.toISOString?.() ?? String(p.deleteAt))
      : null,
    image: p.productImages?.[0]?.image || "",
    images: p.productImages?.map((i) => i.image) || [],
    discountPrice: p.endPrice < p.price ? Number(p.endPrice) : null,
    discount:
      p.endPrice < p.price
        ? `-${Math.round(((Number(p.price) - Number(p.endPrice)) / Number(p.price)) * 100)}%`
        : null,
  });

  let newAddedProducts = [];
  if (firstBanner?.items?.length) {
    const prods = await prisma.product.findMany({
      where: { id: { in: firstBanner.items }, gymId: gym.id, deleteAt: null },
      include: { productImages: true, category: true },
    });
    newAddedProducts = firstBanner.items
      .map((id) => prods.find((p) => p.id === id))
      .filter(Boolean)
      .map(serializeProduct);
  }

  let bestSellerProducts = [];
  if (secondBanner?.items?.length) {
    const prods = await prisma.product.findMany({
      where: { id: { in: secondBanner.items }, gymId: gym.id, deleteAt: null },
      include: { productImages: true, category: true },
    });
    bestSellerProducts = secondBanner.items
      .map((id) => prods.find((p) => p.id === id))
      .filter(Boolean)
      .map(serializeProduct);
  }

  return (
    <div className="flex flex-col justify-center bg-white ">
      <MainSection
        name={gym.shopInfo.name}
        shopInfo={gym.shopInfo}
        countUp={gym.shopInfo?.countUp}
      />
      <BestSeller fetchedProducts={bestSellerProducts} />
      <NewAdded fetchedProducts={newAddedProducts} />
      {/* <Categories /> */}
      <CustomerComments />
    </div>
  );
}
