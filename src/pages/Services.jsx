import ServicesBanner from "../Components/services/ServicesBanner";
import ServicesPageHeader from "../Components/services/ServicesPageHeader";
import ServicesFreightCards from "../Components/services/ServicesFreightCards";
import MoreServicesCards from "../Components/services/MoreServicesCards";
import ManagementServicesCards from "../Components/services/ManagementServicesCards";
import ServicesAdvantage from "../Components/services/ServicesAdvantage";
import JourneySection from "../Components/global/JourneySection";

const Services = () => {
  return (
    <main>
      <ServicesBanner />
      <ServicesPageHeader />
      <ServicesFreightCards />
      <MoreServicesCards />
      <ManagementServicesCards />
      <ServicesAdvantage />
      <JourneySection />
    </main>
  );
};

export default Services;