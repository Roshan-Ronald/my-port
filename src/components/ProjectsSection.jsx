import React from "react";

const projects = [
  {
    name: "TechPro IT Solutions",
    description:
      "Lorem ipsum dolor sit amet consectetur. In order to show how to create an interface in Figma using a portfolio as an example.",
    img: "/images/background.jpg",
    link: "https://techpro-itsolutions.netlify.app/",
  },
  {
    name: "Military Asset Management",
    description:
      "Write here your role, your deliverables, or the project you completed. Two-three lines.",
    img: "/images/back.jpg",
    link: "https://miltaryassets.netlify.app/",
  },
  {
    name: "Hand Cricket Game",
    description:
      "You can also add in this description the type of the project: it is made for web, mobile, desktop.",
    img: "/images/project.avif",
    link: "https://cricket2025.netlify.app/",
  },
];

function ProjectsSection() {
  return (
    <section className="bg-[#F4F6FB] py-20 px-6">
      <h2 className="text-3xl font-semibold text-center text-[#212121] mb-2">
        Projects
      </h2>
      <div className="w-20 h-[3px] mx-auto bg-[#f4c839] rounded-md mb-14"></div>

      <div className="max-w-5xl mx-auto space-y-12">
        {projects.map((proj, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl shadow-md overflow-hidden flex flex-col md:flex-row"
          >
            <div className="flex-1 p-10 flex flex-col justify-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {proj.name}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {proj.description}
              </p>

              <a
                href={proj.link}
                className="border border-gray-800 text-gray-800 px-5 py-2 text-sm rounded-md font-medium hover:bg-gray-800 hover:text-white transition"
              >
                View Project
              </a>
            </div>

            <img
              src={proj.img}
              alt={proj.name}
              className="w-full md:w-1/2 h-64 md:h-auto object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
