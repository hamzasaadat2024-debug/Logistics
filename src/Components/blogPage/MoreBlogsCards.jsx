import React, { useState } from "react";
import { moreBlogsData } from "./more-blogs-data";

const MoreBlogsCards = ({ onOpenBlog }) => {
  const [cursor, setCursor] = useState({ x: 50, y: 50 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section className="w-full px-3 pb-10 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {moreBlogsData.map((blog) => (
          <button
            key={blog.id}
            type="button"
            onClick={() => onOpenBlog(blog)}
            className="group block text-left"
          >
           <div
  onMouseMove={handleMove}
  className="relative overflow-hidden rounded-t-[6px] bg-white p-4"
>
              <img
                src={blog.image}
                alt={blog.title}
                className="h-[190px] w-full rounded-[4px] object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              <span
                className="pointer-events-none absolute hidden h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff8c1a] text-[16px] font-semibold text-white transition-opacity duration-300 group-hover:flex"
                style={{
                  left: cursor.x,
                  top: cursor.y,
                }}
              >
                /Read
              </span>
            </div>

            <div className="rounded-b-[6px] bg-white px-4 py-5 shadow-[0_3px_10px_rgba(15,23,42,0.05)]">
              <h3 className="text-[17px] font-semibold leading-[1.45] text-[#020617] transition-colors duration-300 group-hover:text-[#0f8ea2]">
                {blog.title}
              </h3>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default MoreBlogsCards;