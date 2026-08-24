import { profileData } from '../data/profile';

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-white py-16 px-6 md:px-12 border-t border-white/10 select-none relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        
        {/* Top Section: Brand & Quick Links */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-12 border-b border-white/10">
          <div className="space-y-2">
            <div className="text-2xl font-black text-red-600 tracking-tighter flex items-center gap-2 drop-shadow-[0_2px_15px_rgba(220,38,38,0.9)]">
              ALPHONSE<span className="w-1.5 h-1.5 rounded-full bg-white inline-block"></span>
            </div>
            <p className="text-xs font-mono text-white/50 tracking-widest uppercase">
              // CREATIVE DEVELOPER SERIES &bull; DESIGN TO DIGITAL
            </p>
          </div>

          {/* Quick Navigation Links */}
          <nav className="flex flex-wrap gap-6 md:gap-8 text-xs font-mono uppercase tracking-widest text-white/70">
            <a href="#home" className="hover:text-red-500 transition-colors">Home</a>
            <a href="#about" className="hover:text-red-500 transition-colors">About</a>
            <a href="#expertise" className="hover:text-red-500 transition-colors">Expertise</a>
            <a href="#skills" className="hover:text-red-500 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-red-500 transition-colors">Projects</a>
            <a href="#resume" className="hover:text-red-500 transition-colors">Resume</a>
            <a href="#contact" className="hover:text-red-500 transition-colors">Contact</a>
          </nav>
        </div>

        {/* Middle Section: Socials & External Profiles */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs font-mono text-white/60">
          <div className="flex items-center gap-6">
            {Object.entries(profileData.socialLinks).filter(([, url]) => url).map(([network, url]) => (
              <a
                key={network}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-500 transition-colors uppercase tracking-wider"
              >
                {network} //
              </a>
            ))}
          </div>

          <div className="text-white/40 tracking-widest uppercase">
            LOCATION: {profileData.location}
          </div>
        </div>

        <div className="flex flex-wrap gap-5 text-xs font-mono text-white/50 uppercase tracking-wider">
          <a href={`mailto:${profileData.email}`} className="hover:text-red-500 transition-colors">{profileData.email}</a>
          <a href={`tel:${profileData.phone.replace(/\s/g, '')}`} className="hover:text-red-500 transition-colors">{profileData.phone}</a>
          <a href={profileData.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors">WhatsApp //</a>
        </div>

        {/* Bottom Copyright & Cinematic Tagline */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-white/5 text-[11px] font-mono text-white/40 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} {profileData.name}. All Rights Reserved.</p>
          <p className="text-red-500/80">CREATING EXPERIENCES &bull; BUILT WITH REACT & GSAP</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;