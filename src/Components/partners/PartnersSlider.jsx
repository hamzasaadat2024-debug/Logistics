import React from "react";
import { partnersData } from "./partners-data";

const PartnersSlider = () => {
  const duplicatedPartners = [...partnersData, ...partnersData];

  return (
    <section className="w-full px-3 pb-6 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] overflow-hidden rounded-[8px] bg-white px-4 py-6 shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:px-6">
        <div className="group overflow-hidden">
          <div className="flex w-max animate-[partnersMarquee_28s_linear_infinite] gap-5 group-hover:[animation-play-state:paused]">
            {duplicatedPartners.map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className="flex w-[210px] shrink-0 flex-col items-center"
              >
                <div className="flex h-[104px] w-full items-center justify-center rounded-[10px] border border-[#e5e7eb] bg-white px-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_8px_18px_rgba(0,0,0,0.10)]">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-[58px] w-auto max-w-full object-contain grayscale-0 transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>

                <p className="mt-4 text-center text-[15px] font-medium text-[#6b7280]">
                  {partner.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSlider;