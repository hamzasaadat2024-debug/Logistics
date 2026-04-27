import React from "react";
import { BarChart3 } from "lucide-react";
import bbcLogo from "../../assets/partners/logo1.png";

const SingleExperienceCard = () => {
  return (
    <section className="w-full px-3 pb-10 sm:px-4 md:px-6 lg:px-8">
      <div className="relative mx-auto w-full max-w-[1280px] rounded-[12px] bg-white px-8 py-8 shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
        <div className="flex w-full items-start gap-8">
          {/* Logo */}
          <div className="mt-[86px] w-[160px] shrink-0">
            <img
              src={bbcLogo}
              alt="BBC Media Action"
              className="w-full object-contain"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-[13px] font-semibold tracking-[0.08em] text-[#007c72]">
              2021
            </p>

            <div className="mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#dff3ee] text-[#0f8ea2]">
              <BarChart3 className="h-4 w-4" strokeWidth={2.4} />
            </div>

            <h3 className="mt-5 text-[20px] font-medium leading-[1.3] text-[#071a3b]">
              External Evaluation | BBC Media Action
            </h3>

            <p className="mt-4 max-w-[680px] text-[14px] leading-[1.75] text-[#4b5563]">
              Implemented a large-scale evaluation for an FCDO-funded project
              across Kandahar, Helmand, and Kabul. Our team utilized KIIs, Focus
              Group Discussions (FGDs), and sophisticated mobile survey technology
              to ensure high-fidelity data collection in sensitive regions.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "KIIS INTERVIEWS",
                "FGDS DISCUSSIONS",
                "MOBILE SURVEYS",
                "FCDO FUNDED",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-[4px] bg-[#eef0f2] px-3 py-2 text-[11px] font-medium text-[#071a3b]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -bottom-10 -right-8 h-[90px] w-[90px] rounded-full border-[6px] border-[#e5e7eb]" />
      </div>
    </section>
  );
};

export default SingleExperienceCard;