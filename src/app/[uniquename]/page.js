import Container from "@/components/shopcomponent/container";
import MainSection from "@/components/shopcomponent/sections/home/main";
import BestSeller from "@/components/shopcomponent/sections/home/bestseller";
import NewAdded from "@/components/shopcomponent/sections/home/newadded";
import Categories from "@/components/shopcomponent/sections/home/categories";
import CustomerComments from "@/components/shopcomponent/sections/home/custmorcomints";
import Pacakges from "@/components/shopcomponent/sections/home/packages";
import GymBranches from "@/components/shopcomponent/sections/home/gymBranchs";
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

  const shopInfo = gym.shopInfo
    ? JSON.parse(JSON.stringify(gym.shopInfo))
    : null;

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

  const branches = await prisma.branch.findMany({
    where: { gymId: gym.id },
    orderBy: { createdAt: "asc" },
  });

  const fetchedBranches = branches.map((b) => ({
    id: b.id,
    gymName: b.name,
    location: b.address,
    hours: b.workTime,
    link: b.link,
    lat: parseFloat(b.lat) || 33.3152,
    lng: parseFloat(b.lng) || 44.3524,
  }));

  const dbPackages = await prisma.package.findMany({
    where: { gymId: gym.id, deletedAt: null },
    orderBy: { price: "asc" },
  });

  const fetchedPackages = dbPackages.map((pkg) => ({
    id: pkg.id,
    title: pkg.name,
    daynumber: pkg.durationDays,
    price: `${pkg.price.toLocaleString("en-US")} د.ع`,
  }));

  return (
    <div className="flex flex-col justify-center bg-white ">
      <MainSection
        name={shopInfo?.name || gym.name}
        shopInfo={shopInfo}
        countUp={shopInfo?.countUp}
      />
      <BestSeller fetchedProducts={bestSellerProducts} />
      {/* <NewAdded fetchedProducts={newAddedProducts} /> */}
      <Pacakges fetchedPackages={fetchedPackages} />

      {/* <Categories /> */}
      {/* <CustomerComments /> */}
      <GymBranches
        fetchedBranches={fetchedBranches}
        logoUrl={gym.logoUrl || shopInfo?.logo}
      />
    </div>
  );
}
