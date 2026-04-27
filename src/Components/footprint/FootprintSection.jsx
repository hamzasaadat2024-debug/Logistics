import React, { useMemo, useState } from "react";
import { footprintData } from "./footprint-data";
import AfghanistanMap from "./AfghanistanMap";

const FootprintSection = () => {
  const [activeProvince, setActiveProvince] = useState("kabul");

const selectedProvince = useMemo(
  () => footprintData.find((item) => item.id === activeProvince),
  [activeProvince]
);

  return (
    <section className="w-full  px-3 pb-6 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] rounded-[24px] bg-white p-3 shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:p-4 lg:p-5">
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.45fr_0.95fr]">
          {/* LEFT MAP CARD */}
          <div className="relative overflow-hidden rounded-[24px] border border-[#e5e7eb] bg-[#f8fafb]">
            <div
              className="absolute inset-0 opacity-100"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.08),transparent_35%)]" />

            <div className="absolute left-4 top-4 z-20 rounded-full bg-white/85 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#64748b] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              Afghanistan Operations
            </div>

            <div className="relative h-[420px] sm:h-[500px] lg:h-[560px]">
              <AfghanistanMap
  footprintData={footprintData}
  selectedProvince={selectedProvince}
  setActiveProvince={setActiveProvince}
/>

              {selectedProvince && (
  <div className="absolute left-4 bottom-4 z-30  translate-y-[190%] w-[260px] rounded-[18px] bg-white px-4 py-4 shadow-[0_10px_24px_rgba(15,23,42,0.12)]">
    <div className="flex items-start gap-3">
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-[13px] font-bold text-white shadow-[0_6px_14px_rgba(0,0,0,0.14)]"
        style={{ backgroundColor: selectedProvince.color }}
      >
        {selectedProvince.name.slice(0, 2).toUpperCase()}
      </div>

      <div className="min-w-0">
        <h4 className="text-[16px] font-semibold leading-[1.2] text-[#0f172a]">
          {selectedProvince.name}
        </h4>

        <p className="mt-1 text-[13px] leading-none text-[#64748b]">
          {selectedProvince.status}
        </p>

        <p className="mt-3 text-[12px] leading-[1.55] text-[#94a3b8]">
          {selectedProvince.description}
        </p>
      </div>
    </div>
  </div>
)}
            </div>
          </div>

          {/* RIGHT LIST CARD */}
          <div className="rounded-[24px] border border-[#e5e7eb] bg-[#f8fafc] p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#64748b]">
                  Active Coverage
                </p>
                <h3 className="mt-2 text-[28px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#0f172a]">
                  Where we are active in Afghanistan
                </h3>
                <p className="mt-4 max-w-[420px] text-[15px] leading-[1.7] text-[#475569]">
                  Our operations are focused across key provinces in Afghanistan,
                  with Kabul serving as the central operational hub and regional
                  activity extending to Balkh, Herat, Nangarhar, and Badakhshan.
                </p>
              </div>

              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9]">
                <div className="h-4 w-4 rounded-full bg-[#14b8a6]" />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
             {footprintData.map((province) => {
  const isSelected = selectedProvince?.id === province.id;
  const isKabul = province.id === "kabul";

  return (
    <button
      key={province.id}
      type="button"
      onClick={() => setActiveProvince(province.id)}
      className={`flex items-center justify-between rounded-[18px] border px-4 py-4 text-left transition-all duration-300 hover:-translate-y-[3px] hover:border-[#d7ece8] hover:bg-[#dff1ef] hover:shadow-[0_10px_22px_rgba(0,0,0,0.10)] ${
  isSelected
    ? isKabul
      ? "border-[#f3e1c2] bg-[#fbf3e7] shadow-[0_6px_16px_rgba(0,0,0,0.04)]"
      : "border-[#d7ece8] bg-[#dff1ef] shadow-[0_8px_18px_rgba(0,0,0,0.06)]"
    : "border-[#d9e0e8] bg-white"
}`}
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-[13px] text-[15px] font-bold leading-none text-white"
          style={{ backgroundColor: province.color }}
        >
          {province.number}
        </div>

        <div>
          <h4 className="text-[15px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#0f172a]">
            {province.name}
          </h4>
          <p className="mt-1 text-[12px] font-normal leading-none text-[#64748b]">
            {province.status}
          </p>
        </div>
      </div>

      <div
        className="h-3 w-3 rounded-full"
        style={{ backgroundColor: province.color }}
      />
    </button>
  );
})}
            </div>

            <div className="mt-4 rounded-[16px] border border-[#dbe1e8] bg-[#f8fafc] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#94a3b8]">
                Operational Note
              </p>
              <p className="mt-3 text-[13px] leading-[1.65] text-[#475569]">
                This version is focused only on Afghanistan and highlights the
                five active provinces requested by the client.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FootprintSection;