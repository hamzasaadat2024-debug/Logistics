import React, { useState } from "react";
import service3 from "../../assets/service-03.jpg";
import service4 from "../../assets/service-04.jpg";
import service5 from "../../assets/service-5.jpg";

const moreServices = [
  {
    id: 1,
    title: "Renewable Energy Solutions",
    image: service3,
    shortText:
      "We provide Renewable Energy Solutions that enable communities, businesses, and programs to access reliable and sustainable power in off grid and",
    fullText:
      "We provide Renewable Energy Solutions that enable communities, businesses, and programs to access reliable and sustainable power in off grid and underserved areas. Our solutions include solar energy systems, hybrid power options, energy assessments, and practical implementation support for long-term sustainability.",
  },
  {
    id: 2,
    title: "Business development and Market study",
    image: service4,
    shortText:
      "We provide Business Development and Market Study services to support informed, data driven decision making through analysis of market dynamics, customer",
    fullText:
      "We provide Business Development and Market Study services to support informed, data driven decision making through analysis of market dynamics, customer behavior, competitor positioning, and growth opportunities. Our team helps clients understand local realities and design practical market entry and expansion strategies.",
  },
  {
    id: 3,
    title: "Strategic Communication and Media",
    image: service5,
    shortText:
      "We provide Strategic Communication and Media services to help organizations clearly communicate their work, enhance visibility, and demonstrate impact. Our",
    fullText:
      "We provide Strategic Communication and Media services to help organizations clearly communicate their work, enhance visibility, and demonstrate impact. Our support includes content planning, reporting, media coordination, storytelling, visibility materials, and communication strategies aligned with program goals.",
  },
];

const MoreServicesCards = () => {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section className="w-full px-3 pb-8 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-6 md:grid-cols-2 xl:grid-cols-3">
        {moreServices.map((service) => {
          const isExpanded = expandedId === service.id;

          return (
            <div
  key={service.id}
  className="group flex h-full flex-col rounded-[16px] border border-[#dbe2ea] bg-white p-3 shadow-[0_5px_14px_rgba(15,23,42,0.07)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_10px_22px_rgba(15,23,42,0.11)]"
>
              <div className="overflow-hidden rounded-[12px]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-[220px] w-full scale-105 object-cover transition-transform duration-500 ease-out group-hover:scale-100"
                />
              </div>

              <div className="flex flex-1 flex-col px-4 pb-4 pt-5 text-center">
                <h3 className="min-h-[56px] text-[21px] font-semibold leading-[1.3] text-[#071a3b]">
                  {service.title}
                </h3>

                <div
                  className={`mx-auto mt-4 max-w-[350px] overflow-hidden text-[15px] leading-[1.75] text-[#52657f] transition-all duration-500 ease-in-out ${
                    isExpanded ? "max-h-[520px]" : "max-h-[105px]"
                  }`}
                >
                  {isExpanded ? service.fullText : service.shortText}
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : service.id)}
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

export default MoreServicesCards;