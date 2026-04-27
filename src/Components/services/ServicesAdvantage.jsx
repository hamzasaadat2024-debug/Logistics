import React from "react";
import { MapPinned, ShieldCheck, Blocks, Radar } from "lucide-react";
import advantageImg from "../../assets/services-advantage.jpg";

const advantageCards = [
  {
    id: 1,
    title: "Site Planning",
    text: "Strategic analysis and infrastructure planning",
    icon: MapPinned,
  },
  {
    id: 2,
    title: "Quality Assurance",
    text: "Rigorous safety standards and material testing",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "Material Supply",
    text: "Just-in-time logistics for construction projects",
    icon: Blocks,
  },
  {
    id: 4,
    title: "Real-Time Tracking",
    text: "Live visibility for every fleet and supply",
    icon: Radar,
  },
];

const ServicesAdvantage = () => {
  return (
    <section className="w-full px-3 pb-8 sm:px-4 md:px-6 lg:px-8">
  <div className="mx-auto max-w-[1280px]">
    <div className="mb-8">
      <p className="text-[14px] font-medium uppercase tracking-[0.08em] text-[#008a9a]">
        Why Choose Us
      </p>

      <h2 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#071a3b] sm:text-[40px]">
        The ABARGAAM Advantage
      </h2>

      <p className="mt-5 max-w-[560px] text-[16px] leading-[1.65] text-[#334155]">
        We are bringing essential support services under one roof, we simplify
        operations, strengthen coordination, and reduce operational risk. Our
        practical, context driven approach delivers compliant, efficient, and
        results oriented solutions tailored to your organization’s needs.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_0.9fr] lg:items-stretch">
      {/* LEFT CARDS */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {advantageCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.id}
              className="group rounded-[6px] bg-white px-5 py-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-300 hover:shadow-[0_10px_18px_rgba(15,23,42,0.11)]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#0f9a8a] text-white transition-transform duration-300 group-hover:scale-90">
                <Icon className="h-5 w-5" strokeWidth={2.2} />
              </div>

              <h3 className="mt-5 text-[17px] font-semibold leading-[1.25] text-[#071a3b]">
                {card.title}
              </h3>

              <p className="mt-2 text-[15px] leading-[1.5] text-[#334155]">
                {card.text}
              </p>
            </div>
          );
        })}
      </div>

      {/* RIGHT IMAGE */}
      <div className="group h-full overflow-hidden rounded-[10px] shadow-[0_8px_18px_rgba(15,23,42,0.12)]">
        <img
          src={advantageImg}
          alt="ABARGAAM logistics advantage"
          className="h-[340px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 lg:h-full"
        />
      </div>
    </div>
  </div>
</section>
  );
};

export default ServicesAdvantage;