import React from "react";

const AboutHeader = () => {
  return (
    <section className="w-full px-3 py-4 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] rounded-[8px] border border-[#d9d9d9] bg-[#efeded] px-4 py-6 shadow-[0_1px_6px_rgba(0,0,0,0.05)] sm:px-6 md:px-8">
        
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          
          {/* LEFT TITLE */}
          <h2 className="
            text-[22px] 
            font-medium 
            text-[#061a3a]
            leading-tight
            sm:text-[26px]
            md:text-[30px]
            lg:text-[34px]
          ">
            Abargaam Logistics & Consulting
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
            <span className="whitespace-nowrap tracking-[0.08em] uppercase">
              WHO WE ARE
            </span>
            <span className="text-[#0f8ea2]">•</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutHeader;