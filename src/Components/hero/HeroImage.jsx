import React from "react";
import heroImg from "../../assets/hero-right.png";

const HeroImage = () => {
  return (
    <div className="h-[380px] lg:h-full">
  <img
    src={heroImg}
    className="h-full w-full object-cover"
  />
</div>
  );
};

export default HeroImage;