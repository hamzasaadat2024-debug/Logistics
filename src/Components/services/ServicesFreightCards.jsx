import React, { useState } from "react";
import freight1 from "../../assets/freight-1.jpg";
import freight2 from "../../assets/freight-2.jpg";

const services = [
  {
    id: 1,
    title: "General Logistics and Supply",
    image: freight1,
    shortText:
      "We provide end to end procurement, transportation, and delivery solutions across Afghanistan, supporting domestic distribution and project supply needs. We manage cross border sourcing and imports through regional markets, ensuring timely, compliant,",
    fullText:
      "We provide end to end procurement, transportation, and delivery solutions across Afghanistan, supporting domestic distribution and project supply needs. We manage cross border sourcing and imports through regional markets, ensuring timely, compliant, and cost effective movement of goods. Our services are tailored to Afghanistan’s operating environment, enabling reliable logistics for EPC projects, businesses, and development programs.",
  },
  {
    id: 2,
    title: "Innovative Agriculture Solutions",
    image: freight2,
    shortText:
      "Innovative Agriculture Solutions promote food security and resilient livelihoods through climate smart technologies such as cold storage, drip irrigation, and greenhouse systems. Our solutions reduce post harvest losses, improve productivity, and strengthen",
   fullText:
  "Innovative Agriculture Solutions promote food security and resilient livelihoods through climate smart technologies such as cold storage, drip irrigation, and greenhouse systems. Our solutions reduce post harvest losses, improve productivity, and strengthen rural value chains through practical field-based support. We also support farmers with training programs and technical assistance to ensure long-term sustainability and measurable impact.",
  },
];

const ServicesFreightCards = () => {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section className="w-full px-3 pb-8 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-6 lg:grid-cols-2">
        {services.map((service) => {
          const isExpanded = expandedId === service.id;

          return (
            <div
              key={service.id}
              className="group rounded-[16px] border border-[#dbe2ea] bg-white p-3 shadow-[0_6px_16px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_14px_28px_rgba(15,23,42,0.14)]"
            >
              <div className="overflow-hidden rounded-[12px]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-[220px] w-full scale-105 object-cover transition-transform duration-500 ease-out group-hover:scale-100"
                />
              </div>

              <div className="px-4 pb-4 pt-5 text-center">
                <h3 className="text-[22px] font-semibold leading-[1.25] text-[#071a3b]">
                  {service.title}
                </h3>
<div
  className={`mx-auto mt-4 max-w-[560px] overflow-hidden text-[15px] leading-[1.75] text-[#52657f] transition-all duration-500 ease-in-out ${
    isExpanded ? "max-h-[500px]" : "max-h-[105px]"
  }`}
>
  {isExpanded ? service.fullText : service.shortText}
</div>

                <button
                  type="button"
                  onClick={() =>
                    setExpandedId(isExpanded ? null : service.id)
                  }
                  className="mt-5 text-[15px] font-semibold text-[#008577] transition-colors duration-300 hover:text-[#f28c28]"
                >
                  {isExpanded ? "Show less" : "Read more"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesFreightCards;