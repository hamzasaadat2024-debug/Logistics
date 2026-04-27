import ContactPageBanner from "../Components/contactPage/ContactPageBanner";
import ContactPageFormVideo from "../Components/contactPage/ContactPageFormVideo";
import ContactInfoCards from "../Components/contactPage/ContactInfoCards";
import JourneySection from "../Components/global/JourneySection";

const Contact = () => {
  return (
    <main>
      <ContactPageBanner />
      <ContactPageFormVideo />
      <ContactInfoCards />
      <JourneySection />
    </main>
  );
};

export default Contact;