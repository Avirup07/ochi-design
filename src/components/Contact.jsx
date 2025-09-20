import React from "react";
import Button from "./Button";

function Contact() {
  return (
    <div className="w-full bg-[#CDEA68] pt-43 font-[Founders_Grotesk] rounded-t-3xl flex flex-col items-center">
      <p className="text-[33vh] uppercase leading-40 tracking-[-0.15rem] text-center">
        Ready <br /> to start <br /> the project?
      </p>
      <div className="buttonlist flex flex-col items-center my-12">
        <Button text="start the project" theme="black" />
        <p className="uppercase font-[Neue_Montreal] my-3">or</p>
        <Button text="hello@ochi.design" theme="transparent" />
      </div>
    </div>
  );
}

export default Contact;
