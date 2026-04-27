import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { serviceData } from "./servicesData";

const ServicesCards = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 90%", "end 45%"],
  });

  const cardTransforms = [
    {
      x: useTransform(scrollYProgress, [0, 1], [90, 0]),
      scale: useTransform(scrollYProgress, [0, 1], [0.98, 1]),
    },
    {
      x: useTransform(scrollYProgress, [0, 1], [30, 0]),
      scale: useTransform(scrollYProgress, [0, 1], [0.99, 1]),
    },
    {
      x: useTransform(scrollYProgress, [0, 1], [-30, 0]),
      scale: useTransform(scrollYProgress, [0, 1], [0.99, 1]),
    },
    {
      x: useTransform(scrollYProgress, [0, 1], [-90, 0]),
      scale: useTransform(scrollYProgress, [0, 1], [0.98, 1]),
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#eef0f2] px-3 pb-8 pt-3 sm:px-4 md:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {serviceData.map((service, index) => {
            const transform = cardTransforms[index];

            return (
              <motion.div
                key={service.id}
                style={{
                  x: transform.x,
                  scale: transform.scale,
                }}
                className="will-change-transform"
              >
                <Link
                  to="/services"
                  className="group block h-full rounded-[8px] bg-[#f5f5f3] p-5 shadow-[0_4px_14px_rgba(0,0,0,0.08)] transition-shadow duration-300 hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)] sm:p-6"
                >
                  <div className="relative overflow-hidden rounded-[6px] bg-[#ececec]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-[180px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 sm:h-[188px]"
                    />

                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <div className="flex h-[66px] w-[66px] scale-90 items-center justify-center rounded-full bg-[#f29a34] opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 sm:h-[72px] sm:w-[72px]">
                        <ArrowUpRight
                          className="h-8 w-8 text-white sm:h-9 sm:w-9"
                          strokeWidth={2.2}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 text-center">
                    <h3 className="min-h-[78px] text-[20px] font-medium leading-[1.3] text-[#071a3b] sm:min-h-[84px] sm:text-[21px]">
                      {service.title}
                    </h3>

                    <p className="mx-auto mt-4 max-w-[240px] text-[14px] leading-[1.7] text-[#5a6a81] sm:text-[15px]">
                      {service.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/services"
            className="group relative h-[54px] w-[220px] overflow-hidden rounded-lg bg-[#f28c28] text-white font-medium transition-all duration-300 hover:bg-[#d97706]"
          >
            <span className="relative block h-full w-full overflow-hidden">
              <span className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-full">
                See All Services
              </span>
              <span className="absolute inset-0 flex translate-y-full items-center justify-center transition-transform duration-300 group-hover:translate-y-0">
                See All Services
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesCards;