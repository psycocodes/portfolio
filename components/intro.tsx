"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const IntroAnimation = ({ onComplete }: { onComplete: () => void }) => {
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const circle = circleRef.current;
    if (!circle) return;

    // Scale-only (GPU-composited) growth; the target covers the viewport diagonal on any aspect ratio.
    const cover = Math.hypot(window.innerWidth, window.innerHeight) / circle.offsetWidth + 0.2;

    gsap.set(circle, { xPercent: -50, yPercent: -50, scale: 0, visibility: "visible" });
    const tl = gsap.timeline({ onComplete });
    tl.to(circle, { scale: 1, duration: 0.6, ease: "expo.out", delay: 0.4 }).to(circle, {
      scale: cover,
      duration: 0.5,
      ease: "power3.in",
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div id="intro" className="relative flex items-center justify-center bg-white text-black h-dvh w-screen overflow-hidden">
      <div className="text-6xl md:text-[5rem]">Hiya.</div>
      <div
        ref={circleRef}
        className="fixed top-1/2 left-1/2 w-48 h-48 invisible bg-black rounded-full will-change-transform"
      />
    </div>
  );
};

export default IntroAnimation;
