import React from "react";
import { Fuel, ClipboardCheck } from "lucide-react";
import usaidLogo from "../../assets/partners/logo2.png";
import pinLogo from "../../assets/partners/logo5.png";

const ExperienceCards = () => {
  return (
    <section className="w-full px-3 pb-8 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
        {/* LEFT CARD */}
        <div className="group relative overflow-hidden rounded-[12px] bg-white px-6 py-6 shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-[2px] hover:shadow-[0_8px_18px_rgba(0,0,0,0.08)] sm:px-7">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[13px] font-semibold tracking-[0.08em] text-[#007c72]">
              2019 - 2021
            </p>

            <img
              src={usaidLogo}
              alt="USAID"
              className="h-[34px] w-auto object-contain"
            />
          </div>

          <div className="mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#dff3ee] text-[#0f8e83]">
            <Fuel className="h-4 w-4" strokeWidth={2.3} />
          </div>

          <h3 className="mt-5 text-[20px] font-medium leading-[1.35] text-[#071a3b] sm:text-[21px]">
            Fuel Management Systems | SESTICA - USAID
          </h3>

          <p className="mt-3 max-w-[610px] text-[14px] leading-[1.65] text-[#4b5563]">
            Engineered and deployed a strategic fuel management project for the
            Ministry of Interior to combat waste and corruption. Successfully
            piloted across these key locations with real-time tracking integration.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {["GOVERNANCE LOGIC", "TRACKING SYSTEMS", "SECURITY TOOLS"].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#111827] px-4 py-2 text-[11px] font-medium text-[#111827]"
                >
                  {tag}
                </span>
              )
            )}
          </div>

          <div className="absolute -bottom-12 -right-10 h-[92px] w-[92px] rounded-full border-[7px] border-[#e5e7eb]" />
        </div>

        {/* RIGHT CARD */}
        <div className="group relative overflow-hidden rounded-[10px] bg-[#078fa3] px-6 py-6 text-white shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-[2px] hover:shadow-[0_8px_18px_rgba(0,0,0,0.10)]">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[13px] font-semibold tracking-[0.08em] text-white">
              2021 - 2022
            </p>

            <img
              src={pinLogo}
              alt="People in Need"
              className="h-[40px] rounded-[4px] bg-white object-contain px-2 py-1"
            />
          </div>

          <div className="mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white">
            <ClipboardCheck className="h-4 w-4" strokeWidth={2.3} />
          </div>

          <h3 className="mt-5 max-w-[320px] text-[21px] font-semibold leading-[1.15] text-white">
            Post-Distribution Monitoring (PDM) | People in Need (PIN)
          </h3>

          <p className="mt-4 text-[14px] font-medium leading-[1.65] text-white">
            Conducted large-scale post-distribution monitoring and evaluation
            across Samangan, Jawzjan, and Sar-e Pol Provinces, Afghanistan.
          </p>

          <div className="mt-6 border-t border-white/40 pt-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.03em] text-white">
              Regions : Samangan, Jawzjan, Balkh
            </p>
          </div>

          <div className="absolute -bottom-10 -right-8 h-[90px] w-[90px] rounded-full border-[7px] border-white/10" />
        </div>
      </div>
    </section>
  );
};

export default ExperienceCards;