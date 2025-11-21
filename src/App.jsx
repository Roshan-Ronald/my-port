import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import ProfileHero from "./components/ProfileHero";
import Contact from "./components/Contact";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import About from "./components/About";
import ProjectsSection from "./components/ProjectsSection";
import Footer from "./components/Footer";
import ResumePage from "./components/ResumePage";

function Home() {
  return (
    <div className="bg-[#171B22] font-sans min-h-screen text-white">
      <Nav />

      <section id="hero">
        <ProfileHero />
      </section>

      <section id="skills">
        <SkillsSection />
      </section>

      <section id="about-me">
        <About />
      </section>

      <section id="portfolio">
        <ProjectsSection />
      </section>

      <section id="experience">
        <ExperienceSection />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resume" element={<ResumePage />} />
      </Routes>
    </BrowserRouter>
  );
}
