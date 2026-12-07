"use client";
import IntroAnimation from "@/components/intro";
import InitialisationAnimation from "@/components/initialisation";
import WorkComponent from "@/components/work";
import { useLayoutEffect, useState } from "react";
import Link from "next/link";

// Stable identity: a new callback each render would restart the hero timeline
const noop = () => {};

export default function Home() {
  const [animationCounter, setAnimationCounter] = useState(1);

  // Intro plays once per browser session; repeat visits go straight to the hero.
  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem("introSeen")) setAnimationCounter(2);
    } catch {}
  }, []);

  const finishIntro = () => {
    try {
      sessionStorage.setItem("introSeen", "1");
    } catch {}
    setAnimationCounter(2);
  };
  return (
    <>
      {animationCounter == 1 && (
        <IntroAnimation onComplete={finishIntro} />
      )}
      {animationCounter == 2 && (
        <>
          <InitialisationAnimation onComplete={noop} />
          <WorkComponent/>
        </>
      )}
    </>
  );
}
