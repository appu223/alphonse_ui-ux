import { educationData, experienceData, profileData, skillCategories } from '../data/profile';

const Resume = () => {
  const resumeAction = profileData.resumeUrl ? (
    <a
      href={profileData.resumeUrl}
      download
      className="inline-flex items-center gap-3 px-6 py-3 bg-red-600 text-white font-bold text-xs uppercase tracking-widest rounded hover:bg-red-700 transition-all duration-300 shadow-[0_0_20px_rgba(229,9,20,0.45)]"
    >
      Download Resume
      <span aria-hidden="true">↓</span>
    </a>
  ) : (
    <button
      type="button"
      disabled
      title="Add a resume PDF at profileData.resumeUrl to enable this button"
      className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 text-white/45 border border-white/10 font-bold text-xs uppercase tracking-widest rounded cursor-not-allowed"
    >
      Download Resume
      <span aria-hidden="true">↓</span>
    </button>
  );

  return (
    <section id="resume" className="relative w-full bg-[#050505] text-white py-28 px-6 md:px-12 overflow-hidden select-none">
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[linear-gradient(135deg,transparent_0%,#E50914_50%,transparent_100%)]" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 border border-red-600/40 text-[11px] font-mono uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
              <span className="text-red-500 font-bold">CAREER FILE</span>
              <span className="text-white/40">|</span>
              <span>EPISODE 05</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">
              MY <span className="text-red-600">RESUME.</span>
            </h2>
          </div>
          <div>{resumeAction}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 md:p-9 bg-[#141414]/90 border border-white/10 rounded-2xl">
            <h3 className="text-xs font-mono uppercase tracking-widest text-red-500 font-bold mb-6">Education</h3>
            <div className="space-y-6">
              {educationData.map((item) => (
                <div key={item.number} className="border-l border-red-600/50 pl-5">
                  <span className="text-xs font-mono text-white/35">{item.number}</span>
                  <h4 className="text-lg font-bold text-white mt-1">{item.degree}</h4>
                  <p className="text-sm text-white/55 mt-1">{item.institution}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-7 md:p-9 bg-[#141414]/90 border border-white/10 rounded-2xl">
            <h3 className="text-xs font-mono uppercase tracking-widest text-red-500 font-bold mb-6">Internships</h3>
            <div className="space-y-6">
              {experienceData.map((item) => (
                <div key={item.number} className="border-l border-red-600/50 pl-5">
                  <span className="text-xs font-mono text-white/35">{item.number}</span>
                  <h4 className="text-lg font-bold text-white mt-1">{item.company}</h4>
                  <p className="text-sm text-white/55 mt-1">{item.role}</p>
                  <p className="text-xs text-red-400 mt-2 uppercase tracking-wider">{item.focus}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 p-7 md:p-9 bg-[#141414]/90 border border-white/10 rounded-2xl">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
              <div className="max-w-sm">
                <h3 className="text-xs font-mono uppercase tracking-widest text-red-500 font-bold mb-4">Technical Areas</h3>
                <p className="text-white/65 text-sm leading-relaxed">Frontend development, UI/UX, creative development, graphic design, software development, and version control.</p>
              </div>
              <div className="flex flex-wrap gap-2 md:max-w-xl md:justify-end">
                {skillCategories.flatMap((category) => category.skills).filter((skill, index, skills) => skills.indexOf(skill) === index).map((skill) => (
                  <span key={skill} className="px-3 py-1.5 text-xs font-mono text-white/75 bg-white/5 border border-white/10 rounded transition-all duration-300 hover:text-white hover:bg-red-600/15 hover:border-red-500/70 hover:shadow-[0_0_18px_rgba(229,9,20,0.55)] active:text-white active:bg-red-600/20 active:border-red-500 active:shadow-[0_0_22px_rgba(229,9,20,0.7)]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
