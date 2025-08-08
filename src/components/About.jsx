import React from "react";
import { FaReact, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";

function About() {
  return (
    <section
      id="about"
      className="bg-[#171B22] min-h-[60vh] flex items-center justify-center px-4 py-20"
    >
      <div className="max-w-5xl w-full flex flex-col md:flex-row justify-center items-center gap-16">
        <div className="relative min-w-[320px] min-h-[320px] flex items-center justify-center">
          <div className="w-[320px] h-[320px] rounded-full border border-cyan-400/60 absolute animate-spin-slow pointer-events-none"></div>
          <img
            src="/images/myphoto.jpg"
            alt="Profile"
            className="w-[260px] h-[260px] object-cover rounded-full border-4 border-gray-800 shadow-lg relative z-10"
          />


          <span className="absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-full w-14 h-14 flex items-center justify-center border-[3px] border-white shadow-xl">
            <FaHtml5 className="text-orange-600 text-4xl" />
          </span>
          <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/4 bg-yellow-400 rounded-full w-14 h-14 flex items-center justify-center border-[3px] border-white shadow-xl">
            <SiJavascript className="text-black text-3xl" />
          </span>
          <span className="absolute left-8 bottom-3 bg-[#171B22] rounded-full w-14 h-14 flex items-center justify-center border-[3px] border-cyan-400 shadow-xl">
            <FaReact className="text-cyan-300 text-4xl" />
          </span>
          <span className="absolute right-7 bottom-3 bg-white rounded-full w-14 h-14 flex items-center justify-center border-[3px] border-white shadow-xl">
            <FaCss3Alt className="text-blue-600 text-4xl" />
          </span>
        </div>
        <div className="flex-1 max-w-xl">
          <span className="text-xs tracking-widest text-gray-400">MY BIO</span>
          <h2 className="text-4xl font-bold text-white mb-8 mt-2">
            About <span className="text-cyan-400">me.</span>
          </h2>
          <div className="text-gray-300 text-base md:text-lg space-y-5 leading-relaxed">
            <p>
              I’m <span className="font-semibold text-white">Sahaya Roshan Ronald</span>, a B.Com graduate turned front-end developer passionate about <span className="font-semibold text-white">React.js</span>, responsive design, and UI/UX. I love bringing ideas to life through clean code, animations, and engaging user experiences.
            </p>
            <p>
              Skilled in <span className="font-semibold text-white">HTML</span>, <span className="font-semibold text-white">CSS</span>, <span className="font-semibold text-white">Bootstrap</span>, <span className="font-semibold text-white">Tailwind CSS</span>, <span className="font-semibold text-white">JavaScript</span>, <span className="font-semibold text-white">React.js</span> and <span className="font-semibold text-white">MySQL</span>. I’m passionate about building intuitive web interfaces and continuously improving my craft.
            </p>
            <p>
              Currently seeking opportunities to contribute to meaningful projects and grow as a front-end developer.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
