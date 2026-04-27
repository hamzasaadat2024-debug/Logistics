import React from "react";
import { Sparkles } from "lucide-react";

const HeroBadge = () => {
  return (
    <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#d9dde2] px-5 py-3 text-sm font-medium text-[#24324a]">
      <Sparkles className="h-4 w-4 animate-[spin_4s_linear_infinite] text-[#0f8896]" />
      Afghan-led since 2019
    </div>
  );
};

export default HeroBadge;