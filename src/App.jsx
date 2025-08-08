import React from 'react';
import Nav from './components/Nav';
import ProfileHero from './components/ProfileHero';
import Contact from './components/Contact';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import About from './components/About';
import ProjectsSection from './components/ProjectsSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className='bg-[#171B22]  font-sans'>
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

export default App;
