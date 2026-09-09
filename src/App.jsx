import { useState } from 'react';
import NetflixPreloader from './components/NetflixPreloader';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FinalLandingSection from './components/FinalLandingSection';

function App() {
  const [loading, setLoading] = useState(true);
  const [blueAccent, setBlueAccent] = useState(false);

  return (
    <main className={`bg-[#050505] min-h-screen text-white relative cursor-none selection:bg-red-600 selection:text-white ${blueAccent ? 'theme-blue' : ''}`}>
      {/* Cinematic Preloader */}
      {loading && <NetflixPreloader onComplete={() => setLoading(false)} />}

      {/* Global Mouse Hover Effects & Spotlight across ALL sections */}
      <CustomCursor />

      {/* Portfolio Sections */}
      <Hero blueAccent={blueAccent} onAccentChange={() => setBlueAccent((current) => !current)} />
      <About />
      <Expertise />
      <Skills />
      <Projects />
      <Resume />
      <Contact />
      <Footer />
      <FinalLandingSection />
    </main>
  );
}

export default App;