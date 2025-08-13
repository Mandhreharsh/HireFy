import React from "react";
import heroImage from "../images/hero-illustration.png";
import talentImage from "../images/talent-illustration.png";
import Leaf from '../images/leaf.png';
import Leaf1 from '../images/leaf1.png';
import Leaf2 from '../images/leaf2.png';
import i1 from "../images/01.png"
import i2 from "../images/02.png"
import i3 from "../images/03.png"
import i4 from "../images/04.png"

export default function HeroSection() {
  return (
    <div className="w-full flex flex-col justify-center items-center mt-[30px]">
      {/* Top Hero */}
      <section className="relative bg-[#FF4C4A] text-white h-[272px] w-[1520px] flex items-center overflow-hidden">
        {/* Main Content */}
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between px-6 w-full relative z-10">
          {/* Left Text */}
          <div className="flex-1 text-center ml-[70px] md:text-left">
            <h1 className="text-3xl md:text-4xl text-[43px] font-bold mb-2">
              Join world’s best market place
            </h1>
            <p className="mb-4 mt-[25px] text-base">
              Find the best Talent and best works based on your skills from around the world.
            </p>
            <div className="flex mt-[25px]  flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <button className="bg-black text-white w-[143px] h-[39px] px-5 py-2 rounded-full">
                Find Talent
              </button>
          <button className="text-white border  w-[143px] h-[39px] border-white px-5 py-2 rounded-full">
  Find Work
</button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 mt-6 md:mt-0 flex justify-center">
            <img
              src={heroImage}
              alt="Hero Illustration"
              className=" w-[322px] h-[237px]"
            />
          </div>
        </div>

        {/* Background Leaves */}
        <img
          src={Leaf}
          alt="Leaf Decoration"
          className="absolute bottom-0 left-0 w-[342px] h-[257px] z-0 opacity-70"
        />

        <div className="flex flex-col gap-2">
          <img src={i1} alt="" className="w-[150px] h-[20px]"/>
          <img src={i2} alt="" className="w-[150px] h-[20px]"/>
          <img src={i3} alt="" className="w-[150px] h-[20px]"/>
          <img src={i4} alt="" className="w-[150px] h-[20px]"/>
        </div>
      </section>

      {/* Second Section */}
      <section className="relative bg-[#E9ECF3] h-[256px] w-[1520px] flex items-center overflow-hidden">
        <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row items-center justify-between px-6 w-full relative z-10">
          {/* Left Image */}
          <div className="flex-1 flex justify-center ml-[90px] mb-[-80px]">
            <img
              src={talentImage}
              alt="Find Talents Illustration"
              className=" max-h-[250px] w-[311px] "
            />
          </div>

          {/* Right Text */}
          <div className="flex-1 mr-[30px] mt-6 md:mt-0 text-center md:text-left">
            <h2 className="text-xl md:text-2xl text-[24px] font-bold mb-2">
              Find best Talents
            </h2>
            <p className="mb-4 text-base text-[20px] w-[420px] text-gray-700">
              Find the best Talent and best works based on your skills from around the world.
            </p>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-full">
              Find Talents
            </button>
          </div>
        </div>

        {/* Background Leaves for Section 2 */}
        <img
          src={Leaf1}
          alt="Leaf Decoration Left"
          className="absolute bottom-0 left-0 w-[342px] h-[257px] z-0 opacity-70"
        />
        <img
          src={Leaf2}
          alt="Leaf Decoration Right"
          className="absolute bottom-0 right-0 w-[316px] h-[237px] z-0 opacity-70"
        />
      </section>
    </div>
  );
}
