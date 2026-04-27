import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";
import useContactForm from "../../Hooks/useContactForm";
import contactVideo from "../../assets/contact-video.mp4";

const ContactPageFormVideo = () => {
  const { values, errors, handleChange, handleSubmit } = useContactForm();
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="w-full px-3 pb-10 sm:px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto grid max-w-[1280px] overflow-hidden rounded-[16px] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.08)] lg:grid-cols-2"
        >
          {/* LEFT FORM */}
          <div className="px-6 py-9 sm:px-9 lg:px-10">
            <span className="inline-flex rounded-full border border-[#99e6dc] bg-[#e6fbf8] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0f8ea2]">
              Contact Us
            </span>

            <h2 className="mt-4 text-[30px] font-semibold leading-tight tracking-[-0.02em] text-[#061a3a] sm:text-[34px]">
              Fill the form below
            </h2>

            <p className="mt-3 max-w-[430px] text-[13px] leading-[1.7] text-[#1f3b5c]">
              Share your details and requirements with us. Our team will get back
              to you as soon as possible.
            </p>

            <form onSubmit={handleSubmit} className="mt-8">
              <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                <div>
                  <input
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="contact-input"
                  />
                  {errors.name && <p className="contact-error">{errors.name}</p>}
                </div>

                <div className="input-wrapper">
                  <input
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className="contact-input"
                  />
                  {errors.email && (
                    <p className="contact-error">{errors.email}</p>
                  )}
                </div>

                <div>
                  <input
                    name="phone"
                    value={values.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className="contact-input"
                  />
                  {errors.phone && (
                    <p className="contact-error">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <input
                    name="business"
                    value={values.business}
                    onChange={handleChange}
                    placeholder="Business Type"
                    className="contact-input"
                  />
                  {errors.business && (
                    <p className="contact-error">{errors.business}</p>
                  )}
                </div>

                <div>
                  <input
                    name="organization"
                    value={values.organization}
                    onChange={handleChange}
                    placeholder="Company Name"
                    className="contact-input"
                  />
                  {errors.organization && (
                    <p className="contact-error">{errors.organization}</p>
                  )}
                </div>

                <div>
                  <select
                    name="country"
                    value={values.country}
                    onChange={handleChange}
                    className="contact-input"
                  >
                    <option value="">Select Country</option>
                    <option value="Afghanistan">Afghanistan</option>
                    <option value="UAE">UAE</option>
                    <option value="Saudi Arabia">Saudi Arabia</option>
                  </select>
                  {errors.country && (
                    <p className="contact-error">{errors.country}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <textarea
                    name="message"
                    value={values.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project or inquiry"
                    className="h-[130px] w-full resize-none rounded-[14px] border border-[#d8e1ec] bg-white px-4 pt-4 text-[13px] leading-[1.7] text-[#1f2937] outline-none transition placeholder:text-[#8b9bb5] focus:border-[#0f8ea2]"
                  />
                  {errors.message && (
                    <p className="contact-error">{errors.message}</p>
                  )}
                </div>

                <label className="sm:col-span-2 flex items-start gap-3 rounded-[14px] border border-[#d8e1ec] bg-white px-4 py-4 text-[12px] leading-[1.7] text-[#334155]">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded border-[#cbd5e1]"
                  />
                  <span>
                    I agree to the privacy policy and consent to being contacted
                    regarding my inquiry.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="mt-5 h-[52px] w-full rounded-[12px] bg-[#fb8a35] text-[13px] font-semibold uppercase tracking-[0.28em] text-white shadow-[0_10px_18px_rgba(249,115,22,0.25)] transition hover:bg-[#f28c28]"
              >
                Submit Now
              </button>
            </form>
          </div>

          {/* RIGHT VIDEO */}
          <div className="relative min-h-[500px] overflow-hidden bg-black lg:min-h-full">
            <video
              src={contactVideo}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/45" />

            <div className="absolute inset-x-0 bottom-0 z-10 p-7 sm:p-9">
              <button
  type="button"
  onClick={() => setIsVideoOpen(true)}
  className="group relative flex h-[92px] w-[92px] items-center justify-center rounded-full transition"
>
  {/* outer transparent ring */}
  <span className="absolute inset-0 rounded-full border-[10px] border-white/20 backdrop-blur-sm" />

  {/* middle soft dark ring */}
  <span className="absolute inset-[6px] rounded-full bg-black/25" />

  {/* inner white circle */}
  <span className="relative flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white shadow-[0_6px_18px_rgba(0,0,0,0.25)]">
    <Play className="h-6 w-6 text-[#0f8ea2] fill-current" />
  </span>
</button>

              <span className="mt-5 inline-flex rounded-full border border-white/40 bg-white/10 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
  Watch Overview
</span>

              <h3 className="mt-4 max-w-[360px] text-[30px] font-semibold leading-[1.05] text-white sm:text-[34px]">
                Get in touch with ABARGAAM
              </h3>

              <p className="mt-4 max-w-[430px] text-[13px] font-medium leading-[1.8] text-white/90">
                Have questions or need support for your next project? Reach out
                to our team and let’s discuss how we can help.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* VIDEO MODAL */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="relative w-full max-w-[1020px] overflow-hidden rounded-[18px] bg-black shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <button
              type="button"
              onClick={() => setIsVideoOpen(false)}
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
            >
              <X className="h-6 w-6" />
            </button>

            <video
              src={contactVideo}
              autoPlay
              controls
              className="h-full max-h-[76vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ContactPageFormVideo;