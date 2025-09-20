import React from "react";
import Card from "./FeaturedCards"
import Button from "./Button";

function Featured() {
  return (
    <div className="w-full py-25 rounded-t-3xl bg-[#F1F1F1] text-[#212121]">
      <p className="font-['Neue_Montreal'] text-6xl px-15 tracking-tight">
        Featured projects
      </p>
      <div className="cards w-full border-t-2 border-[#D2D2D2] mt-10 px-15">
        {/* <div className="cardcontainer w-1/2">
          <div className="card w-full h-full relative">
            <p className="font-[Neue_Montreal] uppercase text-[#212121] flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 bg-[#212121] rounded-full"></span>
              salience labs
            </p>
            <div className="w-full h-[85vh] mt-3 bg-[#B2B2B270] rounded-xl overflow-hidden">
              <img
                className="w-full h-full bg-cover"
                src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png"
                alt=""
              />
            </div>
            <p className="absolute left-full top-1/2 -translate-x-1/2 -translate-y-1/2 z-[999] uppercase font-[Founders_Grotesk] whitespace-nowrap pointer-events-none text-[#CDEA68] text-9xl">
              {"salience labs".split("").map((item, index) => (
                <span key={index}>{item}</span>
              ))}
            </p>
          </div>
        </div> */}

        {/* <div className="cardcontainer w-1/2">
          <div className="card w-full h-full relative">
            <p className="font-[Neue_Montreal] uppercase text-[#212121] flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 bg-[#212121] rounded-full"></span>
              cardboard spaceship
            </p>
            <div className="w-full h-[85vh] mt-3 bg-[#0366c970] rounded-xl overflow-hidden">
              <img
                src="https://ochi.design/wp-content/uploads/2024/08/CS_Website_1-1326x1101.png"
                alt=""
                className="h-full w-full bg-cover"
              />
            </div>
            <p className="absolute right-full top-1/2 translate-x-1/2 -translate-y-1/2 z-[999] uppercase font-[Founders_Grotesk] whitespace-nowrap pointer-events-none text-[#CDEA68] text-9xl">
              {"cardboard spaceship".split("").map((item, index) => (
                <span key={index}>{item}</span>
              ))}
            </p>
          </div>
        </div> */}

        <div className="grid grid-cols-2 gap-4 pt-12">
          <Card
            name="salience labs"
            img="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png"
            fallbackColor="#B2B2B270"
            align="left"
          />

          <Card
            name="cardboard spaceship"
            img="https://ochi.design/wp-content/uploads/2024/08/CS_Website_1-1326x1101.png"
            fallbackColor="#0366c970"
            align="right"
          />
        </div>

        <div className="flex items-center justify-center mt-25">
          <Button text="view all case studies" theme="black"/>
        </div>
      </div>
    </div>
  );
}

export default Featured;
