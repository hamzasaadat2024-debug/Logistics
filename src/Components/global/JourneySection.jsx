import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import logo from "../../assets/abargaam-logo.png";
import qr from "../../assets/qr-code.png";

const JourneySection = () => {
  return (
    <section className="w-full px-3 py-6 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] rounded-[8px] bg-white px-8 py-10 shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:px-10 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
          {/* LEFT */}
          <div>
            <img
              src={logo}
              alt="Abargaam logo"
              className="h-[42px] w-auto object-contain"
            />

            <h2 className="mt-12 max-w-[620px] text-[44px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#071a3b] sm:text-[52px] lg:text-[58px]">
              Partnering In Your
              <br />
              Global Journey
            </h2>

            <p className="mt-7 max-w-[640px] text-[18px] leading-[1.75] text-[#273955]">
              ABARGAAM delivers dependable logistics, supply chain, and advisory
              solutions tailored for complex environments, helping organizations
              move with confidence and clarity.
            </p>

            <Link
              to="/contact"
              className="group relative mt-10 inline-flex h-[50px] w-[220px] overflow-hidden rounded-[8px] bg-[#0f8ea2] text-[16px] font-semibold text-white transition-colors duration-300 hover:bg-[#f28c28]"
            >
              <span className="relative block h-full w-full overflow-hidden">
                <span className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-full">
                  Contact Us
                </span>
                <span className="absolute inset-0 flex translate-y-full items-center justify-center transition-transform duration-300 group-hover:translate-y-0">
                  Contact Us
                </span>
              </span>
            </Link>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-start gap-5 lg:items-end">
            <div className="w-full max-w-[250px] rounded-[8px] bg-white px-7 py-5 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
              <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0f8ea2]">
                Company Profile
              </p>

              <h3 className="mt-3 text-center text-[16px] font-semibold text-[#020617]">
                Scan To Download
              </h3>

              <div className="mt-4 rounded-[10px] bg-white p-2 shadow-[0_2px_8px_rgba(15,23,42,0.08)]">
                <img
                  src={qr}
                  alt="Company profile QR code"
                  className="h-[145px] w-[145px] object-contain mx-auto"
                />
              </div>

              <button className="mx-auto mt-4 block rounded-[8px] bg-[#00a884] px-5 py-2 text-[11px] font-semibold text-white transition hover:bg-[#f28c28]">
                Download Directly
              </button>
            </div>

            <div className="flex items-center gap-4">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d9e0e8] bg-white text-[#94a3b8] shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-[2px] hover:bg-[#f28c28] hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;