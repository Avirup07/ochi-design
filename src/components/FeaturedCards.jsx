import { motion } from "framer-motion";
import { Power4 } from "gsap/all"
import React, { useState } from "react";

function Cards({ name, img, fallbackColor, align }) {
  const [isHovering, setHovering] = useState(false);

  // Determine className based on `align` prop
  const labelClassName = `
    absolute 
    ${
      align === "left"
        ? "left-full -translate-x-1/2"
        : "right-full translate-x-1/2"
    } 
    top-1/2 
    -translate-y-1/2 
    z-[999] 
    uppercase 
    font-[Founders_Grotesk] 
    whitespace-nowrap 
    pointer-events-none 
    text-[#CDEA68] 
    text-9xl
  `;

  return (
    <div className="cardcontainer">
      <div className="card w-full h-full relative">
        {/* Tag */}
        <p className="font-[Neue_Montreal] uppercase text-[#212121] flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-[#212121] rounded-full"></span>
          {name}
        </p>

        {/* Image container */}
        <div
          className="w-full h-[85vh] mt-3 rounded-xl overflow-hidden"
          style={{ backgroundColor: fallbackColor }}
        >
          <img
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => {
              setHovering(false);
            }}
            className="w-full h-full object-cover"
            src={img}
            alt={name}
          />
        </div>

        {/* Floating Label */}
        <p className={`${labelClassName} overflow-hidden`}>
          {name.split("").map((char, i) => (
            <motion.span
              initial={{ y: "100%" }}
              animate={isHovering ? { y: "0" } : { y: "100%" }}
              transition={{ ease: [0.22, 1, 0.36, 1], delay: i * 0.02 }}
              className="inline-block"
              key={i}
            >
              {char}
            </motion.span>
          ))}
        </p>
      </div>
    </div>
  );
}

export default Cards;
