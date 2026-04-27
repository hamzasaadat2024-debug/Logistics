import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

const contactCards = [
  {
    id: 1,
    title: "Office Address",
    icon: MapPin,
    color: "bg-[#00b894]",
    lines: [
      "Office: Karte Chahar, Street 1, House 5, Kabul,",
      "Afghanistan",
      "Postal: P.O. Box: 100613 - 19 - 19",
      "City: Darul Aman Post office, Kabul City",
      "Afghanistan",
    ],
  },
  {
    id: 2,
    title: "Phone Number",
    icon: Phone,
    color: "bg-[#0093ad]",
    lines: ["+93 789174000", "WhatsApp Business"],
  },
  {
    id: 3,
    title: "Email Address",
    icon: Mail,
    color: "bg-[#ff8c1a]",
    lines: ["sales@abargaam.com"],
  },
];

const ContactInfoCards = () => {
  return (
    <section className="w-full px-3 pb-10 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 md:grid-cols-3">
        {contactCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 55 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: index * 0.12,
                ease: "easeOut",
              }}
             className="group rounded-[14px] bg-white px-6 py-10 text-center shadow-[0_4px_14px_rgba(15,23,42,0.06)]">
              <div
  className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${card.color} text-white shadow-[0_8px_16px_rgba(15,23,42,0.18)] transition-transform duration-300 group-hover:scale-90`}
>
  <Icon className="h-6 w-6" strokeWidth={2.2} />
</div>

              <h3 className="mt-8 text-[20px] font-semibold text-[#020617]">
                {card.title}
              </h3>

              <div className="mt-5 space-y-2 text-[15px] leading-[1.55] text-[#4b5563]">
                {card.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default ContactInfoCards;