"use client";
import { createRef, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import Navbar from "./ui/navbar";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";

// TODO: Remember to fix the splash screen bug

const InitialisationAnimation = ({
  onComplete,
}: {
  onComplete: () => void;
}) => {
  const lineCount = 5;
  const [linesRef] = useState(() =>
    Array(lineCount)
      .fill(0)
      .map(() => createRef<HTMLDivElement>())
  );
  const scrollTextRef = useRef<HTMLDivElement>(null);
  const mainTextRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Filtering Null Elements
    const lineElements = linesRef
      .filter((ref, i) => ref.current && i > 0 && i < lineCount)
      .map((ref) => ref.current);

    // Initialisation: scaleY is compositor-only, unlike animating height
    gsap.set(lineElements, { scaleY: 0, transformOrigin: "top" });

    const t2 = gsap.timeline({ onComplete: onComplete });
    t2.to(lineElements, {
      scaleY: 1,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out",
    });

    t2.fromTo(
      mainTextRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.4, ease: "power2.out" },
      "-=0.3"
    );

    t2.fromTo(
      scrollTextRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" },
      "<"
    );

    // Infinite loops live outside the timeline so it can complete
    const spin = gsap.to(starRef.current, {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: "none",
    });
    const bob = gsap.to(scrollTextRef.current, {
      y: -5,
      repeat: -1,
      yoyo: true,
      duration: 0.6,
      ease: "sine.inOut",
    });

    return () => {
      t2.kill();
      spin.kill();
      bob.kill();
    };
  }, [linesRef, onComplete]);

  return (
    <>
      {/* Vignette */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white dark:bg-black z-20"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 60%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 80%, black 100%)",
        }}
      ></div>
      {/* Line Animation */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${lineCount}, minmax(0, 1fr))`,
        }}
        className="h-dvh w-full bg-black overflow-hidden absolute top-0 z-0"
      >
        {[...Array(lineCount)].map((_, i) => {
          if (i > 0 && i < lineCount) {
            return (
              <div key={i} className="relative">
                <div
                  ref={linesRef[i]}
                  className="border-l border-white/20 h-full absolute left-0 will-change-transform"
                />
              </div>
            );
          } else {
            return <div key={i} />;
          }
        })}
      </div>
      {/* NavBar */}
      <Navbar />
      {/* Home Main Content */}
      <motion.div
        ref={mainTextRef}
        className="h-full relative  bg-tranparent text-white text-5xl sm:text-7xl md:text-[6rem] text-center leading-tight px-6 z-20 pointer-events-none top-1/2 -translate-y-1/2 font-light font-serif left-1/2 -translate-x-1/2 w-full flex justify-center flex-col items-center"
      >
        <div ref={starRef} className="absolute -z-50 overflow-hidden">
          <Image
            src="/images/greystar.png"
            alt=""
            width={400}
            height={400}
            className="aspect-square p-0 m-0 rotate-10 w-56 md:w-[400px]"
          />
        </div>
        The Developer who Designs{" "}
      </motion.div>
      <motion.div className="fixed bottom-[7vh] left-1/2 -translate-x-1/2 mix-blend-difference whitespace-nowrap">
        <motion.div ref={scrollTextRef} className="text-base md:text-xl font-mono flex items-center">
          {"< Scroll Down"}
          <Image
            src="/images/scrolldown.png"
            alt=""
            width={30}
            height={30}
            className="aspect-square p-0 m-0 scale-[0.6]"
          ></Image>
          {">"}
        </motion.div>
      </motion.div>
      {/* About Me */}
      <motion.div className="md:min-h-full w-full bg-white text-black px-5 py-10 md:py-2 flex flex-col items-center">
        <div
          className="text-5xl md:text-[7rem] font-sans flex items-center h-fit mb-8 md:mb-0"
          id="about"
        >
          About Me{" "}
          <div className="border rounded-full h-12 w-12 md:h-[7rem] md:w-[7rem] items-center flex justify-center ml-2">
            <MoveUpRight className="h-[80%] w-[80%]" />
          </div>
        </div>
        <div className="flex flex-col lg:flex-row lg:mx-40 gap-8 lg:gap-10 h-fit w-full lg:w-[70%] items-center">
          <div className="w-56 md:w-72 lg:w-auto lg:h-[50vh] aspect-square relative shrink-0">
            <Image
              src="/images/pfp-x.jpg"
              alt="Mohikshit Ghorai"
              sizes="(min-width: 1024px) 50vh, 18rem"
              className="z-10 rounded-full hover:rotate-z-[10deg] hover:rotate-y-[10deg] transition-transform duration-300 ease-in-out"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="text-2xl md:text-[2.2rem] font-light font-sans text-center lg:text-left max-w-2xl">
            <p>
              <span className="text-lime-500">Hi</span>, I&apos;m{" "}
                <span
                  className="font-cantry text-transparent"
                  style={{
                    WebkitTextStroke: "1.5px #84cc16",
                  }}
                >
                  Mohikshit Ghorai
                </span>
            </p>
            <p className="text-lg leading-relaxed md:text-[1.5rem] md:leading-[2.5rem] mt-2">
              A passionate developer with a flair for design. I love creating
              intuitive and engaging digital experiences that blend
              functionality with aesthetics.
            </p>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default InitialisationAnimation;
