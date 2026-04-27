import React from "react";
import useContactForm from "../../Hooks/useContactForm";


const ContactForm = () => {
  const { values, errors, handleChange, handleSubmit } = useContactForm();


  return (
    <div className="rounded-[32px] border border-[#dbe4ee] bg-white px-6 py-7 shadow-[0_6px_22px_rgba(15,23,42,0.06)] sm:px-8 sm:py-8">
      <span className="inline-flex rounded-full border border-[#99e6dc] bg-[#e6fbf8] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#0fa251]">
        Let’s Talk
      </span>

      <h2 className="mt-6 text-[26px] font-semibold leading-tight tracking-[-0.02em] text-[#061a3a] sm:text-[30px]">
        Send us your requirement
      </h2>

      <p className="mt-3 max-w-[520px] text-[14px] leading-[1.7] text-[#1f3b5c]">
        Tell us about your business needs and our team will get back to you with a
        practical response.
      </p>

      <form onSubmit={handleSubmit} className="mt-8">
        <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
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
            {errors.email && <p className="contact-error">{errors.email}</p>}
          </div>

          <div >
            <input
              name="phone"
              value={values.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="contact-input"
            />
            {errors.phone && <p className="contact-error">{errors.phone}</p>}
          </div>

          <div>
            <input
              name="business"
              value={values.business}
              onChange={handleChange}
              placeholder="Business Sector"
              className="contact-input"
            />
            {errors.business && <p className="contact-error">{errors.business}</p>}
          </div>

          <div>
            <input
              name="organization"
              value={values.organization}
              onChange={handleChange}
              placeholder="Organization"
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
            {errors.country && <p className="contact-error">{errors.country}</p>}
          </div>

          <div className="sm:col-span-2">
            <textarea
  name="message"
  value={values.message}
  onChange={handleChange}
  placeholder="Tell us about your project or requirement"
  className="w-full h-[190px] rounded-[16px] border border-[#d8e1ec] bg-white px-5 pt-5 text-[14px] leading-[1.7] text-[#1f2937] placeholder:text-[#8b9bb5] outline-none transition focus:border-[#0f8ea2]"
/>
            {errors.message && <p className="contact-error">{errors.message}</p>}
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 h-[58px] w-full rounded-[14px] bg-[#ff7417] text-[14px] font-semibold uppercase tracking-[0.28em] text-white shadow-[0_10px_18px_rgba(249,115,22,0.28)] transition hover:bg-[#f2640c]"
        >
          Submit Now
        </button>
      </form>
    </div>
  );
};

export default ContactForm;