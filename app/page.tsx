"use client";
import IntroAnimation from "@/components/intro";
import InitialisationAnimation from "@/components/initialisation";
import WorkComponent from "@/components/work";
import { useState } from "react";
import Link from "next/link";

// Stable identity: a new callback each render would restart the hero timeline
const noop = () => {};

export default function Home() {
  const [animationCounter, setAnimationCounter] = useState(1);
  return (
    <>
      {animationCounter == 1 && (
        <IntroAnimation onComplete={() => setAnimationCounter(2)} />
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
