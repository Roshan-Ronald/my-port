// components/About.jsx
import React from "react";
import { FaInstagram, FaLinkedinIn, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();
  return (
    <section
      id="about"
      className="bg-[#F7F7F8] w-full py-12 md:py-20 px-6"
      aria-labelledby="about-heading"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1 text-center md:text-left">
          <h2
            id="about-heading"
            className="text-2xl md:text-4xl font-bold text-gray-900 mb-3 text-center md:text-left"
          >
            About me
          </h2>

          <div className="w-20 h-[3px] bg-[#f4c839] rounded-md mb-8 mx-auto md:mx-0" />

          <p className="text-gray-600 leading-relaxed mb-4 text-sm md:text-base">
            I’m <strong className="text-gray-900">Sahaya Roshan Ronald</strong>, a frontend developer focused on React.js,
            clean UI, responsive layouts, and seamless user experience. I build modern interfaces with attention to
            accessibility and performance.
          </p>

          <p className="text-gray-600 leading-relaxed mb-4 text-sm md:text-base">
            Skilled in <strong>HTML</strong>, <strong>CSS</strong>, <strong>Tailwind</strong>, <strong>Bootstrap</strong>,
            <strong> JavaScript</strong>, <strong>React.js</strong>, and <strong>MySQL</strong>.
          </p>

          <p className="text-gray-600 leading-relaxed mb-6 text-sm md:text-base">
            Actively seeking opportunities to contribute to meaningful projects and grow as a front-end developer.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 gap-4 justify-center md:justify-start">
            <button
              onClick={() => navigate("/resume")}
              className="inline-block bg-yellow-400 text-black font-semibold px-5 py-2 rounded-md text-sm md:text-base hover:bg-yellow-500 transition"
              aria-label="View Resume"
            >
              View Resume
            </button>


          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center md:justify-end">
          <div className="relative flex items-center justify-center">
            <div className="bg-yellow-400 rounded-full blur-sm absolute" style={{ width: "28vw", height: "28vw", maxWidth: 420, maxHeight: 420, zIndex: 0 }} aria-hidden="true" />
            <img
              src="/images/myphoto.jpg"
              alt="Sahaya Roshan Ronald"
              loading="lazy"
              className="relative z-10 object-cover rounded-full shadow-xl"
              style={{ width: "22vw", height: "22vw", maxWidth: 360, maxHeight: 360, minWidth: 120, minHeight: 120 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
