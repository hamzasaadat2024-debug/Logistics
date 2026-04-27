import React from "react";
import { Link } from "react-router-dom";
import visionImg from "../../assets/vision.jpg";

const VisionSection = () => {
  return (
    <section className="w-full px-3 pb-8 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 rounded-[12px] bg-white px-6 py-8 shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:px-10 sm:py-10 lg:grid-cols-2">

        {/* LEFT */}
        <div>
          <span className="inline-block rounded-[6px] bg-[#1f7a6b] px-5 py-2 text-[16px] font-medium text-white">
            Our Vision
          </span>

          <p className="mt-6 max-w-[540px] text-[16px] leading-[1.7] text-[#334155]">
            To be the most trusted regional partner for supply chain management
            and strategic monitoring, recognized for our ability to navigate
            complex environments with transparency.
          </p>

          <Link
            to="/contact"
            className="mt-6 inline-block text-[16px] font-medium text-[#0f8ea2] transition-colors duration-300 hover:text-[#f28c28]"
          >
            Contact Us -&gt;
          </Link>
        </div>

        {/* RIGHT IMAGE */}
        <div className="overflow-hidden rounded-[10px] shadow-[0_6px_16px_rgba(0,0,0,0.12)]">
          <img
            src={visionImg}
            alt="Community engagement"
            className="h-[260px] w-full object-cover sm:h-[300px]"
          />
        </div>

      </div>
    </section>
  );
};

export default VisionSection;