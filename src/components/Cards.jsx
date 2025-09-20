import React from "react";

function Cards() {
  return (
    <div className="w-full h-screen flex gap-4 bg-[#F1F1F1] px-15 rounded-xl overflow-hidden">
      <div className="cardcontainer w-1/2 h-[57vh]">
        <div className="card relative w-full h-full bg-[#004D43] rounded-xl">
          <div className="logo absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <img
              className="w-35 object-contain"
              src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg"
              alt=""
            />
          </div>
          <button className="absolute left-8.5 bottom-7.5 text-[#CDEA68] font-[Neue_Montreal] border-1 py-1 px-3 rounded-full">
            &copy;2019-2022
          </button>
        </div>
      </div>
      <div className="cardcontainer w-1/2 h-[57vh] flex gap-4 items-center justify-center">
        <div className="card relative w-1/2 h-full bg-[#212121] rounded-xl">
          <div className="logo absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <img
              className="w-35 object-contain"
              src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg"
              alt=""
            />
          </div>
          <button className="absolute left-8.5 bottom-7.5 text-white font-[Neue_Montreal] border-1 py-1 px-3 rounded-full uppercase">
            rating 5.0 on clutch
          </button>
        </div>
        <div className="card relative w-1/2 h-full bg-[#212121] rounded-xl">
          <div className="logo absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <img
              className="w-25 object-contain"
              src="https://ochi.design/wp-content/uploads/2022/04/logo003.png"
              alt=""
            />
          </div>
          <button className="absolute left-8.5 bottom-7.5 text-white font-[Neue_Montreal] border-1 py-1 px-3 rounded-full uppercase">
            buisness bootcamp alumini
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cards;
