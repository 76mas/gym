import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { verifyAuth } from "@/lib/auth";
import ClientProfile from "./ClientProfile";
import { autoExpireMembers } from "../action";

export const dynamic = "force-dynamic";

export default async function MemberProfilePage({ params }) {
  // Await params for Next.js 15+ compatibility
  const resolvedParams = await params;
  const { id } = resolvedParams;

  if (!id) {
    notFound();
  }

  const admin = await verifyAuth();

  // Automatically check and update expired members
  await autoExpireMembers(admin.id);

  // Fetch member with all relations
  const member = await prisma.member.findUnique({
    where: { id },
    include: {
      package: true,
      subscriptions: {
        include: { package: true },
        orderBy: { createdAt: "desc" },
      },
      freezeLogs: {
        orderBy: { freezeStart: "desc" },
      },
      workoutPlans: {
        orderBy: { createdAt: "desc" },
        include: {
          days: {
            orderBy: { id: "asc" },
          },
        },
      },
    },
  });

  if (!member || member.gymId !== admin.id) {
    notFound();
  }

  // Fetch packages for renewal & edit modals
  const packages = await prisma.package.findMany({
    where: { gymId: admin.id },
    orderBy: { price: "asc" },
  });

  const safeMember = JSON.parse(JSON.stringify(member));
  const safePackages = JSON.parse(JSON.stringify(packages));

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg-main)",
        direction: "rtl",
      }}
      className="p-4 md:p-8"
    >
      <ClientProfile initialMember={safeMember} packages={safePackages} />
    </div>
  );
}
