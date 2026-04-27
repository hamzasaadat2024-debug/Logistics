import React from "react";
import { whyWorkData } from "./why-work-data";
import workerImage from "../../assets/why-work-image.jpg";

const WhyWorkSection = () => {
  const featuredCard = whyWorkData.find((item) => item.featured);
  const normalCards = whyWorkData.filter((item) => !item.featured && !item.wide);
  const wideCard = whyWorkData.find((item) => item.wide);

  return (
    <section className="w-full  px-3 py-6 sm:px-4 md:px-6 lg:px-8">
  <div className="mx-auto max-w-[1280px] rounded-[8px] bg-[#fffffe] p-4 shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:p-5 lg:p-6">
        <div className="mb-4 max-w-[220px]">
          <h2 className="text-[28px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#111827] sm:text-[32px]">
            Reasons to
            <br />
            Work With Us
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.08fr_0.92fr] lg:gap-5">
          {/* Left Side */}
          <div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Featured card */}
              {featuredCard && (
                <div className="rounded-[14px] bg-[#14b8a6] px-4 pb-4 pt-3 text-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] sm:col-span-2 sm:px-5 sm:pb-5 sm:pt-4">
                  <div className="text-[40px] font-semibold leading-none tracking-[-0.03em] sm:text-[44px]">
                    7+
                  </div>

                  <h3 className="mt-4 text-[18px] font-semibold leading-[1.25] tracking-[-0.01em] text-white sm:text-[19px]">
                    {featuredCard.title}
                  </h3>

                  <p className="mt-4 max-w-[430px] text-[14px] font-normal leading-[1.7] text-white/95 sm:text-[15px]">
                    {featuredCard.description}
                  </p>
                </div>
              )}

              {/* Four small cards */}
              {normalCards.map((item, index) => {
                const Icon = item.icon;

                const iconBg =
                  index === 0
                    ? "bg-[#14b8a6]"
                    : index === 1
                    ? "bg-[#3b82f6]"
                    : index === 2
                    ? "bg-[#f29a34]"
                    : "bg-[#315fe6]";

                return (
                  <div
                    key={item.id}
                    className="rounded-[18px] border border-[#d7dde5] bg-[#f6f6f4] px-6 pb-5 pt-5 shadow-[0_4px_10px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_10px_18px_rgba(0,0,0,0.10)]"
                  >
                    <div className={`mb-5 flex h-10 w-10 items-center justify-center rounded-full text-white ${iconBg}`}>
                      <Icon size={18} />
                    </div>

                    <h3 className="max-w-[230px] text-[17px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#0f172a]">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-[235px] text-[14px] font-normal leading-[1.7] text-[#4b5563]">
                      {item.description}
                    </p>
                  </div>
                );
              })}

              {/* Wide card */}
              {wideCard && (
                <div className="rounded-[18px] border border-[#d7dde5] bg-[#f6f6f4] px-5 pb-5 pt-4 shadow-[0_4px_10px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_10px_18px_rgba(0,0,0,0.10)] sm:col-span-2">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#0f8ea2] text-white">
                    <wideCard.icon size={18} />
                  </div>

                  <h3 className="max-w-[430px] text-[17px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#0f172a] sm:text-[18px]">
                    {wideCard.title}
                  </h3>

                  <p className="mt-3 max-w-[500px] text-[14px] font-normal leading-[1.7] text-[#4b5563]">
                    {wideCard.description}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Side */}
          <div className="overflow-hidden rounded-[8px] shadow-[0_8px_20px_rgba(0,0,0,0.08)] lg:h-full">
            <img
              src={workerImage}
              alt="Abargaam field and logistics professional"
              className="h-[420px] w-full object-cover sm:h-[500px] lg:h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyWorkSection;