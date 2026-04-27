import React from "react";
import { blogData } from "./blog-data";

const FeaturedBlogCard = ({ onOpenBlog }) => {
  const blog = blogData[0];

  return (
    <section className="w-full px-3 pb-8 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <button
          type="button"
          onClick={() => onOpenBlog(blog)}
          className="group block w-full overflow-hidden rounded-[4px] bg-white text-left shadow-[0_4px_12px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_12px_24px_rgba(15,23,42,0.13)]"
        >
          <div className="overflow-hidden">
            <img
              src={blog.image}
              alt={blog.title}
              className="h-[360px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          <div className="px-4 py-5">
            <h3 className="text-[16px] font-normal text-[#020617] transition-colors duration-300 group-hover:text-[#0f8ea2]">
              {blog.title}
            </h3>
          </div>
        </button>
      </div>
    </section>
  );
};

export default FeaturedBlogCard;