import React from "react";
import Hero from "../Components/hero/Hero";
import ServicesHeader from "../Components/services/ServicesHeader";
import ServicesCard from "../Components/services/ServicesCards";
import AboutHeader from "../Components/services/AboutHeader";
import ProjectsImpactSection from "../Components/projects/ProjectsImpactSection";
import WhyWorkSection from "../Components/about/WhyWorkSection";
import SupportCtaSection from "../Components/cta/SupportCtaSection";
import PartnersHeader from "../Components/partners/PartnersHeader";
import PartnersSlider from "../Components/partners/PartnersSlider";
import FootprintHeader from "../Components/footprint/FootprintHeader";
import FootprintSection from "../Components/footprint/FootprintSection";
import TestimonialsHeader from "../Components/testimonials/TestimonialsHeader";
import TestimonialsSection from "../Components/testimonials/TestimonialsSection";
import ContactHeader from "../Components/contact/ContactHeader";
import ContactSection from "../Components/about/ContactSection";
import FaqHeader from "../Components/faq/FaqHeader";
import FaqSection from "../Components/faq/FaqSection";
import JourneySection from "../Components/global/JourneySection";

const Home = () => {
  return (
    <div>
      <Hero />
       <ServicesHeader />
        <ServicesCard />
        <AboutHeader />
        <ProjectsImpactSection />
        <WhyWorkSection />
        <SupportCtaSection />
        <PartnersHeader />
        <PartnersSlider />
        <FootprintHeader />
        <FootprintSection />
        <TestimonialsHeader />
        <TestimonialsSection />
        <ContactHeader />
        <ContactSection />
        <FaqHeader />
        <FaqSection />
        <JourneySection />
    </div>
  );
};

export default Home;