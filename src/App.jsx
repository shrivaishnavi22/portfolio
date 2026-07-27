import Ambience from './components/Ambience.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Achievements from './components/Achievements.jsx';
import Services from './components/Services.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import BackToTop from './components/BackToTop.jsx';
import useReveal from './hooks/useReveal.js';

export default function App() {
  // Activates scroll-reveal animations for every ".reveal" element on the page
  useReveal();

  return (
    <>
      <Ambience />
      <Header />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Achievements />
      <Services />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}
