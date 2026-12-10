import React from 'react';
import { Linkedin, Instagram, Github, ArrowUp } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/portfolioData';

const ItchIoIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 24,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M3.13 1.338C2.08 1.96.02 4.328 0 4.95v1.03c0 1.303 1.22 2.45 2.325 2.45c1.33 0 2.436-1.102 2.436-2.41c0 1.308 1.07 2.41 2.4 2.41c1.328 0 2.362-1.102 2.362-2.41c0 1.308 1.137 2.41 2.466 2.41h.024c1.33 0 2.466-1.102 2.466-2.41c0 1.308 1.034 2.41 2.363 2.41c1.33 0 2.4-1.102 2.4-2.41c0 1.308 1.106 2.41 2.435 2.41C22.78 8.43 24 7.282 24 5.98V4.95c-.02-.62-2.082-2.99-3.13-3.612c-3.253-.114-5.508-.134-8.87-.133c-3.362 0-7.945.053-8.87.133m6.376 6.477a2.7 2.7 0 0 1-.468.602c-.5.49-1.19.795-1.947.795a2.8 2.8 0 0 1-1.95-.795a2.6 2.6 0 0 1-.446-.59a2.8 2.8 0 0 1-.486.59a2.8 2.8 0 0 1-1.95.795a.8.8 0 0 1-.264-.052a40 40 0 0 0-.168 2.95v.005l-.006 1.167c.02 2.334-.23 7.564 1.03 8.85c1.952.454 5.545.662 9.15.663c3.605 0 7.198-.21 9.15-.664c1.26-1.284 1.01-6.514 1.03-8.848l-.006-1.167v-.004a40 40 0 0 0-.168-2.95a.9.9 0 0 1-.263.052a2.8 2.8 0 0 1-1.95-.795a2.7 2.7 0 0 1-.486-.59c-.127.22-.265.412-.447.59a2.8 2.8 0 0 1-1.95.794c-.76 0-1.446-.303-1.948-.793a2.7 2.7 0 0 1-.468-.602a2.7 2.7 0 0 1-.463.602a2.8 2.8 0 0 1-1.95.794h-.16a2.8 2.8 0 0 1-1.95-.793a2.7 2.7 0 0 1-.464-.602zm-2.004 2.59v.002c.795.002 1.5 0 2.373.953A20 20 0 0 1 12 11.253c.72 0 1.438.035 2.125.107c.873-.953 1.578-.95 2.372-.953c.376 0 1.876 0 2.92 2.934l1.123 4.028c.832 2.995-.266 3.068-1.636 3.07c-2.03-.075-3.156-1.55-3.156-3.025c-1.124.184-2.436.276-3.748.277c-1.312 0-2.624-.093-3.748-.277c0 1.475-1.125 2.95-3.156 3.026c-1.37-.004-2.468-.077-1.636-3.072l1.122-4.027c1.045-2.934 2.545-2.934 2.92-2.934zM12 12.714l-2.523 2.662h1.4v1.224h2.246v-1.224h1.4z" />
  </svg>
);

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { name: 'LINKEDIN', url: PROFILE_CONFIG.socials.linkedin, icon: Linkedin },
    { name: 'INSTAGRAM', url: PROFILE_CONFIG.socials.instagram, icon: Instagram },
    { name: 'GITHUB', url: PROFILE_CONFIG.socials.github, icon: Github },
    { name: 'ITCH.IO', url: PROFILE_CONFIG.socials.itchio, icon: ItchIoIcon },
  ];

  return (
    <footer className="bg-black border-t border-neutral-900 overflow-hidden select-none">
      {/* Giant Animated Social Marquee matching screenshot */}
      <div className="py-8 sm:py-10 bg-black border-b border-neutral-900 overflow-hidden group">
        <div className="animate-marquee-fast flex items-center whitespace-nowrap">
          {[...Array(4)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center space-x-10 sm:space-x-14 mr-10 sm:mr-14">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={`${loopIdx}-${social.name}`}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-display tracking-wider text-white hover:text-[#FF3E14] transition-colors"
                  >
                    <Icon size={48} className="inline-block" />
                    <span>{social.name}</span>
                    <span className="text-2xl sm:text-3xl text-[#FF3E14] ml-6 sm:ml-10">✦</span>
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar matching screenshot */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row items-center justify-between gap-6 text-xs font-mono-code text-neutral-400">
        {/* Copyright */}
        <div>
          <span>© 2026 {PROFILE_CONFIG.name} STUDIO</span>
        </div>

        {/* Direct Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <a
            href={PROFILE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-[#FF3E14] transition-colors uppercase"
          >
            <Github size={18} />
            <span>GITHUB</span>
          </a>

          <a
            href={PROFILE_CONFIG.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-[#FF3E14] transition-colors uppercase"
          >
            <Instagram size={18} />
            <span>INSTAGRAM</span>
          </a>

          <a
            href={PROFILE_CONFIG.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-[#FF3E14] transition-colors uppercase"
          >
            <Linkedin size={18} />
            <span>LINKEDIN</span>
          </a>

          <a
            href={PROFILE_CONFIG.socials.itchio}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-[#FF3E14] transition-colors uppercase"
          >
            <ItchIoIcon size={18} />
            <span>ITCH.IO</span>
          </a>
        </div>

        {/* Tagline & Back to top */}
        <div className="flex items-center gap-4">
          <span className="text-neutral-500">NO COOKIES · NO TRACKERS · JUST WORK</span>
          <button
            onClick={scrollToTop}
            className="p-2 border border-neutral-800 hover:border-[#FF3E14] hover:text-[#FF3E14] transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};
