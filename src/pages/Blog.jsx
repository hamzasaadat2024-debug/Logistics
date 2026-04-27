import React, { useState } from "react";
import { motion } from "framer-motion";

import BlogPageBanner from "../Components/blogPage/BlogPageBanner";
import FeaturedReadsHeader from "../Components/blogPage/FeaturedReadsHeader";
import FeaturedBlogCard from "../Components/blogPage/FeaturedBlogCard";
import MoreBlogsHeader from "../Components/blogPage/MoreBlogsHeader";
import MoreBlogsCards from "../Components/blogPage/MoreBlogsCards";
import LogisticsInsightsHeader from "../Components/blogPage/LogisticsInsightsHeader";
import LogisticsInsightsCards from "../Components/blogPage/LogisticsInsightsCards";
import JourneySection from "../Components/global/JourneySection";

const Blog = () => {
  const [selectedBlog, setSelectedBlog] = useState(null);

  const openBlog = (blog) => {
    setSelectedBlog(blog);

    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 50);
  };

  return (
    <main>
      {!selectedBlog ? (
        <>
          {/* MAIN BLOG PAGE */}
          <BlogPageBanner />
          <FeaturedReadsHeader />
          <FeaturedBlogCard onOpenBlog={openBlog} />

          {/* ONLY HERE (MAIN PAGE) */}
          <LogisticsInsightsHeader />
          <LogisticsInsightsCards onOpenBlog={openBlog} />
        </>
      ) : (
        <>
          {/* BLOG DETAIL PAGE */}
          <motion.section
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full px-3 py-4 sm:px-4 md:px-6 lg:px-8"
          >
            <div className="mx-auto max-w-[1280px] overflow-hidden rounded-[8px] bg-white shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
              {/* HERO IMAGE */}
              <div className="relative h-[300px] overflow-hidden bg-black sm:h-[340px] md:h-[380px]">
                <img
                  src={selectedBlog.detailImage}
                  alt={selectedBlog.detailTitle}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-black/50" />

                <div className="relative z-10 flex h-full flex-col justify-between px-6 py-8 sm:px-10 md:px-12">
                  <motion.h1
                    initial={{ opacity: 0, y: 55 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="max-w-[820px] text-[34px] font-normal leading-[1.1] text-white sm:text-[44px]"
                  >
                    Explore The Role of AI
                    <br />
                    in Revolutionizing the Logistics Industry
                  </motion.h1>

                  <motion.div
                    initial={{ opacity: 0, y: 45 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.15,
                      ease: "easeOut",
                    }}
                    className="self-end text-[15px] font-medium text-white"
                  >
                    [Home / {selectedBlog.subtitle}]
                  </motion.div>
                </div>
              </div>

              {/* CONTENT */}
              <div className="mx-auto max-w-[880px] px-6 py-8 sm:px-8">
                <h2 className="text-[24px] font-semibold leading-[1.3] text-[#020617]">
                  {selectedBlog.detailTitle}
                </h2>

                <p className="mt-4 text-[13px] text-[#334155]">
                  By {selectedBlog.author}
                </p>

                {selectedBlog.content.map((section, index) => {
                  if (section.image) {
                    return (
                      <img
                        key={index}
                        src={section.image}
                        alt="Blog"
                        className="mt-8 h-[360px] w-full object-cover"
                      />
                    );
                  }

                  if (section.quote) {
                    return (
                      <div
                        key={index}
                        className="mt-8 bg-[#169aaa] px-8 py-8 text-center text-white"
                      >
                        <p className="text-[42px] font-serif leading-none">
                          ”
                        </p>
                        <p className="mx-auto max-w-[620px] text-[15px] font-semibold italic leading-[1.7]">
                          {section.quote}
                        </p>
                      </div>
                    );
                  }

                  return (
                    <div key={index} className="mt-7">
                      <h3 className="text-[22px] font-semibold text-[#020617]">
                        {section.heading}
                      </h3>

                      <p className="mt-3 text-[15px] leading-[1.75] text-[#020617]">
                        {section.text}
                      </p>

                      {section.solution && (
                        <p className="mt-3 text-[15px] leading-[1.75] text-[#020617]">
                          {section.solution}
                        </p>
                      )}
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setSelectedBlog(null)}
                  className="mt-8 text-[15px] font-semibold text-[#0f8ea2] transition hover:text-[#f28c28]"
                >
                  Back to Blogs
                </button>
              </div>
            </div>
          </motion.section>

          {/* ONLY HERE (DETAIL PAGE) */}
          <MoreBlogsHeader />
          <MoreBlogsCards onOpenBlog={openBlog} />
        </>
      )}

      {/* ALWAYS AT BOTTOM */}
      <JourneySection />
    </main>
  );
};

export default Blog;