import React from "react";
import HeroMediaCard from "./HeroMediaCard";

const HeroContent = ({ onOpenVideo }) => {
  return (
    <>
      <h1 className="max-w-[620px] text-[34px] font-medium leading-[1.08] tracking-[-0.02em] text-[#0c1526] sm:text-[42px] md:text-[50px] lg:text-[58px]">
        Integrated Operational & Advisory Solutions for NGOs and Growing Organizations.
      </h1>

      <div className="mt-8">
        <HeroMediaCard onOpenVideo={onOpenVideo} />
      </div>

      <p className="mt-8 max-w-[470px] text-[20px] leading-[1.75] text-[#2d3f5c]">
        Abargaam Logistics & Consulting delivers practical and sustainable
        solutions to complex operational challenges, helping organizations
        serve communities across Afghanistan with confidence.
      </p>

      <button className="group relative mt-8 h-[56px] w-[190px] overflow-hidden rounded-lg bg-[#0f8ea2] font-semibold text-white transition-all duration-300 hover:bg-[#f28c28]">
        <span className="relative block h-full w-full overflow-hidden">
          <span className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-full">
            Contact Us
          </span>
          <span className="absolute inset-0 flex translate-y-full items-center justify-center transition-transform duration-300 group-hover:translate-y-0">
            Contact Us
          </span>
        </span>
      </button>
    </>
  );
};

export default HeroContent;