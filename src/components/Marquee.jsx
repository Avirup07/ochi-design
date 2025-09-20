import React from "react";
import { motion } from "framer-motion";

function Marquee() {
  return (
    <div
      data-scroll
      data-scroll-section
      data-scroll-speed="0.1"
      className="w-full py-25 rounded-t-3xl bg-[#004D43]"
    >
      <div className="text uppercase font-['Founders_Grotesk'] border-t-2 border-b-2 border-white/30 flex whitespace-nowrap overflow-hidden">
        <motion.h1
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ ease: "linear", duration: 10, repeat: Infinity }}
          className="text-[25rem] -mb-7 -mt-20 leading-none text-white pr-10"
        >
          we are ochi
        </motion.h1>
        <motion.h1
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ ease: "linear", duration: 10, repeat: Infinity }}
          className="text-[25rem] -mb-7 -mt-20 leading-none text-white pr-10"
        >
          we are ochi
        </motion.h1>
      </div>
    </div>
  );
}

export default Marquee;
