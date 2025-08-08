import React from "react";
import { FaGithub, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const menuItems = [
    { label: "Home", href: "#hero" },
    { label: "About me", href: "#about-me" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#portfolio" },
    { label: "Experience", href: "#experience" },
];

function Footer() {
    return (
        <footer className="bg-[#15141a] text-white w-full font-sans">
            <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between items-start py-10 px-4 divide-y-0 md:divide-x md:divide-gray-700">
                <div className="flex-1 flex flex-col gap-2 md:pr-8">
                    <span className="text-2xl font-semibold mb-2 tracking-wide">
                        <span className="text-yellow-600">SAHAYA ROSHAN RONALD</span>
                        <span className="text-cyan-400">.</span>
                    </span>
                    <span className="text-sm text-gray-300 font-normal">Web Developer</span>
                    <span className="text-sm text-gray-300 font-normal">Frontend developer</span>
                </div>

                <nav className="flex-1 flex flex-col items-start gap-2 md:px-8 mt-8 md:mt-0">
                    {menuItems.map(({ label, href }, idx) => (
                        <a
                            key={idx}
                            href={href}
                            className="font-sans cursor-pointer text-base border-b-2 border-transparent hover:text-cyan-400 hover:border-b-pink-400"            >
                            {label}
                        </a>
                    ))}
                </nav>

                {/* Column 3: Social */}
                <div className="flex-1 flex flex-col items-start md:items-end md:pl-8 mt-8 md:mt-0 gap-2">
                    <span className="text-sm text-gray-300 mb-2 font-semibold tracking-wide">
                        Social Media Handles
                    </span>
                    <div className="flex gap-5">
                        <a
                            href="https://github.com/Roshan-Ronald"
                            className="hover:text-cyan-300"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            <FaGithub size={18} />
                        </a>
                        <a
                            href="mailto:roshanuvari@gmail.com"
                            className="hover:text-cyan-300"
                            aria-label="Email"
                        >
                            <HiOutlineMail size={18} />
                        </a>
                        <a
                            href="https://wa.me/918940662448"
                            className="hover:text-cyan-300"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp"
                        >
                            <FaWhatsapp size={18} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/roshan-u"
                            className="hover:text-cyan-300"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedinIn size={18} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Footer credit */}
            <div className="border-t border-gray-800 pt-4 text-xs text-gray-400 text-center font-normal">
                Developed & Designed by{" "}
                <span className="text-cyan-400 cursor-pointer hover:underline">Me</span>
            </div>
        </footer>
    );
}

export default Footer;
