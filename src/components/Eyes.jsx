import React, { useEffect, useState } from "react";

function Eyes() {
  let [rotate, setRotate] = useState(0);

  useEffect(() => {
    window.addEventListener("mousemove", (props) => {
      let mouseX = props.clientX;
      let mouseY = props.clientY;

      let deltaX = mouseX - window.innerWidth / 2;
      let deltaY = mouseY - window.innerHeight / 2;

      var angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);

      setRotate(angle - 180);
    });
  });

  return (
    <div className="eyes w-full h-screen overflow-hidden">
      <div data-scroll data-scroll-speed="-0.7" className="h-full w-full relative bg-cover bg-center bg-[url(https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg)]">
        <div className="absolute flex items-center justify-between gap-9 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-[14vw] h-[14vw] flex items-center justify-center rounded-full bg-white">
            <div className="w-[9vw] h-[9vw] relative rounded-full bg-[#212121]">
              <div
                style={{
                  transform: `rotate(${rotate}deg)`,
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 line w-full"
              >
                <div className="w-[1.5vw] h-[1.5vw] rounded-full bg-white"></div>
              </div>
            </div>
          </div>
          <div className="w-[14vw] h-[14vw] flex items-center justify-center rounded-full bg-white">
            <div className="w-[9vw] h-[9vw] relative rounded-full bg-[#212121]">
              <div
                style={{
                  transform: `rotate(${rotate}deg)`,
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 line w-full"
              >
                <div className="w-[1.5vw] h-[1.5vw] rounded-full bg-white"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Eyes;
