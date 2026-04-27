import React, { useEffect, useRef } from "react";
import { Play } from "lucide-react";
import heroVideo from "../../assets/hero-video.mp4";

const HeroMediaCard = ({ onOpenVideo }) => {
  const previewRef = useRef(null);

  useEffect(() => {
    const video = previewRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (video.currentTime >= 3) {
        video.currentTime = 0;
        video.play();
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, []);

  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <div className="h-[70px] w-[2px] bg-[#ef4444] sm:h-[80px]" />

      <button
        type="button"
        onClick={onOpenVideo}
        className="group relative overflow-hidden rounded-md"
        aria-label="Play company video"
      >
        <video
          ref={previewRef}
          className="h-[68px] w-[125px] rounded-md object-cover sm:h-[75px] sm:w-[140px] md:h-[82px] md:w-[155px]"
          src={heroVideo}
          muted
          autoPlay
          playsInline
          preload="metadata"
        />

        <span className="absolute inset-0 bg-black/10 transition group-hover:bg-black/20" />

        <span className="absolute bottom-2 left-2 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow sm:h-8 sm:w-8">
          <Play className="ml-[1px] h-4 w-4 fill-[#0f8ea2] text-[#0f8ea2]" />
        </span>
      </button>
    </div>
  );
};

export default HeroMediaCard;