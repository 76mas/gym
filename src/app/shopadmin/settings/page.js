"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ShopSettingsLoading from "@/components/loadingpages/shopsettings";

export default function ShopSettingsRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/settings?tab=shop-info");
  }, [router]);

  return <ShopSettingsLoading />;
}
