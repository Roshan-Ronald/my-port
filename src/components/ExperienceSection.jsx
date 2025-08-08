import React from "react";

const experiences = [
  {
    company: "Evolve Solutions",
    role: "Frontend Developer Intern",
    duration: "Jul 01 - Jul 30, 2025",
    tools: ["HTML", "CSS", "JavaScript", "React.js", "MySQL"],
    description:
      "Developed responsive UI components and integrated REST APIs, focusing on clean code and maintainability.",
  },
  {
    company: "AsherDn Digital Technologies",
    role: "Frontend Developer Intern",
    duration: "Aug 01, 2025 - Present",
    tools: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
    description:
      "Collaborating in agile teams to build scalable web applications with React and Tailwind CSS, enhancing user experience and accessibility.",
  },
];

function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-[#171B22] px-4 sm:px-6 lg:px-0">
      <h2 className="text-4xl font-extrabold text-center mb-16 text-white">
        <span className="border-b-4 border-[#40e0d0] pb-2">Experience.</span>
      </h2>
      <div className="max-w-3xl mx-auto flex flex-col space-y-12">
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            className="flex flex-col sm:flex-row sm:space-x-8 items-start"
          >
            {/* Duration */}
            <div className="w-full sm:w-40 flex-shrink-0 mb-4 sm:mb-0">
              <span className="text-[#40e0d0] font-semibold text-sm block sm:text-left text-center">
                {exp.duration}
              </span>
            </div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-white">{exp.company}</h3>
              <p className="text-white font-medium opacity-60 mb-2">{exp.role}</p>
              <ul className="flex flex-wrap gap-2 mb-3">
                {exp.tools.map((tool, i) => (
                  <li
                    key={i}
                    className="bg-[#263040] text-[#40e0d0] px-2 py-1 rounded-full text-xs font-semibold"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
              <p className="text-gray-300 leading-relaxed">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
