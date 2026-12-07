// app/gamedev/page.tsx
"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import GameDevMobile from "@/components/gamedev/gamedev-mobile";

// Phaser is only downloaded when the game is actually shown (desktop).
const PhaserGame = dynamic(() => import("@/components/gamedev/phaser-game"), {
  ssr: false,
});

export default function GameDevPage() {
  // null until mounted: decided client-side to avoid a hydration mismatch.
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    // The game is keyboard-driven, so touch-first or narrow screens get the list view.
    setIsMobile(
      window.matchMedia("(pointer: coarse), (max-width: 767px)").matches
    );
  }, []);

  if (isMobile === null) return <div className="w-full h-dvh bg-black" />;
  if (isMobile) return <GameDevMobile />;

  return (
    <div className="w-full h-screen">
      <PhaserGame showCRTEffect={true} />
    </div>
  );
}
