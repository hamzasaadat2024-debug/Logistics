import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaTwitter, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

import person1 from "../../assets/team/person-1.jpg";
import person2 from "../../assets/team/person-2.jpg";
import person3 from "../../assets/team/person-3.jpg";
import person4 from "../../assets/team/person-4.jpg";

const teamData = [
  {
    id: 1,
    name: "Francesca Borri",
    role: "Communication and Media",
    image: person1,
    short:
      "Francesca Borri (Italy, 1980) is a war reporter specializing in the Middle East. After working in Ramallah as a Human Rights Adviser, she moved t...",
    full:
      "Francesca Borri (Italy, 1980) is a war reporter specializing in the Middle East. After working in Ramallah as a Human Rights Adviser, she moved to journalism in 2012 and has covered the Arab Spring and Syria. Her reports have been translated into 24 languages, and her next book, Beit: One Land, One Future, is expected in 2026.",
  },
  {
    id: 2,
    name: "Abdul Kabir Ehsas",
    role: "General Logistics & Supply Chain",
    image: person2,
    short:
      "Abdul Kabir Ehsas is a senior logistics and operations specialist with over a decade of experience leading complex supply chain and procurement f...",
    full:
      "Abdul Kabir Ehsas is a senior logistics and operations specialist with over a decade of experience leading complex supply chain, procurement, field coordination, and delivery operations across challenging environments.",
  },
  {
    id: 3,
    name: "Najeebullah Mir",
    role: "Project Management Support",
    image: person3,
    short:
      "Najeebullah Mir is a humanitarian leader with over 17 years of experience in program management and emergency response across complex and fragile...",
    full:
      "Najeebullah Mir is a humanitarian leader with over 17 years of experience in program management and emergency response across complex and fragile contexts. He supports project planning, operational delivery, monitoring, and coordination.",
  },
  {
    id: 4,
    name: "David Vojta",
    role: "Business Development Advisor",
    image: person4,
    short:
      "David Vojta brings over 15 years of experience in business development advisory services, supporting clients across the Middle East and Europe. H...",
    full:
      "David Vojta brings over 15 years of experience in business development advisory services, supporting clients across the Middle East and Europe. His work focuses on growth strategy, market entry, partnerships, and operational planning.",
  },
];

const TeamSection = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <section className="w-full px-3 pb-8 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >
          {teamData.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="group overflow-hidden rounded-[5px] bg-white shadow-[0_4px_12px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_12px_24px_rgba(15,23,42,0.14)]"
            >
              <div className="overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-[330px] w-full object-cover transition-transform delay-[1400ms] duration-700 ease-out group-hover:scale-110"
                />
              </div>

              <div className="px-4 pb-5 pt-5">
                <h3 className="text-[18px] font-semibold leading-[1.2] text-[#071a3b]">
                  {member.name}
                </h3>

                <p className="mt-1 text-[14px] leading-[1.4] text-[#64748b]">
                  {member.role}
                </p>

                <p className="mt-4 min-h-[96px] text-[14px] leading-[1.65] text-[#334155]">
                  {member.short}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  className="mt-2 text-[14px] font-semibold text-[#00a884] transition-colors duration-300 hover:text-[#39d98a]"
                >
                  Show more
                </button>

                <div className="mt-5 flex items-center gap-3">
                  {[FaTwitter, FaFacebookF, FaLinkedinIn].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e2e8f0] bg-white text-black transition-all duration-300 hover:-translate-y-[2px] hover:bg-[#00a884] hover:text-white"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
  {selectedMember && (
    <motion.div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/45 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="w-full max-w-[580px] rounded-[6px] bg-white p-6 shadow-[0_18px_40px_rgba(0,0,0,0.22)]"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.95 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[22px] font-semibold text-[#111827]">
              {selectedMember.name}
            </h3>
            <p className="mt-1 text-[15px] text-[#64748b]">
              {selectedMember.role}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSelectedMember(null)}
            className="text-[14px] font-medium text-[#64748b] transition hover:text-[#f28c28]"
          >
            Close
          </button>
        </div>

        <p className="mt-6 text-[15px] leading-[1.75] text-[#334155]">
          {selectedMember.full}
        </p>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </section>
  );
};

export default TeamSection;