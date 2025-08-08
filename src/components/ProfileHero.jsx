import React from "react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { SiHtml5, SiCss3, SiJavascript, SiReact, SiTailwindcss } from "react-icons/si";

function ProfileHero() {
    return (
        <section
            className="relative min-h-screen flex items-center justify-center"
            style={{
                backgroundImage: "url('/images/developer.jpg')",
                backgroundColor: '#181818',
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center px-5 py-10 gap-8 md:gap-24">
                {/* Square box */}
                <div className="flex flex-col items-center justify-center">
                    <div className="relative">
                        <svg width="230" height="230" className="block" style={{ minWidth: '230px', minHeight: '230px' }}>
                            <rect
                                x="5"
                                y="5"
                                width="200"
                                height="200"
                                rx="7"
                                stroke="#57e6d9"
                                fill="none"
                                strokeWidth="3"
                            />
                        </svg>
                        <span className="absolute left-1/2 bottom-1 -translate-x-1/2 translate-y-1/2 text-3xl font-bold" style={{ color: '#57e6d9', fontFamily: 'monospace' }}>
                            {"< / >"}
                        </span>
                    </div>
                </div>
                {/* Headline and skills */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <h1 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight">
                        Hi, I’m
                        <span className="text-yellow-600"> SAHAYA ROSHAN RONALD</span>
                        <span className="text-white">.</span>
                    </h1>
                    <h2 className="font-montserrat text-2xl md:text-4xl font-extrabold mt-2" style={{ color: '#57e6d9', letterSpacing: "-0.02em" }}>
                        Frontend developer
                    </h2>
                    <div className="flex mt-6 space-x-4">
                        <SiHtml5 className="w-8 h-8 text-fuchsia-300" title="HTML5" />
                        <SiCss3 className="w-8 h-8 text-fuchsia-500" title="CSS3" />
                        <SiReact className="w-8 h-8 text-fuchsia-300" title="React" />
                        <SiJavascript className="w-8 h-8 text-fuchsia-500" title="JavaScript" />
                        <SiTailwindcss className="w-8 h-8 text-fuchsia-300" title="TailwindCSS" />
                    </div>
                </div>
            </div>
            <div className="flex fixed bottom-4 left-3  border-4 border-[#6393ae] bg-opacity-70 rounded-full px-6 py-3 shadow-lg z-30 space-x-6">
                <a
                    href="https://github.com/Roshan-Ronald"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-yellow-500 transition "
                    aria-label="GitHub"
                >
                    <FaGithub className="w-6 h-6" />
                </a>
                <a
                    href="https://www.linkedin.com/in/roshan-u"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-yellow-500 transition"
                    aria-label="LinkedIn"
                >
                    <FaLinkedinIn className="w-6 h-6" />
                </a>
                <a
                    href="mailto:roshanuvari@gmail.com"
                    className="text-white hover:text-yellow-500 transition"
                    aria-label="Mail"
                >
                    <HiOutlineMail className="w-6 h-6" />
                </a>
                <a
                    href="https://wa.me/918940662448"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-yellow-500 transition"
                    aria-label="WhatsApp"
                >
                    <FaWhatsapp className="w-6 h-6" />
                </a>
            </div>
        </section>
    );
}

export default ProfileHero;
