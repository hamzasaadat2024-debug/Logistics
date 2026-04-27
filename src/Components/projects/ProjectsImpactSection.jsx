import React from "react";
import { ArrowRight, MapPin, CalendarDays } from "lucide-react";
import { projectsData } from "./projects-data";

const ProjectsImpactSection = () => {
  const { featured, sideCards } = projectsData;

  return (
    <section className="w-full  px-3 py-6 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] rounded-[8px] bg-[#ffffff] p-4 shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:p-5 lg:p-6">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.45fr_0.95fr]">
          {/* Left side */}
          <div>
            <div className="max-w-[520px]">
              <h2 className="text-[#071a3b] text-[30px] font-semibold leading-[0.98] tracking-[-0.03em] sm:text-[38px] md:text-[46px] xl:text-[50px]">
                <span className="font-medium">Our Recent</span>
                <br />
                <span className="font-semibold">Projects & Impact</span>
              </h2>

              <p className="mt-3 max-w-[470px] text-[15px] font-normal leading-[1.55] text-[#55657d] sm:text-[16px]">
                Delivering exceptional logistics, advisory, and development support
                across Afghanistan.
              </p>
            </div>

            {/* FIXED HERE */}
            <div className="group mt-7 block overflow-hidden rounded-[16px] bg-[#213573] shadow-[0_10px_22px_rgba(0,0,0,0.10)]">
              <div className="relative overflow-hidden rounded-t-[16px]">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="h-[210px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 sm:h-[250px] lg:h-[270px]"
                />

                <div className="absolute left-4 top-4 rounded-full bg-[#9fb86c] px-3 py-1 text-[11px] font-medium text-white transition-colors duration-300 group-hover:bg-[#f29a34]">
                  {featured.tag}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[28px]">
                  {featured.title}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-[12px] font-normal text-white/82">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {featured.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {featured.year}
                  </span>
                </div>

                <p className="mt-4 max-w-[92%] text-[14px] font-normal leading-[1.7] text-white/78 sm:text-[15px]">
                  {featured.description}
                </p>

                <div className="mt-6">
                  <a
                    href="/about"
                    className="inline-flex h-[48px] items-center rounded-[8px] bg-white px-6 text-[14px] font-medium text-[#111827] transition-colors duration-300 hover:bg-[#f29a34] hover:text-white sm:text-[15px]"
                  >
                    View Project Details <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
            {/* END FIX */}
          </div>

          {/* Right side */}
          <div className="flex flex-col gap-4 xl:pt-[174px]">
            {sideCards.map((card) => (
              <a
                key={card.id}
                href="/about"
                className="group rounded-[16px] border border-[#d9dee5] bg-[#f7f7f5] p-3 shadow-[0_6px_16px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_10px_22px_rgba(0,0,0,0.08)] sm:p-4"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="shrink-0 overflow-hidden rounded-[10px] bg-[#ececec]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-[88px] w-[72px] object-cover sm:h-[96px] sm:w-[76px]"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-[15px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#1e2a44] sm:text-[16px]">
                      {card.title}
                    </h4>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] font-normal text-[#7b8698]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {card.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {card.year}
                      </span>
                    </div>

                    <p className="mt-2 max-w-[95%] text-[13px] font-normal leading-[1.5] text-[#5e6c82]">
                      {card.description}
                    </p>

                    <div className="mt-3 flex items-end justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {card.tags.map((tag, index) => (
                          <span
                            key={tag}
                            className={`rounded-full px-2.5 py-1 text-[10px] font-medium text-white ${
                              index % 2 === 0 ? "bg-[#18a558]" : "bg-[#3b82f6]"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#eef1f4] text-[#374151] transition-colors duration-300 group-hover:bg-[#e8f1ff] group-hover:text-[#60a5fa]">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsImpactSection;