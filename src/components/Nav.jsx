import React, { useState } from "react";

const menuItems = [
  { label: "Home", href: "#hero" },
  { label: "About me", href: "#about-me" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#portfolio" },
  { label: "Experience", href: "#experience" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black shadow-md border-t-2 border-b-2 border-[#28343b]">
      <nav className="container mx-auto flex items-center justify-between h-15 px-6">
        {/* Logo */}
        <div className="flex items-center text-4xl font-bold tracking-wide select-none">
          <span className="text-yellow-400">S</span>
          <span className="text-white ml-1">R</span>
        </div>

        {/* Hamburger button (mobile) */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          tabIndex="0"
        >
          {isOpen ? (
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        {/* Desktop navigation styled as horizontal scroll with separators */}
        <div className="hidden md:flex items-center gap-0 py-2 overflow-x-auto px-4 select-none whitespace-nowrap">
          {menuItems.map(({ label, href }, idx) => (
            <React.Fragment key={label}>
              <a
                href={href}
                className="uppercase tracking-wider font-semibold text-[#b4d6ee] px-3 hover:text-yellow-500 transition"
                style={{ letterSpacing: "0.1em" }}
              >
                {label}
              </a>
              {idx < menuItems.length - 1 && (
                <span className="text-[#b4d6ee] text-xl font-light mx-2 select-none">/</span>
              )}
            </React.Fragment>
          ))}

          <a
            href="#contact"
            className="ml-6 px-5 py-1 rounded bg-[#263844] text-[#b4d6ee] font-semibold hover:text-yellow-400 transition whitespace-nowrap"
            style={{ letterSpacing: "0.1em" }}
          >
            CONTACT ME
          </a>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col bg-gradient-to-b from-black/90 to-black/70 backdrop-blur-sm rounded-b-lg"
          style={{ paddingTop: "52px" }}
        >
          <div
            className="flex items-center justify-between px-6"
            style={{ height: "52px" }}
          >
            <div className="flex items-center text-3xl font-bold tracking-wide select-none">
              <span className="text-yellow-400">S</span>
              <span className="text-white ml-1">R</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white focus:outline-none hover:text-yellow-500 transition"
              aria-label="Close menu"
              tabIndex="0"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex flex-col items-center justify-center flex-grow py-4 gap-4">
            {menuItems.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="w-full max-w-xs text-center px-6 py-3 rounded-md text-white text-lg font-semibold uppercase tracking-wide hover:bg-yellow-500 hover:text-black transition"
                onClick={() => setIsOpen(false)}
                style={{ letterSpacing: "0.1em" }}
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="block w-full text-center bg-yellow-500 text-black font-bold py-3 mx-6 mb-6 rounded-full shadow-lg hover:bg-yellow-400 transition uppercase tracking-wide"
            onClick={() => setIsOpen(false)}
            style={{ letterSpacing: "0.1em" }}
          >
            CONTACT ME
          </a>
        </div>
      )}
    </header>
  );
}


export { Navbar };
