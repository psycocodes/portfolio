import React from "react";

const WorkTextUI = ({
  text,
  isClickable = false,
}: {
  text: string;
  isClickable?: boolean;
}) => {
  return (
    <div className="perspective-[800px] group">
      <div
        className={`md:rotate-y-[-25deg] md:rotate-z-[-2deg] md:-translate-y-[10px] group-hover:transform-none
                md:scale-110 group-hover:scale-100
                text-black group-hover:text-transparent
                group-hover:translate-y-0
                transition-[transform,translate,scale,color] duration-300 ease-out will-change-transform
                origin-right 
                ${
                  isClickable
                    ? "pointer-events-auto cursor-pointer"
                    : "pointer-events-none"
                }
                font-cantry text-[6vw] md:text-[min(10vh,6vw)] whitespace-nowrap uppercase font-bold text-right
               `}
        style={{
          WebkitTextStroke: "2px rgba(0, 0, 0, 0.5)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

export default WorkTextUI;
