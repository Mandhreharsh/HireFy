import React from "react";
import qualityWorkImg from "../images/quality.png"; // replace with actual image
import noCostImg from "../images/cost.png"; // replace with actual image
import safeSecureImg from "../images/secure.png"; // replace with actual image

export default function WhyHirefy() {
  const features = [
    {
      img: qualityWorkImg,
      title: "Quality work",
      desc: "Hirefy connects you with trusted people to get quality work done."
    },
    {
      img: noCostImg,
      title: "No cost until you hire",
      desc: "With Hirefy, you pay nothing until you hire someone."
    },
    {
      img: safeSecureImg,
      title: "Safe and secure",
      desc: "Hirefy keeps your projects safe and your payments secure."
    }
  ];

  return (
    <div className="flex items-center bg-black justify-center w-[1520px]">
      <section className="bg-[#fff8f0] w-[1520px] h-[662px] py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Section Heading */}
        <h2 className="text-[53px] font-bold text-gray-900 mb-4">Why Hirefy</h2>
        <p className="text-gray-600 text-[20px] mb-12 max-w-[490px] mx-auto">
          Hirefy helps clients and freelancers work together. It makes finding
          jobs and hiring people easy. We make sure the work gets done right
          and on time.
        </p>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <img
                src={feature.img}
                alt={feature.title}
                className="mx-auto mb-4 w-[100px] h-[100px] object-contain"
              />
              <h3 className="text-[28px] font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-[20px]">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
}
