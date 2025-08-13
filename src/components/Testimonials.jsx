import React, { useState } from "react";
import samImg from "../images/sam.png";
import peryImg from "../images/pery.png";
import hendryImg from "../images/hendry.png";

export default function Testimonials() {
  const testimonials = [
    {
      img: samImg,
      text: "I code fast, clean, and responsive. I turn ideas into real websites. I build for speed and usability.",
      name: "Sam Buckely",
      role: "Web Developer",
    },
    {
      img: peryImg,
      text: "I design clean, modern websites that reflect your brand. I focus on user-friendly experiences that keep people engaged. Every site I build is fully responsive and ready for all devices.",
      name: "Pery Crockett",
      role: "Web Designer",
    },
    {
      img: hendryImg,
      text: "I help brands grow through smart digital strategies. I run SEO, content, and ad campaigns that get real results. My goal is always clear: more reach, more impact, more sales.",
      name: "Hendry Linder",
      role: "Digital Marketing",
    },
    {
      img: hendryImg,
      text: "Another great experience with Hirefy. The process was smooth and easy from start to finish.",
      name: "Alex Smith",
      role: "Project Manager",
    },
    {
      img: hendryImg,
      text: "I found the perfect developer in just a few days. Couldn't be happier!",
      name: "Jane Doe",
      role: "Startup Founder",
    },
    {
      img: samImg,
      text: "I code fast, clean, and responsive. I turn ideas into real websites. I build for speed and usability.",
      name: "Sam Buckely",
      role: "Web Developer",
    },
  ];

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / itemsPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const startIndex = currentPage * itemsPerPage;
  const currentTestimonials = testimonials.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-[53px] font-bold text-gray-900 mb-4">People talk about us</h2>
        <p className="text-black max-w-[340px] text-[20px] mx-auto">People love working with Hirefy.</p>
         <div className=" text-center flex items-center justify-center">
             <p className="text-black max-w-[390px] flex items-center justify-center text-[20px]"> Our users share great stories andresults.</p>
         </div>
         <div className=" text-center flex items-center justify-center">
             <p className="text-black max-w-[390px] text-[20px] mb-[90px]">Join the platform everyone is talking about!</p>
         </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {currentTestimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white shadow-2xl rounded-lg p-6 relative"
            >
              {/* Avatar */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-16 h-16 rounded-full border-4 border-white shadow-md"
                />
              </div>
              {/* Text */}
              <p className="text-gray-700 mt-8 mb-4 italic">"{t.text}"</p>
              <h4 className="font-bold text-gray-900">{t.name}</h4>
              <p className="text-gray-500 text-sm">{t.role}</p>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={prevPage}
            className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300"
          >
            <span className="text-gray-600 text-lg">&#8592;</span>
          </button>
          <button
            onClick={nextPage}
            className="w-8 h-8 flex items-center justify-center bg-blue-500 text-white rounded-full hover:bg-blue-600"
          >
            <span className="text-lg">&#8594;</span>
          </button>
        </div>
      </div>
    </section>
  );
}
