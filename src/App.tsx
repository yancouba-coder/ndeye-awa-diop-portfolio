import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { usePortfolioContent } from './context/PortfolioContentContext';
import { openOrDownloadPdf } from './lib/pdfUtils';

import Hero from './sections/Hero';
import Profile from './sections/Profile';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Formation from './sections/Formation';
import Projects from './sections/Projects';
import LivreBlanc, { LivreBlancModal } from './sections/LivreBlanc';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import LivreBlancBanner from './components/LivreBlancBanner';

const navItems = [
  { label: 'Profil', href: '#profile' },
  { label: 'Projets', href: '#projects' },
  { label: 'Expériences', href: '#experience' },
  { label: 'Formations', href: '#formation' },
];

interface AppProps {
  scrollToLivreBlanc?: boolean;
}

function App({ scrollToLivreBlanc = false }: AppProps) {
  const { content } = usePortfolioContent();
  const { general, cvFile } = content;
  const activeCvSrc = cvFile?.dataUrl || general.cvUrl;
  const activeCvName = cvFile?.fileName || 'Cv Awa Diop.pdf';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('profile');
  const [isLivreBlancOpen, setIsLivreBlancOpen] = useState(false);

  useEffect(() => {
    if (scrollToLivreBlanc) {
      setTimeout(() => {
        document.getElementById('livreblanc')?.scrollIntoView({ behavior: 'smooth' });
      }, 400);
    } else if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto' });
      }, 200);
    }
  }, [scrollToLivreBlanc]);

  useEffect(() => {
    const sections = [
      'hero',
      'profile',
      'projects',
      'experience',
      'skills',
      'formation',
      'livreblanc',
      'testimonials',
      'contact',
    ];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-brand-cream text-brand-ink">
      {/* Ada Top Announcement Bar — Deep Espresso (#191614) + Terracotta Pill */}
      {general.showAnnouncementBar && (
        <div className="w-full bg-brand-ink text-brand-cream">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8 min-h-[40px] py-1.5 sm:py-2 flex items-center justify-between gap-2.5">
            <p className="text-[11px] sm:text-[13px] text-brand-cream/85 flex items-center gap-1.5 sm:gap-2 truncate">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-brand-terracotta shrink-0" />
              <span className="truncate">{general.announcementText}</span>
            </p>
            {activeCvSrc && (
              <button
                type="button"
                onClick={() => openOrDownloadPdf(activeCvSrc, activeCvName)}
                className="inline-flex items-center gap-1 px-3 sm:px-4 py-1 rounded-full bg-brand-terracotta hover:bg-brand-terracotta-dark text-brand-cream text-[11px] sm:text-xs font-medium border border-white/15 transition-colors shrink-0"
              >
                <span className="sm:hidden">CV</span>
                <span className="hidden sm:inline">{general.cvLabel}</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Ada Floating Rounded-Pill Sticky Navigation Bar */}
      <div className="sticky top-2.5 sm:top-3 z-[100] pt-2.5 sm:pt-3 px-3 sm:px-6 pointer-events-none">
        <header className="pointer-events-auto max-w-[1200px] mx-auto rounded-full bg-brand-paper/95 backdrop-blur-md border border-brand-ink/12 shadow-editorial px-3.5 sm:px-5 py-1.5 sm:py-2">
          <div className="flex items-center justify-between gap-4">
            {/* Wordmark */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              className="font-heading text-lg sm:text-xl font-semibold text-brand-ink hover:text-brand-terracotta transition-colors no-underline pl-1 shrink-0"
            >
              {general.brandWordmark}
              <span className="text-brand-terracotta">.</span>
            </a>

            {/* Desktop Links */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Navigation principale">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className={`px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors no-underline ${
                      isActive
                        ? 'bg-brand-terracotta-soft text-brand-ink'
                        : 'text-brand-stone hover:text-brand-ink hover:bg-brand-sand/70'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Ada Signature Pill CTA with embedded dark circular arrow */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-brand-terracotta-soft hover:bg-brand-terracotta text-brand-ink hover:text-brand-cream text-[13px] font-medium transition-colors no-underline group"
              >
                <span>Me contacter</span>
                <span className="w-7 h-7 rounded-full bg-brand-ink text-brand-cream flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden w-9 h-9 rounded-full border border-brand-ink/15 bg-brand-cream flex items-center justify-center text-brand-ink"
                aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Dropdown Panel */}
        {isMobileMenuOpen && (
          <div className="pointer-events-auto lg:hidden max-w-[1200px] mx-auto mt-2 rounded-[16px] bg-brand-paper border border-brand-ink/12 shadow-editorial p-4">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className={`px-4 py-2.5 rounded-[8px] text-sm font-medium no-underline ${
                      isActive
                        ? 'bg-brand-terracotta-soft text-brand-ink'
                        : 'text-brand-stone hover:bg-brand-sand'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="btn-primary text-center mt-2 no-underline"
              >
                Me contacter
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Main Content — Profil → Projets → Expériences → Compétences → Formations → Livre Blanc → Avis → Contact */}
      <main className="relative -mt-[76px]">
        <Hero />
        <div id="profile" className="scroll-mt-20">
          <Profile />
        </div>
        <div id="projects" className="scroll-mt-20">
          <Projects />
        </div>
        <div id="experience" className="scroll-mt-20">
          <Experience />
        </div>
        <div id="skills" className="scroll-mt-20">
          <Skills />
        </div>
        <div id="formation" className="scroll-mt-20">
          <Formation />
        </div>
        <div id="livreblanc" className="scroll-mt-20">
          <LivreBlanc onOpenModal={() => setIsLivreBlancOpen(true)} />
        </div>
        <div id="testimonials" className="scroll-mt-20">
          <Testimonials />
        </div>
        <div id="contact" className="scroll-mt-20">
          <Contact />
        </div>
      </main>

      <LivreBlancBanner onOpenModal={() => setIsLivreBlancOpen(true)} />
      <LivreBlancModal
        isOpen={isLivreBlancOpen}
        onClose={() => setIsLivreBlancOpen(false)}
      />
    </div>
  );
}

export default App;
