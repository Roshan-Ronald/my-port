import React from "react";
import { FaLinkedinIn, FaGithub, FaWhatsapp } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { HiArrowUpRight } from "react-icons/hi2";

const contacts = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/roshan-u",
    icon: <FaLinkedinIn className="w-5 h-5" />,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/8940662448",
    icon: <FaWhatsapp className="w-5 h-5" />,
  },
  {
    name: "GitHub",
    href: "https://github.com/Roshan-Ronald",
    icon: <FaGithub className="w-5 h-5" />,
  },
  {
    name: "E-mail",
    href: "mailto:roshanuvari@gmail.com",
    icon: <HiOutlineMail className="w-5 h-5" />,
  },
];

export default function ContactDetails() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden min-h-screen flex items-center py-20 px-4 sm:px-6 lg:px-8"
      style={{
        background:
          "linear-gradient(180deg, rgba(244,246,251,1) 0%, rgba(250,250,252,1) 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-30 hidden lg:block"
        style={{
          backgroundImage:
            "url('/mnt/data/Screenshot 2025-11-20 183540.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center right",
          backgroundSize: "contain",
          filter: "grayscale(1) contrast(0.9)",
        }}
      ></div>

      <div className="relative max-w-5xl w-full mx-auto">
        <h2 className="text-4xl md:text-5xl font-semibold text-center text-gray-900 mb-3">
          Contact
        </h2>
        <div className="w-20 h-[3px] mx-auto bg-amber-300 rounded-md mb-10"></div>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-14">
          Contact me or follow my social media. I’m open to freelance and full-time opportunities.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {contacts.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex justify-between items-center gap-4 bg-white rounded-xl border border-gray-200 py-5 px-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-800">{item.icon}</span>
                </div>

                <div>
                  <h3 className="text-gray-900 font-medium text-lg">{item.name}</h3>
                  <p className="text-sm text-gray-500">
                    {item.href.replace(/^https?:\/\//, "").replace("mailto:", "")}
                  </p>
                </div>
              </div>

              <HiArrowUpRight className="w-6 h-6 text-gray-800 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
            </a>
          ))}
        </div>

       
      </div>
    </section>
  );
}
