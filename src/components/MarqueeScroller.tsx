export type Logo = {
  src: string;
  alt: string;
  gradient: string;
};

const logos: Logo[] = [
  {
    src: 'https://svgl.app/library/procure.svg',
    alt: 'Procure logo',
    gradient: 'linear-gradient(135deg, rgba(59,130,246,0.20), rgba(147,197,253,0.08), rgba(255,255,255,0.4))'
  },
  {
    src: 'https://svgl.app/library/shopify.svg',
    alt: 'Shopify logo',
    gradient: 'linear-gradient(135deg, rgba(250,204,21,0.22), rgba(253,224,71,0.10), rgba(255,255,255,0.35))'
  },
  {
    src: 'https://svgl.app/library/blender.svg',
    alt: 'Blender logo',
    gradient: 'linear-gradient(135deg, rgba(96,165,250,0.22), rgba(191,219,254,0.14), rgba(255,255,255,0.35))'
  },
  {
    src: 'https://svgl.app/library/figma.svg',
    alt: 'Figma logo',
    gradient: 'linear-gradient(135deg, rgba(168,85,247,0.24), rgba(216,180,254,0.12), rgba(255,255,255,0.40))'
  },
  {
    src: 'https://svgl.app/library/spotify.svg',
    alt: 'Spotify logo',
    gradient: 'linear-gradient(135deg, rgba(244,63,94,0.24), rgba(251,113,133,0.12), rgba(255,255,255,0.38))'
  },
  {
    src: 'https://svgl.app/library/lottielab.svg',
    alt: 'Lottielab logo',
    gradient: 'linear-gradient(135deg, rgba(250,204,21,0.24), rgba(134,239,172,0.14), rgba(255,255,255,0.38))'
  },
  {
    src: 'https://svgl.app/library/google-cloud.svg',
    alt: 'Google Cloud logo',
    gradient: 'linear-gradient(135deg, rgba(125,211,252,0.24), rgba(224,242,254,0.14), rgba(255,255,255,0.38))'
  },
  {
    src: 'https://svgl.app/library/bing.svg',
    alt: 'Bing logo',
    gradient: 'linear-gradient(135deg, rgba(34,211,238,0.22), rgba(153,246,228,0.14), rgba(255,255,255,0.38))'
  }
];

const repeatedLogos = [...logos, ...logos];

const MarqueeScroller = () => {
  return (
    <div className="mt-10 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]" aria-label="Technology partner marquee">
      <div className="marquee-track flex w-max min-w-full items-center gap-5 py-2 will-change-transform hover:[animation-play-state:paused]">
        {repeatedLogos.map((logo, index) => (
          <div
            key={`${logo.alt}-${index}`}
            className="group relative h-24 w-40 shrink-0 flex items-center justify-center rounded-full bg-[#101010] border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.18)] hover:border-red-500/40 transition-all overflow-hidden"
          >
            <div
              className="absolute inset-0 scale-[1.5] opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100"
              style={{ background: logo.gradient }}
            />
            <img
              src={logo.src}
              alt={logo.alt}
              className="relative z-10 h-8 w-8 object-contain transition-all duration-300 ease-out group-hover:brightness-0 group-hover:invert"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeScroller;
