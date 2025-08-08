import React from "react";
import { FaProjectDiagram } from "react-icons/fa";

const projects = [
  {
    icon: <FaProjectDiagram className="text-[#40e0d0] text-2xl" />,
    name: "TechPro IT Solutions",
    link: "https://techpro-itsolutions.netlify.app/",
    linkText: "Live Demo",
  },
  {
    icon: <FaProjectDiagram className="text-[#40e0d0] text-2xl" />,
    name: "Hand Cricket Game",
    link: "http://cricket2025.netlify.app/",
    linkText: "Live Demo",
  },
  {
    icon: <FaProjectDiagram className="text-[#40e0d0] text-2xl" />,
    name: "DiscoverEven",
    link: "http://discovereven.netlify.app/",
    linkText: "Live Demo",
  },
  {
    icon: <FaProjectDiagram className="text-[#40e0d0] text-2xl" />,
    name: "Milk Rate Calculator",
    link: "http://milkrate.netlify.app/",
    linkText: "Live Demo",
  },
  {
    icon: <FaProjectDiagram className="text-[#40e0d0] text-2xl" />,
    name: "VeloMods",
    link: "http://velomods.netlify.app/",
    linkText: "Live Demo",
  },

];

function ProjectsSection() {
  return (
    <section className="bg-[#171B22] min-h-[60vh] py-20 px-4 md:px-0">
      <h2 className="text-5xl font-extrabold text-center text-white mb-16 flex items-center justify-center gap-2">
        Projects
        <span className="text-[#40e0d0] text-5xl">.</span>
      </h2>
      <div className="max-w-3xl mx-auto divide-y divide-gray-700">
        {projects.map((proj, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between py-7"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#22252e]">
                {proj.icon}
              </div>
              <span className="font-semibold text-white text-lg">{proj.name}</span>
            </div>
            <div className="flex items-center gap-6">
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#40e0d0] font-medium hover:underline text-base"
              >
                {proj.linkText}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
