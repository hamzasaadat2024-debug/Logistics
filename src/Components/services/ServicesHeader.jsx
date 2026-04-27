import React from "react";

const ServicesHeader = () => {
  return (
    <section className="w-full px-3 py-4 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] rounded-[8px] border border-[#d3d2d2] bg-[#ffffff] px-4 py-5 shadow-[0_1px_6px_rgba(0,0,0,0.05)] sm:px-6 sm:py-6 md:px-8 md:py-7">
        
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          
          {/* LEFT TITLE */}
          <h2 className="
            text-[20px] 
            font-semibold 
            text-[#061a3a]
            leading-tight
            sm:text-[24px]
            md:text-[28px]
            lg:text-[30px]
          ">
            Core Services We Deliver
          </h2>

          {/* RIGHT TEXT */}
          <div className="
            flex 
            items-center 
            gap-2 
            text-[13px] 
            text-[#1d2f4f]
            sm:gap-3
            sm:text-[14px]
            md:text-[15px]
          ">
            <span className="text-[#0f8ea2]">•</span>
            <span className="whitespace-nowrap">Home Services</span>
            <span className="text-[#0f8ea2]">•</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ServicesHeader;