import React from "react";
import { motion } from "framer-motion";

const skills = [
  { name: "HTML5", shape: "circle" },
  { name: "JAVASCRIPT", shape: "rectangle" },
  { name: "CSS3", shape: "circle" },
  { name: "REACT", shape: "pill" },
  { name: "TAILWINDCSS", shape: "rectangle" },
  { name: "JAVASCRIPT", shape: "pill" },
  { name: "MYSQL", shape: "circle" },
  { name: "BOOTSTRAP", shape: "rectangle" },
  { name: "WORDPRESS", shape: "pill" },
  { name: "NODE.JS", shape: "pill" },
  { name: "EXPRESS,JS", shape: "rectangle" },
  { name: "GIT & GITHUB", shape: "circle" },
  { name: "API's", shape: "rectangle" },
];

const shapeClasses = {
  circle: "rounded-full w-32 h-32 flex items-center justify-center text-center px-2",
  pill: "rounded-full px-8 py-4 flex items-center justify-center text-center",
  rectangle: "rounded-2xl px-8 py-6 min-w-[180px] flex items-center justify-center text-center",
};

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.06,
    },
  },
};

const item = {
  hidden: (i) => ({
    opacity: 0,
    y: 36 + (i % 4) * 6,
    scale: 0.75,
    rotate: (i % 7) * 6 - 18,
  }),
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 220,
      damping: 18,
      mass: 0.45,
      velocity: 8,
      bounce: 0.28,
      duration: 0.6,
      delay: i * 0.03,
    },
  }),
};

export default function SkillsBadgesStyle() {
  return (
    <section
      className="relative overflow-hidden py-16 px-6"
      style={{
        background: "linear-gradient(180deg, rgba(244,246,251,1) 0%, rgba(243,241,235,1) 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: "url('images/image.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center right",
          backgroundSize: "contain",
          filter: "grayscale(1) contrast(0.9)",
        }}
      />

      <div className="relative max-w-6xl mx-auto bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2 w-full text-gray-800">
          <span className="text-xs tracking-widest text-gray-500">SKILLS</span>
          <h2 className="text-3xl md:text-4xl mt-2 font-serif font-semibold">
            Technical <span className="text-[#0ea5a4]">skills.</span>
          </h2>
          <p className="mt-4 text-sm text-gray-600 max-w-md">
            Tools and technologies I use to build modern, responsive, and accessible user interfaces.
          </p>
        </div>

        <motion.div
          className="md:w-1/2 w-full flex flex-wrap justify-center gap-6"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
        >
          {skills.map(({ name, shape }, idx) => (
            <motion.div
              key={`${name}-${idx}`}
              className={`${shapeClasses[shape]} border border-gray-200 bg-white shadow-sm text-yellow-800 font-medium transform-gpu hover:shadow-2xl transition-all duration-300`}
              variants={item}
              custom={idx}
              whileHover={{ scale: 1.06, rotate: 2, transition: { type: "spring", stiffness: 300, damping: 14 } }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.span
                className="text-sm md:text-base"
                initial={{ scale: 0.96 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                {name}
              </motion.span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
