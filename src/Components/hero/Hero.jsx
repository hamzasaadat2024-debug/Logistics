import React, { useState } from "react";
import heroImg from "../../assets/hero-right.png";
import HeroMediaCard from "./HeroMediaCard";
import VideoModal from "./VideoModal";
import { Sparkles } from "lucide-react";

const Hero = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="w-full  px-3 py-4 sm:px-4 sm:py-5 md:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px] overflow-hidden rounded-xl bg-[#f8f9fa] shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* LEFT SIDE */}
            <div className="flex flex-col justify-center px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:px-10 lg:py-12 xl:px-12 xl:py-14">
              {/* Badge */}
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#d9dde2] px-4 py-2 text-[13px] font-medium text-[#24324a] sm:mb-8 sm:text-[14px]">
                <Sparkles className="h-5 w-5 animate-[spin_4s_linear_infinite] text-[#0f8896]" />
                <span className="leading-none">Afghan-led since 2019</span>
              </div>

              {/* Heading */}
              <h1 className="max-w-[620px] text-[28px] font-medium leading-[1.12] text-[#0c1526] sm:text-[34px] md:text-[40px] lg:text-[44px] xl:text-[48px]">
                Integrated Operational & Advisory Solutions for NGOs and Growing
                Organizations.
              </h1>

              {/* Video Preview */}
              <div className="mt-5 sm:mt-6">
                <HeroMediaCard onOpenVideo={() => setIsVideoOpen(true)} />
              </div>

              {/* Paragraph */}
              <p className="mt-5 max-w-[500px] text-[15px] leading-[1.75] text-[#4a5b75] sm:mt-6 sm:text-[16px] md:max-w-[460px]">
                Abargaam Logistics & Consulting delivers practical and sustainable
                solutions to complex operational challenges, helping
                organizations serve communities across Afghanistan with
                confidence.
              </p>

              {/* Button */}
              <button className="group relative mt-6 h-[46px] w-[160px] overflow-hidden rounded-md bg-[#0f8ea2] text-[14px] font-semibold text-white transition-all duration-300 hover:bg-[#f28c28] sm:mt-8 sm:h-[48px] sm:w-[170px] sm:text-[15px]">
                <span className="relative block h-full w-full overflow-hidden">
                  <span className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-full">
                    Contact Us
                  </span>
                  <span className="absolute inset-0 flex translate-y-full items-center justify-center transition-transform duration-300 group-hover:translate-y-0">
                    Contact Us
                  </span>
                </span>
              </button>
            </div>

            {/* RIGHT SIDE */}
            <div className="h-[260px] sm:h-[320px] md:h-[400px] lg:h-full">
              <img
                src={heroImg}
                alt="Abargaam team"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
      />
    </>
  );
};

export default Hero;