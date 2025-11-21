import React, { useState, useEffect } from "react";

const menuItems = [
  { label: "Home", href: "#hero" },
  { label: "Skills", href: "#skills" },
  { label: "About me", href: "#about-me" },
  { label: "Projects", href: "#portfolio" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  const closeWithAnimation = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 250);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onEsc = (e) => e.key === "Escape" && closeWithAnimation();
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [isOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(href);
    closeWithAnimation();
  };

  useEffect(() => {
    const handleScroll = () => {
      const offset = 140;
      const ids = [...menuItems.map((i) => i.href)];
      let current = ids[0];

      ids.forEach((href) => {
        const sec = document.querySelector(href);
        if (!sec) return;
        const rect = sec.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) current = href;
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="backdrop-blur-xl bg-black/40 border-b border-[#404e55] shadow-lg">
        <div className="mx-auto px-5 md:px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 select-none">
            <div className="text-white font-extrabold text-[36px] md:text-[42px] tracking-[0.22em] uppercase">
              <span className="text-yellow-400">S</span>R
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {menuItems.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => handleLinkClick(e, href)}
                className={`relative uppercase text-sm font-semibold tracking-widest transition 
                ${activeSection === href ? "text-yellow-400" : "text-[#b4d6ee] hover:text-yellow-400"}`}
              >
                {label}
                <span
                  className={`absolute left-0 -bottom-1 w-full h-[2px] bg-yellow-400 transition-transform origin-left 
                  ${activeSection === href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                ></span>
              </a>
            ))}
          </div>

          <button className="md:hidden text-white" onClick={() => setIsOpen(true)}>
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {isOpen && (
        <div
          className={`fixed inset-0 bg-black/90 backdrop-blur-lg z-40 flex flex-col justify-between transition-all duration-300 
          ${isClosing ? "opacity-0 -translate-y-4" : "opacity-100 translate-y-0"}`}
        >
          <div className="relative z-10 flex justify-between items-center px-6 h-16">
            <div className="flex items-center gap-3">
              <div className="text-white font-bold text-lg tracking-wider">
                <span className="text-yellow-400">S</span>R
              </div>
            </div>
            <button onClick={closeWithAnimation} className="text-white hover:text-yellow-300">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-5 px-8 mt-10">
            {menuItems.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => handleLinkClick(e, href)}
                className={`w-full max-w-xs py-3 text-center rounded-md uppercase font-semibold tracking-widest text-lg transition 
                ${activeSection === href ? "bg-yellow-500 text-black" : "text-white hover:bg-yellow-500 hover:text-black"}`}
              >
                {label}
              </a>
            ))}
          </div>

          <div className="relative z-10 px-8 pb-10">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className="block w-full py-3 bg-yellow-500 text-black font-bold rounded-full text-center uppercase tracking-widest hover:bg-yellow-400"
            >
              Contact Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
