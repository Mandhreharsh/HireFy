import React from "react";
import Great from "../images/Great.png";
import leafleft from "../images/leaf-left.png";
import leafright from "../images/leaf-right.png";

export default function GreateWork() {
  return (
   <div className="flex items-center bg-black justify-center w-[1520px]">
     <section className="relative h-[400px] w-[1520px] bg-pink-100 overflow-hidden">
      {/* Left Top Decorative Leaf */}
      <img
        src={leafleft}
        alt=""
        className="absolute left-0 top-0 w-[215px] h-[164px] opacity-80 z-0"
      />

      {/* Bottom Right Decorative Leaf */}
      <img
        src={leafright}
        alt=""
        className="absolute right-0 bottom-0 w-[252px] h-[191px] opacity-80 z-0"
      />

      <div className=" flex justify-center items-center">
        {/* Full Width Content */}
      <div className="w-[1200px] px-6 py-12 flex flex-col md:flex-row flex items-center justify-between relative z-10">
        {/* Illustration */}
        <div className="flex-shrink-0 mb-6 md:mb-0 md:w-1/2 flex justify-center">
          <img
            src={Great}
            alt="Working Illustration"
            className="w-full max-w-sm w-[394px] h-[303px]"
          />
        </div>

        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-[-100px]">
            Find great works in your way
          </h2>
          <p className="text-black text-[20px] mt-[30px]">
            Find great work that fits your skills and style.
          </p>
          <p className="text-black text-[20px]">
            With Hirefy, you choose how and when you work.
          </p>
          <button className="bg-blue-500 text-white px-5 py-2 mt-[30px] rounded-full font-medium hover:bg-blue-600 transition">
            Find opportunities
          </button>
        </div>
      </div>
      </div>
    </section>
   </div>
  );
}
