import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import aboutBanner from "../../assets/about-banner.jpg";

const AboutBannerSection = () => {
  return (
    <section className="w-full px-3 py-4 sm:px-4 md:px-6 lg:px-8">
      <div className="relative mx-auto h-[300px] max-w-[1280px] overflow-hidden rounded-[8px] bg-black sm:h-[340px] md:h-[380px]">
        
        <img
          src={aboutBanner}
          alt="Your trusted logistics partner"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 flex h-full flex-col justify-between px-6 py-8 sm:px-10 md:px-12">
          
          <motion.h1
            initial={{ opacity: 0, y: 55 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-[520px] text-[38px] font-normal leading-[1.08] text-white sm:text-[48px] md:text-[56px]"
          >
            Your Trusted
            <br />
            Logistics Partner
          </motion.h1>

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
            <span>About Us</span>
            ]
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutBannerSection;