import React from 'react'

function Button({ text, theme }) {
  return (
    <div>
      <button
        className={`uppercase rounded-50 font-['Neue_Montreal'] ${
          theme === "black"
            ? "bg-[#212121] text-white"
            : "bg-transparent border-1 border-[#212121]"
        } px-6 py-4 rounded-full flex items-center justify-center gap-8`}
      >
        {text}
        <div
          className={`w-[8.5px] h-[8.5px] ${
            theme === "black"
              ? "bg-white"
              : "bg-[#212121]"
          } rounded-full`}
        ></div>
      </button>
    </div>
  );
}

export default Button