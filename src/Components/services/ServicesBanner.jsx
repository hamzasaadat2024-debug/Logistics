import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import servicesHero from "../../assets/services-hero.jpg";

const ServicesBanner = () => {
  return (
    <section className="w-full px-3 py-4 sm:px-4 md:px-6 lg:px-8">
      <div className="relative mx-auto h-[300px] max-w-[1280px] overflow-hidden rounded-[8px] bg-black sm:h-[340px] md:h-[380px]">
        <img
          src={servicesHero}
          alt="Advanced logistics services"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 flex h-full flex-col justify-between px-6 py-8 sm:px-10 md:px-12">
          
          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 55 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-[430px] whitespace-nowrap text-[10px] font-light leading-[1.08] text-white sm:text-[48px] md:text-[56px]"
          >
            Advanced
            <br />
             Logistics Services
          </motion.h1>

          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="self-end text-[15px] font-medium text-white sm:text-[16px]"
          >
            [
            <Link to="/" className="transition hover:text-[#f28c28]">
              Home
            </Link>
            <span> / </span>
            <span>Services</span>
            ]
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ServicesBanner;