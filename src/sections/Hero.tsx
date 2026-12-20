import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Download } from 'lucide-react';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { resolveAssetSrc } from '../data/defaultPortfolioContent';
import { openOrDownloadPdf } from '../lib/pdfUtils';

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { content } = usePortfolioContent();
  const { hero, cvUrl } = content.general;
  const activeCvSrc = content.cvFile?.dataUrl || cvUrl;
  const activeCvName = content.cvFile?.fileName || 'Cv Awa Diop.pdf';
  const portraitSrc = resolveAssetSrc(hero.profileImage);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 14,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={heroRef} id="hero" className="relative">
      <div className="relative ada-terracotta-hero overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-16 lg:pt-32 lg:pb-16">
        {/* Heavily blurred warm photographic wash */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {portraitSrc && (
            <img
              src={portraitSrc}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover scale-125 blur-[65px] opacity-40 saturate-150"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(120deg, rgba(25, 22, 20, 0.52) 0%, rgba(150, 61, 35, 0.28) 52%, rgba(25, 22, 20, 0.42) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              {hero.showBadge && hero.badgeText && (
                <div className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cream/15 backdrop-blur-md border border-brand-cream/25 text-brand-cream text-[11px] sm:text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#E89B7E] shrink-0" />
                  <span>{hero.badgeText}</span>
                </div>
              )}

              <h1 className="hero-stagger font-heading text-brand-cream text-[34px] sm:text-[52px] lg:text-[62px] font-semibold leading-[1.06] tracking-tight">
                {hero.firstName}{' '}
                <span className="text-brand-terracotta-soft font-medium">
                  {hero.lastName}
                </span>
              </h1>

              <p className="hero-stagger text-base sm:text-xl lg:text-2xl text-brand-cream/90 font-body font-normal leading-snug max-w-xl">
                {hero.role}
              </p>

              <p className="hero-stagger text-[13px] sm:text-base text-brand-cream/75 font-body leading-relaxed max-w-lg">
                {hero.intro}
              </p>

              <div className="hero-stagger flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <button
                  onClick={() => scrollTo('#projects')}
                  className="inline-flex items-center gap-2 sm:gap-3 pl-4 sm:pl-6 pr-1.5 sm:pr-2 py-1.5 sm:py-2 rounded-full bg-brand-terracotta-soft hover:bg-brand-cream text-brand-ink text-xs sm:text-sm font-medium transition-colors group"
                >
                  <span>{hero.primaryCtaLabel}</span>
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-brand-ink text-brand-cream flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                </button>

                {activeCvSrc && (
                  <button
                    type="button"
                    onClick={() => openOrDownloadPdf(activeCvSrc, activeCvName)}
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-brand-ink/80 hover:bg-brand-ink text-brand-cream border border-brand-cream/20 text-xs sm:text-sm font-medium transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>{hero.secondaryCtaLabel}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Clean Rounded Portrait */}
            <div className="hero-stagger lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[260px] sm:max-w-[350px]">
                <div className="rounded-[20px] sm:rounded-[24px] overflow-hidden border border-brand-cream/25 shadow-2xl aspect-[4/4.3] sm:aspect-[4/4.6] bg-brand-espresso/40">
                  {portraitSrc && (
                    <img
                      src={portraitSrc}
                      alt={`${hero.firstName} ${hero.lastName} — ${hero.role}`}
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
