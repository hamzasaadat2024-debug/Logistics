import React from "react";
import { Link } from "react-router-dom";
import missionImg from "../../assets/1vision.jpg";

const MissionSection = () => {
  return (
    <section className="w-full px-3 pb-8 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-8 rounded-[12px] bg-white px-6 py-6 shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:px-8 lg:grid-cols-2 lg:gap-10">
        {/* LEFT IMAGE */}
        <div className="overflow-hidden rounded-[6px] shadow-[0_6px_16px_rgba(0,0,0,0.12)]">
          <img
            src={missionImg}
            alt="Afghanistan mountain road"
            className="h-[280px] w-full object-cover sm:h-[330px] lg:h-[350px]"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:pl-4">
          <span className="inline-block rounded-[4px] bg-[#137c70] px-5 py-3 text-[24px] font-medium leading-none text-white">
            Our Mission
          </span>

          <p className="mt-12 max-w-[590px] text-[16px] leading-[1.8] text-[#1f3553]">
            To provide seamless logistics and consultancy solutions that bridge
            the gap between international standards and local realities, ensuring
            every project is delivered with integrity and precision.
          </p>

          <Link
            to="/services"
            className="mt-12 inline-block text-[16px] font-normal text-[#007c72] transition-colors duration-300 hover:text-[#f28c28]"
          >
            Our Services -&gt;
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;