import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import alphonseHeroImg from '../assets/Portfolio/alphonse-hero.png';
import { profileData } from '../data/profile';

const Hero = ({ blueAccent, onAccentChange }) => {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const spotlightRef = useRef(null);
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const contentRef = useRef(null);

  const developerRoles = [
    'CREATIVE DEVELOPER // DIGITAL EXPERIENCES',
    'UI/UX DESIGNER // HUMAN-CENTERED PRODUCTS',
    'FRONTEND DEVELOPER // INTERACTIVE INTERFACES',
    'CREATIVE TECHNOLOGIST // VISUAL STORYTELLING'
  ];

  const toolkit = [
    { name: 'React', icon: 'react' },
    { name: 'JavaScript', icon: 'javascript' },
    { name: 'HTML5', icon: 'html5' },
    { name: 'CSS3', icon: 'css3' },
    { name: 'Figma', icon: 'figma' },
    { name: 'Git', icon: 'git' },
    { name: 'Python', icon: 'python' },
    { name: 'Flutter', icon: 'flutter' }
  ];

  const brandMottos = [
    'Low-code solutions. Proper design. Built around every customer\'s needs.',
    'Design with purpose. Code with clarity. Deliver with confidence.',
    'Turning ideas into digital experiences people remember.'
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const content = contentRef.current;
    if (!section || !card || !content) return;

    // --- GSAP CINEMATIC ENTRANCE ANIMATION ---
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(
      section.querySelector('header'),
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 }
    )
    .fromTo(
      content.querySelectorAll('.hero-anim-item'),
      { y: 50, opacity: 0, filter: "blur(10px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.12 },
      "-=0.7"
    )
    .fromTo(
      card,
      { scale: 0.75, opacity: 0, rotationY: 35, rotationX: -15 },
      { scale: 1, opacity: 1, rotationY: 0, rotationX: 0, duration: 1.4, ease: "back.out(1.2)" },
      "-=0.9"
    );

    // --- MOUSE PHYSICS & SPOTLIGHT TRACKING ---
    gsap.set([cursorDotRef.current, cursorRingRef.current], {
      scale: 0.5,
      opacity: 0,
      transformOrigin: "50% 50%"
    });

    const xToDot = gsap.quickTo(cursorDotRef.current, "x", { duration: 0.05, ease: "power2.out" });
    const yToDot = gsap.quickTo(cursorDotRef.current, "y", { duration: 0.05, ease: "power2.out" });
    
    const xToRing = gsap.quickTo(cursorRingRef.current, "x", { duration: 0.15, ease: "power3.out" });
    const yToRing = gsap.quickTo(cursorRingRef.current, "y", { duration: 0.15, ease: "power3.out" });

    const xTilt = gsap.quickTo(card, "rotationY", { duration: 0.4, ease: "power3.out" });
    const yTilt = gsap.quickTo(card, "rotationX", { duration: 0.4, ease: "power3.out" });
    const glareX = gsap.quickTo(glareRef.current, "x", { duration: 0.3, ease: "power2.out" });
    const glareY = gsap.quickTo(glareRef.current, "y", { duration: 0.3, ease: "power2.out" });

    const handleMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const dotSize = 12;
      const ringSize = 48;

      // Update Spotlight position instantly via inline style
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      }

      // Update Custom Cursor coordinates
      xToDot(x - dotSize / 2);
      yToDot(y - dotSize / 2);
      xToRing(x - ringSize / 2);
      yToRing(y - ringSize / 2);

      // Card 3D Perspective Calculations
      const cardRect = card.getBoundingClientRect();
      const cardCenterX = cardRect.left + cardRect.width / 2 - rect.left;
      const cardCenterY = cardRect.top + cardRect.height / 2 - rect.top;

      const rotateX = -((y - cardCenterY) / (cardRect.height / 2)) * 16;
      const rotateY = ((x - cardCenterX) / (cardRect.width / 2)) * 16;

      xTilt(rotateY);
      yTilt(rotateX);

      // Holographic Glare mapping
      glareX((x - cardRect.left) - cardRect.width / 2);
      glareY((y - cardRect.top) - cardRect.height / 2);
    };

    const handleMouseEnter = () => {
      gsap.to([cursorDotRef.current, cursorRingRef.current], {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      });
      if (spotlightRef.current) gsap.to(spotlightRef.current, { opacity: 1, duration: 0.3 });
    };

    const handleMouseLeave = () => {
      gsap.to([cursorDotRef.current, cursorRingRef.current], {
        opacity: 0,
        scale: 0.5,
        duration: 0.3,
        ease: "power2.inOut"
      });
      if (spotlightRef.current) gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3 });
      xTilt(0);
      yTilt(0);
    };

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseenter", handleMouseEnter);
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseenter", handleMouseEnter);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className={`relative w-full min-h-screen h-auto bg-[#050505] overflow-x-hidden overflow-y-visible flex flex-col justify-between select-none cursor-none ${blueAccent ? 'hero-blue-accent' : ''}`}
    >
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 35s linear infinite;
        }
        .hero-blue-accent .bg-red-600 { background-color: rgb(37 99 235); }
        .hero-blue-accent .bg-red-500\/10 { background-color: rgb(37 99 235 / 0.1); }
        .hero-blue-accent .text-red-600, .hero-blue-accent .text-red-500, .hero-blue-accent .text-red-400 { color: rgb(96 165 250); }
        .hero-blue-accent .border-red-600\/40, .hero-blue-accent .border-red-600\/20, .hero-blue-accent .border-red-500\/30 { border-color: rgb(59 130 246 / 0.4); }
        .hero-blue-accent .from-red-500 { --tw-gradient-from: rgb(59 130 246) var(--tw-gradient-from-position); }
        .hero-blue-accent .via-rose-600 { --tw-gradient-via: rgb(37 99 235) var(--tw-gradient-via-position); }
        .hero-blue-accent .to-red-700 { --tw-gradient-to: rgb(29 78 216) var(--tw-gradient-to-position); }
        .hero-blue-accent .from-red-600 { --tw-gradient-from: rgb(37 99 235) var(--tw-gradient-from-position); }
        .hero-blue-accent .bg-clip-text {
          background-image: linear-gradient(to right, rgb(96 165 250), rgb(59 130 246), rgb(29 78 216)) !important;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-blue-accent .text-red-500\/80 { color: rgb(147 197 253 / 0.8); }
        @keyframes motto-cycle {
          0%, 24% { opacity: 1; transform: translateY(0); }
          30%, 100% { opacity: 0; transform: translateY(8px); }
        }
        .hero-motto {
          animation: motto-cycle 12s ease-in-out infinite;
          opacity: 0;
        }
        .hero-motto:first-child { opacity: 1; }
        .hero-motto:nth-child(2) { animation-delay: 4s; }
        .hero-motto:nth-child(3) { animation-delay: 8s; }
      `}</style>

      {/* 1. Cinematic Background Gradient & Marquee */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/90 to-[#050505] z-0">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-10">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...developerRoles, ...developerRoles].map((role, idx) => (
              <span key={idx} className="text-[14vw] font-black text-red-600 mx-8 uppercase tracking-tighter">
                {role} &bull;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Direct Mouse Tracking Spotlight Beam (Glows wherever you move) */}
      <div
        ref={spotlightRef}
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-10 opacity-0 blur-[90px] transition-opacity duration-300"
        style={{
          background: blueAccent
            ? 'radial-gradient(circle, rgba(37,99,235,0.35) 0%, rgba(37,99,235,0.1) 40%, transparent 70%)'
            : 'radial-gradient(circle, rgba(229,9,20,0.35) 0%, rgba(229,9,20,0.1) 40%, transparent 70%)'
        }}
      ></div>

      {/* 3. Main Content Layer */}
      <div ref={contentRef} className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 min-h-screen h-auto flex flex-col justify-between gap-10 pt-24 pb-12">
        
        {/* Top Netflix Cinematic Badge */}
        <div className="hero-anim-item flex flex-wrap items-center justify-between gap-3 w-full">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded bg-black/80 backdrop-blur-2xl border border-red-600/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
            <span className="text-red-500 font-bold tracking-wider">CREATIVE DEVELOPER SERIES</span>
            <span className="text-white/40">|</span>
            <span className="text-white/80">DESIGN TO DIGITAL</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-white/50 tracking-wider">
            <span className="px-2 py-0.5 border border-white/20 rounded bg-black/40">FULL-STACK 4K</span>
            <span className="px-2 py-0.5 border border-white/20 rounded bg-black/40">AI / ML CERTIFIED</span>
          </div>
        </div>

        {/* Main Center Cinematic Stage Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8 py-4 lg:my-auto">
          
          {/* Left Side: Developer Story & Description */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-4 md:space-y-5 text-left">
            
            <div className="hero-anim-item flex flex-wrap items-center gap-3">
                  <span className="px-2.5 py-0.5 bg-red-600 text-white font-black text-xs rounded tracking-widest shadow-[0_0_20px_rgba(229,9,20,0.8)] animate-pulse">AVAILABLE TO CREATE</span>
                  <span className="text-white/80 text-[10px] md:text-xs font-mono tracking-widest uppercase max-w-full">{profileData.identity}</span>
            </div>

            <h1 className="hero-anim-item text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white leading-[0.92] drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]">
              {profileData.shortName} <br />
              <span className="block max-w-[12ch] text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-600 to-red-700 drop-shadow-[0_0_35px_rgba(220,38,38,0.5)]">
                {profileData.headline}
              </span>
            </h1>

            <div className="hero-anim-item flex flex-wrap items-center gap-3 text-xs font-mono text-red-400 font-bold">
              <span className="px-2 py-0.5 bg-red-500/10 border border-red-500/30 rounded text-red-500">{profileData.location}</span>
              <span className="text-white/40">•</span>
              <span>MCA • BCA</span>
              <span className="text-white/40">•</span>
              <span className="text-white/70">Frontend • UI/UX • Creative Development</span>
            </div>

            <p className="hero-anim-item text-sm md:text-base text-white/80 font-light leading-relaxed max-w-md drop-shadow">
              {profileData.positioning}
            </p>

            {/* Action Button Set */}
            <div className="hero-anim-item flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="px-8 py-3.5 bg-white text-black font-bold text-xs uppercase tracking-widest rounded hover:bg-red-600 hover:text-white transition-all duration-300 shadow-[0_10px_35px_rgba(255,255,255,0.3)] flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 bg-neutral-900/80 text-white border border-white/20 font-bold text-xs uppercase tracking-widest rounded hover:bg-neutral-800 transition-all duration-300 shadow-xl backdrop-blur-md flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                Contact Me
              </a>
            </div>
          </div>

          {/* Center: Interactive 3D Holographic Tilt Developer Poster Frame */}
          <div className="lg:col-span-4 flex justify-center perspective-[1200px]">
            <div 
              ref={cardRef}
              className="relative group transform-gpu transition-transform duration-100 ease-out will-change-transform"
            >
              {/* Cinematic Red Neon Back Glow */}
              <div className="absolute -inset-3 bg-gradient-to-r from-red-600/70 via-rose-600/40 to-purple-600/20 rounded-3xl blur-3xl opacity-90 group-hover:opacity-100 animate-pulse duration-1000"></div>
              
              {/* Poster Card with Glossy Sheen */}
              <div className="relative w-[280px] md:w-[320px] p-3.5 bg-[#141414]/90 backdrop-blur-2xl rounded-2xl border border-red-600/40 shadow-[0_40px_80px_rgba(0,0,0,0.95)] overflow-hidden">
                
                {/* Dynamic Specular Glare Layer */}
                <div 
                  ref={glareRef}
                  className="absolute inset-[-50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none transform-gpu z-40"
                ></div>

                {/* Netflix Series Tag */}
                <div className="absolute top-6 left-6 z-30 px-3 py-1 bg-red-600 text-white font-mono text-[10px] font-bold tracking-widest rounded shadow-xl">
                  FEATURED DEV
                </div>

                <img
                  src={alphonseHeroImg}
                  alt="Alphonse Niccori A"
                  className="w-full aspect-[4/5] object-cover object-[42%_center] rounded-xl filter contrast-125 brightness-105 group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Right Side: Technical Specs & Stack */}
          <div className="hero-anim-item lg:col-span-3 flex flex-col items-start lg:items-end space-y-4 text-left lg:text-right">
            <div className="relative w-full max-w-xs min-h-[74px] border-l-2 border-red-600/70 pl-4 pr-2 text-left lg:-translate-y-[13.6rem]">
              {brandMottos.map((motto) => (
                <p key={motto} className="hero-motto absolute inset-y-0 left-4 right-2 flex items-center text-xs italic text-white/75 leading-relaxed">
                  “{motto}”
                </p>
              ))}
            </div>
            <div className="p-5 bg-black/80 backdrop-blur-2xl border border-white/15 rounded-xl shadow-2xl max-w-xs">
              <h3 className="text-xs font-mono uppercase tracking-widest text-red-500 font-bold mb-2">Design, Code & Delivery</h3>
              <p className="text-xs text-white/80 leading-relaxed font-light">
                {profileData.location}. Focused on frontend development, UI/UX design, graphic design, and creative technology.
              </p>
            </div>
            <div className="w-full max-w-xs p-4 bg-black/65 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[10px] font-mono uppercase tracking-widest text-red-500 font-bold">Current Toolkit</h3>
                <span className="text-[10px] font-mono text-white/35">08 TOOLS</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {toolkit.map((tool) => (
                  <div key={tool.name} className="flex flex-col items-center gap-1.5 p-2 rounded border border-white/10 bg-white/[0.03] hover:border-red-500/60 hover:bg-red-600/10 transition-all duration-300" title={tool.name}>
                    <img
                      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tool.icon}/${tool.icon}-original.svg`}
                      alt={`${tool.name} icon`}
                      loading="lazy"
                      className="w-6 h-6 object-contain"
                    />
                    <span className="text-[8px] font-mono text-white/60 uppercase tracking-tight">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Cinematic Ticker */}
        <div className="hero-anim-item flex items-center justify-between text-xs font-mono text-white/50 tracking-widest uppercase">
          <span>DESIGNED FOR PEOPLE // BUILT WITH PURPOSE</span>
          <span>[ PORTFOLIO RELEASE v2.6 ]</span>
        </div>
      </div>

      {/* 4. Ultra Pro Max Custom Precision Cursor Suite */}
      <div
        ref={cursorDotRef}
        className="absolute top-0 left-0 z-50 pointer-events-none w-3 h-3 bg-red-600 rounded-full shadow-[0_0_15px_#E50914]"
      ></div>

      <div
        ref={cursorRingRef}
        className="absolute top-0 left-0 z-50 pointer-events-none w-12 h-12 border border-red-600/60 rounded-full flex items-center justify-center backdrop-blur-[1px]"
      ></div>

      {/* --- NETFLIX-THEMED DEVELOPER NAVBAR --- */}
      <header className="absolute top-0 left-0 z-50 w-full max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between pointer-events-auto">
        <div className="text-2xl font-black text-red-600 tracking-tighter flex items-center gap-2 drop-shadow-[0_2px_15px_rgba(229,9,20,0.9)]">
              ALPHONSE<span className="w-1.5 h-1.5 rounded-full bg-white inline-block"></span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-white/80">
          <a href="#home" className="hover:text-red-500 transition-colors">Home</a>
          <a href="#about" className="hover:text-red-500 transition-colors">About</a>
          <a href="#expertise" className="hover:text-red-500 transition-colors">Expertise</a>
          <a href="#skills" className="hover:text-red-500 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-red-500 transition-colors">Projects</a>
          <a href="#resume" className="hover:text-red-500 transition-colors">Resume</a>
          <a href="#contact" className="hover:text-red-500 transition-colors">Contact</a>
        </nav>
        <a
          href="#contact"
          className="px-5 py-2 rounded bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(229,9,20,0.6)] hover:scale-105 active:scale-95"
        >
          Let's Talk
        </a>
        <button
          type="button"
          aria-label={`Switch to ${blueAccent ? 'red' : 'blue'} accent theme`}
          title={`Switch to ${blueAccent ? 'red' : 'blue'} accent theme`}
          onClick={onAccentChange}
          className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 hover:scale-110 ${blueAccent ? 'border-blue-400 bg-blue-500/20' : 'border-red-500/60 bg-red-600/15'}`}
        >
          <span className={`w-3 h-3 rounded-full ${blueAccent ? 'bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.9)]' : 'bg-red-500 shadow-[0_0_12px_rgba(229,9,20,0.9)]'}`} />
        </button>
      </header>
    </section>
  );
};

export default Hero;