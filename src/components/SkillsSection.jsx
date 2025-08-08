import React from "react";

const skills = [
  { name: "HTML5", shape: "circle" },
  { name: "JAVASCRIPT", shape: "rectangle" },
  { name: "CSS3", shape: "circle" },
  { name: "REACT", shape: "pill" },
  { name: "TAILWINDCSS", shape: "rectangle" },
  { name: "UI DESIGN", shape: "pill" },
  { name: "MYSQL", shape: "circle" },
  { name: "BOOTSTRAP", shape: "rectangle" },
  { name: "WORDPRESS", shape: "pill" },
];

const shapeClasses = {
  circle: "rounded-full w-32 h-32 flex items-center justify-center",
  pill: "rounded-full px-12 py-6",
  rectangle: "rounded-xl px-10 py-6 min-w-[180px]",
};

function SkillsBadgesStyle() {
  return (
    <section className="bg-[#171B22] min-h-[300px] flex flex-col md:flex-row md:items-center md:justify-between p-8">
      {/* Left - Text */}
      <div className="md:w-1/2 text-white">
        <span className="text-xs tracking-widest text-gray-400">SKILLS</span>
        <h2 className="text-3xl mt-2 font-bold">
          Technical <span className="text-cyan-400">skills.</span>
        </h2>
       
      </div>
      {/* Right - Badges */}
      <div className="mt-8 md:mt-0 md:w-1/2 flex flex-wrap gap-6 justify-center items-center">
        {skills.map(({ name, shape }) => (
          <div
            key={name}
            className={`${shapeClasses[shape]} border border-cyan-400 text-cyan-300 font-semibold text-lg
              flex items-center justify-center
              hover:shadow-[0_0_32px_0_rgba(22,214,238,0.8)]
              hover:border-cyan-300 transition-all duration-300 cursor-pointer
              text-center`}
            style={{ minHeight: shape === "circle" ? "128px" : undefined }}
          >
            {name}
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsBadgesStyle;
