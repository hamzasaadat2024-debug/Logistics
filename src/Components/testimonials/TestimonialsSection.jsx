import React from "react";
import { Star } from "lucide-react";
import { testimonialsData } from "./testimonials-data";
import "./testimonials.css";

const TestimonialsSection = () => {
  const repeatedTestimonials = [
    ...testimonialsData,
    ...testimonialsData,
    ...testimonialsData,
  ];

  return (
    <section className="w-full px-3 pb-6 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] overflow-hidden rounded-[8px] bg-white px-4 py-10 shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:px-6 sm:py-12">
        <div className="testimonial-marquee flex w-max gap-6 sm:gap-8">
          {repeatedTestimonials.map((item, index) => {
            const CompanyIcon = item.icon;

            return (
              <div
  key={`${item.id}-${index}`}
  className="group relative w-[380px] h-[400px] flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#e3e8ef] bg-white p-7 shadow-[0_4px_12px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_14px_32px_rgba(15,23,42,0.14)]"
>
               <div className="absolute bottom-0 left-0 h-[4px] w-full scale-x-0 bg-gradient-to-r from-[#bff5ec] via-[#14b8a6] to-[#00b894] transition-transform duration-300 group-hover:scale-x-100" />

                <div className="absolute right-5 top-5 text-[78px] font-serif leading-none text-[#dff7f3] sm:text-[88px]">
                  “
                </div>

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="h-12 w-12 rounded-full border-4 border-[#eef2f7] object-cover sm:h-14 sm:w-14"
                    />

                    <div>
                      <h3 className="text-[14px] font-semibold text-[#1f2937] sm:text-[15px]">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-[12px] font-medium text-[#64748b] sm:text-[13px]">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-[2px] text-[#fbbf24]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4"
                      />
                    ))}
                  </div>
                </div>

                <h4 className="relative z-10 mt-7 text-[18px] font-semibold text-[#374151] sm:text-[20px]">
                  {item.title}
                </h4>

                <p className="relative z-10 mt-5 min-h-[110px] text-[14px] leading-[1.85] text-[#667085] sm:text-[15px]">
                  "{item.text}"
                </p>

                <div className="mt-8 border-t border-[#edf0f4] pt-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e7eb] bg-[#f8fafc] text-[#9ca3af]">
                      <CompanyIcon className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b0bdcc] sm:text-[12px]">
                        Company
                      </p>
                      <p className="mt-1 text-[13px] font-semibold text-[#475569] sm:text-[14px]">
                        {item.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;