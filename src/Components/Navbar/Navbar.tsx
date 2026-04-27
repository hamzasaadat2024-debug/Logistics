import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { PhoneCall, Menu, X } from "lucide-react";
import uni from "../../assets/abargaam-logo.png";
import { navLinks } from "./navLinks";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full px-2 pt-2 sm:px-4 sm:pt-3">
      <nav className="mx-auto max-w-7xl rounded-md bg-[#0f8896] px-3 py-3 shadow-[0_8px_20px_rgba(0,0,0,0.12)] sm:px-5 md:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="shrink-0" onClick={() => setIsOpen(false)}>
            <img
              src={uni}
              alt="Abargaam logo"
              className="h-8 w-auto object-contain sm:h-9 md:h-10"
            />
          </Link>

          <ul className="hidden items-center gap-4 lg:flex xl:gap-6">
            {navLinks.map((link, index) => (
              <li key={link.name} className="flex items-center gap-4 xl:gap-6">
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `group relative inline-block px-1 py-2 text-[15px] font-medium transition-colors duration-300 xl:text-[17px] ${
                      isActive
                        ? "text-[#f6c400]"
                        : "text-white hover:text-[#f6c400]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      <span
                        className={`absolute left-1/2 top-0 h-[3px] w-8 -translate-x-1/2 rounded-full bg-[#f6c400] transition-all duration-300 xl:w-10 ${
                          isActive
                            ? "scale-x-100 opacity-100"
                            : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                        }`}
                      />
                    </>
                  )}
                </NavLink>

                {index !== navLinks.length - 1 && (
                  <span className="text-sm text-white/90">•</span>
                )}
              </li>
            ))}
          </ul>

          <a
            href="https://wa.me/93789174000"
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 items-center rounded-full bg-[#0d8a98] pl-[6px] pr-4 transition-all duration-300 lg:flex lg:h-[58px] lg:w-[210px] lg:hover:w-[230px]"
          >
            <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#b7ddb2] shadow-inner">
              <PhoneCall className="h-5 w-5 text-[#0a9f59]" strokeWidth={2.5} />
            </div>

            <div className="ml-3 whitespace-nowrap">
              <p className="text-[14px] leading-none text-white">WhatsApp</p>
              <p className="mt-1 text-[16px] font-medium leading-none text-white">
                +93 789174000
              </p>
            </div>
          </a>

          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0d8a98] text-white transition hover:bg-[#0c7d89] sm:h-12 sm:w-12"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 lg:hidden ${
            isOpen ? "max-h-[500px] pt-4 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="mt-2 rounded-xl bg-[#0d8a98] p-3 shadow-inner">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li
                  key={link.name}
                  className="border-b border-white/10 last:border-b-0"
                >
                  <NavLink
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-3 text-sm font-medium transition-colors duration-300 sm:text-[15px] ${
                        isActive
                          ? "text-[#f6c400]"
                          : "text-white hover:text-[#f6c400]"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/93789174000"
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center rounded-full bg-[#0f8896] p-2"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b7ddb2] shadow-inner">
                <PhoneCall className="h-5 w-5 text-[#0a9f59]" strokeWidth={2.5} />
              </div>

              <div className="ml-3 min-w-0">
                <p className="text-sm leading-none text-white">WhatsApp</p>
                <p className="mt-1 text-sm font-medium leading-none text-white sm:text-[15px]">
                  +93 789174000
                </p>
              </div>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;