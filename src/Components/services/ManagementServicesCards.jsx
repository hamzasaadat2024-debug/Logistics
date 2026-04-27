import React, { useState } from "react";
import projectImg from "../../assets/project-management.jpg";
import hrImg from "../../assets/hr-compliance.jpg";

const managementServices = [
  {
    id: 1,
    title: "Project Management",
    image: projectImg,
    shortText:
      "We provide Project Management and Monitoring & Evaluation (M&E) services to support efficient, accountable, and results oriented project delivery. Our services include baseline and endline studies, post distribution monitoring, and Third Party Monitoring (TPM) to",
    fullText:
      "We provide Project Management and Monitoring & Evaluation (M&E) services to support efficient, accountable, and results oriented project delivery. Our services include baseline and endline studies, post distribution monitoring, and Third Party Monitoring (TPM) to strengthen transparency, track outcomes, improve reporting, and support evidence-based decision making throughout the project lifecycle.",
  },
  {
    id: 2,
    title: "Human Resources & Compliance Advisory",
    image: hrImg,
    shortText:
      "We provide expert HR consultation and advisory services, supporting organizations with strategic HR structures, compliant policies, and best-practice solutions that enhance performance and accountability. We design, establish, and optimize HR departments,",
    fullText:
      "We provide expert HR consultation and advisory services, supporting organizations with strategic HR structures, compliant policies, and best-practice solutions that enhance performance and accountability. We design, establish, and optimize HR departments, develop SOPs, improve recruitment systems, strengthen payroll controls, and support compliance frameworks aligned with organizational needs.",
  },
];

const ManagementServicesCards = () => {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section className="w-full px-3 pb-8 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-6 lg:grid-cols-2">
        {managementServices.map((service) => {
          const isExpanded = expandedId === service.id;

          return (
            <div
              key={service.id}
              className="group rounded-[16px] border border-[#dbe2ea] bg-white p-3 shadow-[0_5px_14px_rgba(15,23,42,0.07)] transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_12px_24px_rgba(15,23,42,0.12)]"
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

export default ManagementServicesCards;