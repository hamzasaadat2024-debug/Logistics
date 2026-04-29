import React, { useState } from "react";
import { blogData } from "./blog-data";
import { moreBlogsData } from "./more-blogs-data";

import air1 from "../../assets/blog-air-1.jpg";
import air2 from "../../assets/blog-air-2.jpg";

const extraBlogs = [
  {
    id: "air-freight-vs-ocean-freight",
    title: "Air Freight vs. Ocean Freight: Which Is Right for You?",
    detailTitle: "Air Freight vs. Ocean Freight: Which Is Right for You?",
    author: "ABARGAAM Team",
    image: air1,
    detailImage: air1,
    subtitle: "Air Freight",
    content: moreBlogsData[1].content,
  },
  {
    id: "air-freight-supply-chains",
    title: "How Air Freight Keeps Global Supply Chains Moving",
    detailTitle: "How Air Freight Keeps Global Supply Chains Moving",
    author: "ABARGAAM Team",
    image: air2,
    detailImage: air2,
    subtitle: "Supply Chains",
    content: moreBlogsData[1].content,
  },
];

const allBlogs = [...blogData, ...moreBlogsData, ...extraBlogs];

const LogisticsInsightsCards = ({ onOpenBlog }) => {
  const [cursor, setCursor] = useState({ x: 50, y: 50 });
  const [hoveredId, setHoveredId] = useState(null);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section className="w-full px-3 pb-10 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {allBlogs.map((blog) => (
          <button
            key={blog.id}
            type="button"
            onClick={() => onOpenBlog(blog)}
            className="group block overflow-hidden rounded-[6px] bg-white text-left shadow-[0_4px_12px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_12px_24px_rgba(15,23,42,0.12)]"
          >
            <div
              onMouseMove={handleMove}
              onMouseEnter={() => setHoveredId(blog.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="relative overflow-hidden p-3"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="h-[165px] w-full rounded-[4px] object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* /Read cursor circle */}
              <span
                className={`pointer-events-none absolute z-20 hidden h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff8c1a] text-[15px] font-semibold text-white transition-all duration-200 md:flex ${
                  hoveredId === blog.id
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-90"
                }`}
                style={{
                  left: `${cursor.x}px`,
                  top: `${cursor.y}px`,
                }}
              >
                /Read
              </span>
            </div>

            <div className="px-4 pb-5 pt-3">
              <h3 className="text-[16px] font-semibold leading-[1.45] text-[#020617] transition-colors duration-300 group-hover:text-[#0f8ea2]">
                {blog.title}
              </h3>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default LogisticsInsightsCards;