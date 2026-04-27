import React from "react";

const LogisticsInsightsHeader = () => {
  return (
    <section className="w-full px-3 py-4 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] rounded-[8px] bg-white px-4 py-6 shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:px-6 md:px-8">
        
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          
          {/* LEFT */}
          <h2 className="text-[22px] font-medium text-[#071a3b] sm:text-[26px] md:text-[30px]">
            Logistics Insights
          </h2>

          {/* RIGHT */}
          <div className="flex items-center gap-2 text-[13px] text-[#1d2f4f] sm:gap-3 sm:text-[14px]">
            <span className="text-[#0f8ea2]">•</span>
            <span className="whitespace-nowrap">Blog/News</span>
            <span className="text-[#0f8ea2]">•</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default LogisticsInsightsHeader;