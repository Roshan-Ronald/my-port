import React from "react";
import { FaLinkedinIn, FaGithub, FaWhatsapp } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { HiArrowUpRight } from "react-icons/hi2";

const contacts = [
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/roshan-u",
    icon: <FaLinkedinIn className="w-6 h-6" />,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/8940662448",
    icon: <FaWhatsapp className="w-6 h-6" />,
  },
  {
    name: "GitHub",
    href: "https://github.com/Roshan-Ronald",
    icon: <FaGithub className="w-6 h-6" />,
  },
  {
    name: "E-mail",
    href: "mailto:roshanuvari@gmail.com",
    icon: <HiOutlineMail className="w-6 h-6" />,
  },
];

function ContactDetails() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-[#171B22] px-4 py-24">
      <h2 className="text-5xl font-extrabold text-white text-center mb-2 flex items-center gap-2">
        Contact
        <span className="text-[#40e0d0] text-5xl">.</span>
      </h2>
      <p className="text-white opacity-80 text-center mb-16 text-base">
        Contact me or follow my social media
      </p>
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        {contacts.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border border-gray-600 rounded-lg py-6 px-6 hover:border-[#40e0d0] transition group"
          >
            <span className="flex items-center gap-3 text-white text-lg font-medium">
              <span className="text-[#a6ffea]">{item.icon}</span>
              {item.name}
            </span>
            <HiArrowUpRight className="w-7 h-7 text-[#40e0d0] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition" />
          </a>
        ))}
      </div>
    </section>
  );
}

export default ContactDetails;
