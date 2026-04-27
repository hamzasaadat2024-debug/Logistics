import React from "react";
import { NavLink } from "react-router-dom";

const leftLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
];

const rightLinks = [
  { name: "Blogs", path: "/blog" },
  { name: "Contact us", path: "/contact" },
];

const Footer = () => {
  const linkClass = ({ isActive }) =>
    `text-[18px] font-medium transition-colors duration-300 ${
      isActive ? "text-[#0f8ea2]" : "text-[#020617] hover:text-[#0f8ea2]"
    }`;

  return (
    <footer className="w-full px-3 py-4 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 rounded-[6px] bg-white px-5 py-5 shadow-[0_4px_14px_rgba(0,0,0,0.06)] md:flex-row md:items-center md:justify-between">
        
        {/* Left links */}
        <div className="flex flex-wrap items-center gap-4">
          {leftLinks.map((link, index) => (
            <React.Fragment key={link.name}>
              <NavLink to={link.path} className={linkClass}>
                {link.name}
              </NavLink>

              {index !== leftLinks.length - 1 && (
                <span className="text-[#0f8ea2]">•</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Email */}
        <a
          href="mailto:sales@abargaam.com"
          className="text-[15px] font-medium text-[#020617] transition-colors duration-300 hover:text-[#0f8ea2]"
        >
          sales@abargaam.com
        </a>

        {/* Right links */}
        <div className="flex flex-wrap items-center gap-4">
          {rightLinks.map((link, index) => (
            <React.Fragment key={link.name}>
              <NavLink to={link.path} className={linkClass}>
                {link.name}
              </NavLink>

              {index !== rightLinks.length - 1 && (
                <span className="text-[#0f8ea2]">•</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;