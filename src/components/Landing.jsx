import React from "react";
import { RxArrowTopRight } from "react-icons/rx";
import { motion } from "framer-motion";

function Landing() {
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-0.7" className="w-full h-screen bg-[#F1F1F1] p-1">
      <div className="textstructure mt-35 px-15">
        {["we create", "eye-opening", "presentations"].map((item, idx) => {
          return (
            <div className="masker" key={idx}>
              <div className="w-fit flex overflow-hidden">
                {idx === 1 && (
                  <motion.div
                    initial={{ width: 0, marginRight: 0 }}
                    animate={{ width: "9vw", marginRight: "1vw" }}
                    transition={{ ease: [0.76, 0, 0.24, 1], duration: 1, delay: 1 }}
                    className="h-[13.2vh] bg-green-500 relative top-4 rounded-md"
                  ></motion.div>
                )}
                <h1 className='font-["Founders_Grotesk"] leading-[0.75] uppercase text-[9rem]'>
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t-2 border-[#D2D2D2] mt-28 flex items-center justify-between py-3 px-15">
        {[
          "For public and private companies",
          "From the first pitch to IPO",
        ].map((item, idx) => {
          return (
            <p
              key={idx}
              className='text-md font-100 text-[17px] tracking-tight leading-none font-["Neue_Montreal"]'
            >
              {item}
            </p>
          );
        })}
        <div className="start flex gap-1.5 items-center">
          <div className='px-3.5 py-[3px] border-[2px] border-zinc-500 font-light rounded-full uppercase font-["Neue_Montreal"]'>
            Start the Project
          </div>
          <div className="w-8.5 h-8.5 flex items-center justify-center rounded-full border-[2px] border-zinc-500">
            <RxArrowTopRight />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing;
