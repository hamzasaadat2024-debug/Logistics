import AboutBannerSection from "../Components/pageBanner/AboutBannerSection";
import VisionMissionBanner from "../Components/pageBanner/VisionMissionBanner";
import VisionSection from "../Components/pageBanner/VisionSection";
import MissionSection from "../Components/pageBanner/MissionSection";
import TeamBanner from "../Components/pageBanner/TeamBanner";
import TeamSection from "../Components/pageBanner/TeamSection";
import ExperienceBanner from "../Components/pageBanner/ExperienceBanner";
import ExperienceCards from "../Components/pageBanner/ExperienceCards";
import ExperienceHighlightCards from "../Components/pageBanner/ExperienceHighlightCards";
import SingleExperienceCard from "../Components/pageBanner/SingleExperienceCard";

import JourneySection from "../Components/global/JourneySection";

const About = () => {
  return (
    <main>
      <AboutBannerSection />
      <VisionMissionBanner />
      <VisionSection />
      <MissionSection />
      <TeamBanner />
      <TeamSection />
      <ExperienceBanner />
      <ExperienceCards />
      <ExperienceHighlightCards />
      <SingleExperienceCard />

      <JourneySection />
    </main>
  );
};

export default About;