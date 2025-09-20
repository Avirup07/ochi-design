import React from "react";
import Button from "./Button";

function About() {
  return (
    <div className="w-full pt-25 pb-8 bg-[#CDEA68] rounded-3xl text-[#212121]">
      <p className="font-['Neue_Montreal'] text-6xl px-15">
        Ochi is a strategic presentation agency for forward-thinking businesses
        that need to <u>raise funds</u>, <u>sell products</u>,{" "}
        <u>explain complex ideas</u>, and <u>hire great people</u>.
      </p>
      <div className="w-full flex gap-5 border-t-2 mt-18 border-[#A6BD58] px-15 py-3">
        <div className="w-1/2">
          <div className="font-['Neue_Montreal'] text-6xl">
            Our approach&#58;
          </div>
          <div className="my-4">
            <Button text="read more" theme="black" />
          </div>
        </div>

        <div className="w-1/2 h-[72vh] rounded-xl bg-[#b0c859]"></div>
      </div>
    </div>
  );
}

export default About;
