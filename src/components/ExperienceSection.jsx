import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const experiences = [
  {
    company: "AsherDn Digital Technologies",
    role: "Frontend Developer Intern",
    duration: "Aug 01 - Sep 30, 2025",
    tools: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "GitHub",
      "Vite",
      "APIs",
    ],
    description:
      "During my internship, I worked on building and improving responsive web interfaces using React.js, Tailwind CSS, and JavaScript. I focused on creating clean UI components, integrating APIs, and optimizing the frontend for speed and mobile responsiveness. I also learned to use React Hooks for state management and implemented interactive pages that enhanced user experience. I collaborated with backend developers to connect APIs and ensure smooth data flow, while following version control using GitHub. This internship helped me understand real-world project structures, teamwork, and problem-solving in a live environment.",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.06 },
  },
};

const card = {
  hidden: (i) => ({ opacity: 0, y: 28 + (i % 3) * 6, scale: 0.96 }),
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 220, damping: 20, mass: 0.5, duration: 0.6, delay: i * 0.03 },
  }),
};

export default function ExperienceSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative py-20 px-4 sm:px-6 lg:px-0"
      style={{
        background: "linear-gradient(180deg, rgba(244,246,251,1) 0%, rgba(250,250,252,1) 100%)",
      }}
    >
      <div className="relative max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-2 text-gray-900">Experience</h2>
        <div className="w-24 h-[3px] mx-auto bg-amber-300 rounded-md mb-12"></div>

        <motion.div
          className="space-y-10"
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? false : "visible"}
          viewport={{ once: true, amount: 0.18 }}
        >
          {experiences.map((exp, idx) => (
            <motion.article
              key={idx}
              custom={idx}
              variants={card}
              className="relative bg-gradient-to-br from-white to-gray-50 border border-gray-100 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row items-stretch transform-gpu will-change-transform"
            >
              <div className="absolute -left-8 top-6 md:top-10 z-20">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-tr from-amber-300 to-rose-300 shadow-xl flex items-center justify-center text-white font-bold text-sm md:text-base border-4 border-white">
                  {exp.company.split(" ").slice(0,2).map(w=>w[0]).join("")}
                </div>
              </div>

              <div className="flex-1 p-8 md:pl-20">
                <div className="flex items-start justify-between gap-4 md:gap-8">
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold text-gray-900">{exp.company}</h3>
                    <p className="text-amber-500 font-medium mt-1">{exp.role}</p>
                  </div>

                  <div className="ml-auto text-right">
                    <div className="inline-block bg-gradient-to-r from-amber-100 to-amber-50 text-amber-800 font-semibold px-3 py-1 rounded-full text-xs md:text-sm border border-amber-200">
                      {exp.duration}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <p className="text-gray-700 leading-relaxed">{exp.description}</p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {exp.tools.map((tool, i) => (
                        <span key={i} className="inline-flex items-center gap-2 bg-gradient-to-r from-gray-100 to-white border border-gray-200 px-3 py-1 rounded-full text-xs font-semibold text-gray-800">
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
                            <circle cx="5" cy="5" r="5" fill="#f59e0b" />
                          </svg>
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-1 flex items-center justify-center md:justify-end">
                    <div className="p-4 bg-gradient-to-tr from-white/60 via-white/40 to-white/30 border border-dashed border-gray-200 rounded-2xl text-center">
                      <div className="text-sm text-gray-500 mb-2">Role Level</div>
                      <div className="text-xl font-semibold text-gray-900">Intern</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden md:block md:w-56 bg-gradient-to-b from-white/60 to-white/40 p-6 border-l border-gray-100">
                <div className="h-full flex flex-col items-start justify-center gap-4">
                  <div className="text-sm text-gray-500">Highlights</div>
                  <ul className="list-disc list-inside text-gray-700 text-sm leading-relaxed">
                    <li>Built responsive React components</li>
                    <li>Integrated RESTful APIs</li>
                    <li>Improved performance & accessibility</li>
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
