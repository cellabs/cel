"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RoadmapsRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/categories");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex items-center justify-center font-mono text-xs">
      <span>Redirecting to Categories Catalog...</span>
    </div>
  );
}
