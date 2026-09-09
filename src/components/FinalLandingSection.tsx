import { motion } from 'motion/react';
import { ChevronRight, Mail, MessageCircle, Send } from 'lucide-react';
import { profileData } from '../data/profile';
import MarqueeScroller from './MarqueeScroller';

const LinkedInIcon = (props: React.ComponentProps<'svg'>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M6.94 8.5A1.56 1.56 0 1 1 6.93 5.4a1.56 1.56 0 0 1 .01 3.1ZM5.5 9.77h2.9V18H5.5V9.77Zm5.1 0h2.8v1.12h.04c.39-.73 1.35-1.5 2.78-1.5 2.97 0 3.52 1.96 3.52 4.5V18h-2.9v-16.3c0-1.13-.02-2.58-1.57-2.58-1.58 0-1.82 1.23-1.82 2.5V18h-2.9V9.77Z" />
  </svg>
);

const InstagramIcon = (props: React.ComponentProps<'svg'>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const socialLinks = [
  { href: profileData.socialLinks.linkedin, label: 'LinkedIn', icon: LinkedInIcon },
  { href: profileData.whatsappUrl, label: 'WhatsApp', icon: MessageCircle },
  { href: profileData.socialLinks.instagram, label: 'Instagram', icon: InstagramIcon },
  { href: profileData.telegramUrl, label: 'Telegram', icon: Send },
  { href: `mailto:${profileData.email}`, label: 'Email', icon: Mail }
].filter((link) => Boolean(link.href));

const FinalLandingSection = () => {
  return (
    <section className="relative w-full bg-[#050505] px-4 pb-10 pt-6 md:px-8 md:pb-16 lg:px-10" aria-label="Final landing section">
      <div className="relative w-full max-w-[1400px] mx-auto rounded-[48px] bg-[#dfeaf4] border border-black/10 shadow-[0_40px_110px_rgba(0,0,0,0.12)] overflow-hidden h-[600px] flex flex-col">
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none opacity-100">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105 transition-transform duration-1000 opacity-20"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260505_101331_74f9b798-3f00-4e86-8a01-377aa16ffeaa.mp4"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex-1 px-8 md:px-16 pt-12 md:pt-16 flex flex-col items-start"
        >
          <div className="max-w-[670px]">
            <h1 className="font-display text-[42px] md:text-[56px] font-medium tracking-[-0.06em] text-black leading-[0.92]">
              <span className="block">Foundation of the</span>
              <span className="block text-[#f4b400]">new digital epoch</span>
            </h1>

            <p className="mt-6 max-w-[560px] font-sans text-[14px] md:text-[15px] text-black/70 leading-relaxed">
              Designing products, powering ecosystems and laying the foundation of a decentralized web for enterprises, builders and communities alike.
            </p>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#f4b400] text-black px-6 py-3 text-sm font-medium shadow-[0_14px_30px_rgba(244,180,0,0.35)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4b400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3efe9]"
            >
              Contact Us
            </motion.a>
          </div>
        </motion.div>

        <motion.nav
          aria-label="Social links"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-white/70 backdrop-blur-2xl px-2 py-2 rounded-full shadow-[0_12px_40px_rgba(0,0,0,0.12)] border border-black/10"
        >
          <div className="flex items-center justify-center w-9 h-9 bg-white border border-black/10 shadow-sm rounded-full text-[#f4b400] text-lg font-semibold">
            ✦
          </div>

          {socialLinks.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-black transition-all hover:border-[#f4b400] hover:text-[#f4b400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4b400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3efe9]"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}

          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-black px-5 py-2 rounded-full text-[12px] font-semibold text-[#f4b400] border border-black/10 shadow-sm transition-all hover:bg-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4b400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3efe9]"
          >
            Get in touch
            <ChevronRight className="h-3.5 w-3.5" />
          </a>
        </motion.nav>
      </div>

      <MarqueeScroller />
    </section>
  );
};

export default FinalLandingSection;
