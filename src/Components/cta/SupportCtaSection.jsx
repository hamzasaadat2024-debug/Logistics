import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import ctaImage from "../../assets/support-cta.jpg";

const SupportCtaSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, {
    once: false,
    amount: 0.35,
  });

  return (
    <section className="w-full  px-3 py-6 sm:px-4 md:px-6 lg:px-8">
      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0, y: 70 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 70 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-[1280px] overflow-hidden rounded-[8px] shadow-[0_4px_14px_rgba(0,0,0,0.06)]"
      >
        <div className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[560px]">
          {/* Background image */}
          <img
            src={ctaImage}
            alt="Abargaam logistics support across Afghanistan"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Content */}
          <div className="relative z-10 flex min-h-[420px] items-end px-5 pb-8 sm:min-h-[500px] sm:px-7 sm:pb-10 md:px-8 lg:min-h-[560px] lg:px-8 lg:pb-10">
            <motion.div
              initial={{ opacity: 0, x: 70 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 70 }}
              transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" }}
              className="max-w-[430px]"
            >
              <h2 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-[44px] lg:text-[56px]">
                Need dependable support across Afghanistan?
              </h2>

              <motion.div
                initial={{ opacity: 0, x: 55 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 55 }}
                transition={{ duration: 0.65, delay: 0.3, ease: "easeOut" }}
                className="mt-6"
              >
              <Link
  to="/contact"
  className="inline-flex h-[40px] min-w-[108px] items-center justify-center rounded-[6px] bg-white px-5 text-[14px] font-medium text-[#111827] transition-colors duration-300 hover:bg-[#f3f4f6] sm:h-[44px] sm:min-w-[122px] sm:px-6 sm:text-[15px]"
>
  Contact Us
</Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default SupportCtaSection;