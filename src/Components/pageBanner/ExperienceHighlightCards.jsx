import React from "react";
import { Scale, Handshake, Sprout } from "lucide-react";
import logo1 from "../../assets/partners/logo1.png"; // Heart of Asia
import logo2 from "../../assets/partners/logo2.png"; // DOT (replace if needed)
import logo3 from "../../assets/partners/logo3.png"; // EPDOR (replace if needed)

const data = [
  {
    id: 1,
    year: "2019 - 2020",
    title: "Policy Research & Governance",
    text: "Conducted research on issues of national security, including political reform and decentralization, regarding sub-national governance in Afghanistan.",
    tag: "RESEARCH UNIT",
    color: "bg-[#17a589]",
    icon: Scale,
    logo: logo1,
  },
  {
    id: 2,
    year: "2019 - 2022",
    title: "Exclusive Regional Partnership | DOT Glasses",
    text: "Executed market feasibility and partnership development as the exclusive partner for DOT Glasses in Afghanistan, Tajikistan, and Uzbekistan.",
    tag: ["AFG", "TJK", "UZB"],
    color: "bg-[#0f8ea2]",
    icon: Handshake,
    logo: logo2,
  },
  {
    id: 3,
    year: "2021 - 2022",
    title: "Agricultural Infrastructure Feasibility",
    text: "Partnered with EPDOR International to conduct an infrastructure feasibility study for the construction of cold storage facilities.",
    tag: "PARTNER: EPDOR INTERNATIONAL",
    color: "bg-[#f28c28]",
    icon: Sprout,
    logo: logo3,
  },
];

const ExperienceHighlightCards = () => {
  return (
    <section className="w-full px-3 pb-10 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 lg:grid-cols-3">
        {data.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-[12px] p-6 text-white shadow-[0_4px_14px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_10px_20px_rgba(0,0,0,0.12)] ${item.color}`}
            >
              {/* Top */}
              <div className="flex items-start justify-between">
                <p className="text-[13px] font-semibold tracking-[0.08em] text-white">
                  {item.year}
                </p>

                <img
                  src={item.logo}
                  alt=""
                  className="h-[32px] rounded-[4px] bg-white object-contain px-2 py-1"
                />
              </div>

              {/* Icon */}
              <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                <Icon className="h-5 w-5" strokeWidth={2.3} />
              </div>

              {/* Title */}
              <h3 className="mt-5 text-[20px] font-semibold leading-[1.3]">
                {item.title}
              </h3>

              {/* Text */}
              <p className="mt-4 text-[14px] leading-[1.7] text-white/90">
                {item.text}
              </p>

              {/* Bottom */}
              <div className="mt-6">
                {Array.isArray(item.tag) ? (
                  <div className="flex gap-2">
                    {item.tag.map((t) => (
                      <span
                        key={t}
                        className="rounded-[6px] bg-white/20 px-3 py-1 text-[11px] font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] font-semibold tracking-[0.04em] text-white/90">
                    {item.tag}
                  </p>
                )}
              </div>

              {/* subtle circle */}
              <div className="absolute -bottom-10 -right-8 h-[90px] w-[90px] rounded-full border-[6px] border-white/10" />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ExperienceHighlightCards;