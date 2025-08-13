import React, { useState, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import img1 from "../images/img1.png";
import img2 from "../images/img2.png";
import img3 from "../images/img3.png";

const categories = {
  "Development & IT": [
    { title: "Frontend Developer", count: "150k+ devs", image: img1, bg: "bg-gradient-to-t from-blue-900 to-blue-500" },
    { title: "Backend Developer", count: "130k+ devs", image: img2, bg: "bg-black" },
    { title: "Fullstack Developer", count: "100k+ devs", image: img3, bg: "bg-gradient-to-t from-blue-900 to-blue-500" },
    { title: "Fullstack Developer", count: "100k+ devs", image: img1, bg: "bg-gradient-to-t from-blue-900 to-blue-500" },

  ],
  "Design & Creative": [
    { title: "User experience designers", count: "320k+ designer", image: "https://via.placeholder.com/400x250?text=UX+Design", bg: "bg-gradient-to-t from-blue-900 to-blue-500" },
    { title: "User interface designers", count: "320k+ designer", image: "https://via.placeholder.com/400x250?text=UI+Design", bg: "bg-black" },
    { title: "Graphics designer", count: "320k+ designer", image: "https://via.placeholder.com/400x250?text=Graphics", bg: "bg-gradient-to-t from-blue-900 to-blue-500" },
  ],
  "Sales & Marketing": [
    { title: "Digital Marketer", count: "250k+ marketers", image: "https://via.placeholder.com/400x250?text=Digital+Marketing", bg: "bg-black" },
    { title: "SEO Specialist", count: "200k+ specialists", image: "https://via.placeholder.com/400x250?text=SEO", bg: "bg-gradient-to-t from-blue-900 to-blue-500" },
  ],
  "Writing & Translation": [
    { title: "Copywriter", count: "180k+ writers", image: "https://via.placeholder.com/400x250?text=Copywriting", bg: "bg-gradient-to-t from-blue-900 to-blue-500" },
    { title: "Technical Writer", count: "120k+ writers", image: "https://via.placeholder.com/400x250?text=Technical+Writing", bg: "bg-black" },
  ],
};

export default function TopSkills() {
  const [activeCategory, setActiveCategory] = useState("Design & Creative");
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="max-w-[1100px] mx-auto px-6 py-10">
      <h2 className="text-center text-[43px] font-bold mb-4">
        Top skills categories
      </h2>

      <div className="flex flex-col justify-center items-center">
      <div className="flex justify-center gap-6 text-sm mt-[15px] font-medium mb-4">
  {Object.keys(categories).map((cat) => (
    <button
      key={cat}
      onClick={() => setActiveCategory(cat)}
      className={`pb-1 ${
        activeCategory === cat
          ? "text-red-500 border-b-[3px] border-red-500"
          : "text-gray-500 hover:text-black border-b-[3px] border-transparent"
      }`}
    >
      {cat}
    </button>
  ))}
</div>

        <div className="bg-gray-500 h-[1px] w-[550px] mt-[-17px]"></div>
      </div>

      <p className="text-center text-black font-semibold mt-[25px] max-w-[390px] mx-auto mb-8">
        Bringing your ideas to life with innovative design. Crafting unique
        visuals that make your brand stand out.
      </p>

      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-lg p-2 rounded-full z-10"
        >
          <FaChevronLeft />
        </button>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth hide-scrollbar"
        >
          {categories[activeCategory].map((skill, idx) => (
            <div
              key={idx}
              className="min-w-[220px] sm:min-w-[260px] rounded-xl overflow-hidden flex-shrink-0 relative"
            >
              <img
                src={skill.image}
                alt={skill.title}
                className="w-full h-[200px] object-cover"
              />
              <div
                className={`${skill.bg} absolute inset-0 bg-opacity-70 flex flex-col justify-end p-4`}
              >
                <span className="text-sm text-white opacity-80">
                  {skill.count}
                </span>
                <h3 className="text-lg font-semibold text-white">
                  {skill.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-lg p-2 rounded-full z-10"
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}
