import React from "react";
import { PhoneCall, Mail, MapPin, MessageCircle } from "lucide-react";
import ContactForm from "../contact/ContactForm";


const ContactSection = () => {
  return (
    <section className="w-full px-3 pb-10 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] rounded-[12px] bg-white p-4 shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:p-6">
        
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

          {/* LEFT FORM */}
            <ContactForm />

          {/* RIGHT PANEL */}
          <div className="rounded-[20px] bg-gradient-to-b from-[#11b5a5] to-[#0b8f83] px-5 py-6 text-white shadow-[0_10px_22px_rgba(15,142,130,0.16)] sm:px-6 sm:py-7">
  <span className="inline-flex rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white">
    Contact Details
  </span>

  <h3 className="mt-6 text-[24px] font-semibold leading-tight tracking-[-0.02em] text-white sm:text-[26px]">
    Get in touch with ABARGAAM
  </h3>

  <p className="mt-4 max-w-[520px] text-[14px] font-medium leading-[1.7] text-white">
    We provide logistics, advisory, and project support services across Afghanistan.
    <br />
    Share your scope and our team will respond with a practical plan.
  </p>

  <div className="mt-7 flex flex-col gap-4">
    <div className="flex items-center gap-4 rounded-[14px] border border-white/20 bg-white/10 px-4 py-4 backdrop-blur-sm">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-white text-[#0f8ea2]">
        <MessageCircle className="h-5 w-5" strokeWidth={2.4} />
      </div>

      <div>
        <p className="text-[14px] font-semibold text-white">WhatsApp Business</p>
        <p className="mt-1 text-[13px] font-semibold text-white/90">
          +93 789174000
        </p>
      </div>
    </div>

    <div className="flex items-center gap-4 rounded-[14px] border border-white/20 bg-white/10 px-4 py-4 backdrop-blur-sm">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-white text-[#0f8ea2]">
        <PhoneCall className="h-5 w-5" strokeWidth={2.4} />
      </div>

      <div>
        <p className="text-[14px] font-semibold text-white">Direct Number</p>
        <p className="mt-1 text-[13px] font-semibold text-white/90">
          +93 789174000
        </p>
      </div>
    </div>

    <div className="flex items-center gap-4 rounded-[14px] border border-white/20 bg-white/10 px-4 py-4 backdrop-blur-sm">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-white text-[#0f8ea2]">
        <Mail className="h-5 w-5" strokeWidth={2.4} />
      </div>

      <div>
        <p className="text-[14px] font-semibold text-white">Email Address</p>
        <p className="mt-1 text-[13px] font-semibold text-white/90">
          sales@abargaam.com
        </p>
      </div>
    </div>

    <div className="flex items-center gap-4 rounded-[14px] border border-white/20 bg-white/10 px-4 py-4 backdrop-blur-sm">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-white text-[#0f8ea2]">
        <MapPin className="h-5 w-5" strokeWidth={2.4} />
      </div>

      <div>
        <p className="text-[14px] font-semibold text-white">Office Address</p>
        <p className="mt-1 text-[13px] font-semibold leading-[1.5] text-white/90">
          Office: Karte Chahar, Street 1, House 5, Kabul, Afghanistan
        </p>
      </div>
    </div>
  </div>

  <div className="mt-7 rounded-[14px] border border-white/20 bg-white/10 px-4 py-5 text-[13px] font-semibold leading-[1.7] text-white backdrop-blur-sm">
    Need quick support? Contact us by WhatsApp, phone, or email and our team
    will assist you promptly.
  </div>
</div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;