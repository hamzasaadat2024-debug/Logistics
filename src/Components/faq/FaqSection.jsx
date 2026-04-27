import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqData } from "./faq-data";

const FaqSection = () => {
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full px-3 pb-8 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] rounded-[8px] bg-white px-4 py-16 shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:px-6 md:py-20">
        <div className="mx-auto flex max-w-[850px] flex-col gap-4">
          {faqData.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className="overflow-hidden border border-[#e5e7eb] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-300 hover:shadow-[0_6px_16px_rgba(15,23,42,0.07)]"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left"
                >
                  <h3 className="text-[15px] font-semibold leading-[1.3] text-[#020617] sm:text-[16px]">
                    {item.question}
                  </h3>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d8dee8] bg-white text-[#020617] shadow-[0_2px_8px_rgba(15,23,42,0.08)] transition-all duration-300">
                    {isOpen ? (
                      <Minus className="h-5 w-5" strokeWidth={2} />
                    ) : (
                      <Plus className="h-5 w-5" strokeWidth={2} />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[#e5e7eb] px-6 pb-6 pt-4">
                      <p className="text-[14px] leading-[1.75] text-[#475569]">
                        {item.answer}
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

export default FaqSection;