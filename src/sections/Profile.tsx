import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Linkedin, Mail } from 'lucide-react';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { resolveAssetSrc } from '../data/defaultPortfolioContent';

gsap.registerPlugin(ScrollTrigger);

const Profile = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const { content } = usePortfolioContent();
  const { profile, contact } = content.general;
  const awardPhotoSrc = resolveAssetSrc(profile.awardImage);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.stat-bar-card', {
        y: 14,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-8 sm:py-14 bg-brand-cream border-b border-brand-border"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-5 sm:space-y-6">
        {/* 4 Stat Cards — crisp 2x2 grid on mobile, 4-col on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {profile.stats.map((stat, idx) => (
            <div
              key={`${stat.label}-${idx}`}
              className="stat-bar-card relative ada-warm-card p-4 pl-5 sm:p-5 sm:pl-6 overflow-hidden flex flex-col justify-between gap-2"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-1"
                style={{ backgroundColor: stat.barColor }}
              />
              <p className="font-heading text-2xl sm:text-4xl font-semibold text-brand-ink leading-none">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-brand-stone leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Editorial Bio Split Card — Left Narrative · Right Com'For Change 2026 Trophy Photo */}
        <div className="ada-warm-card p-5 sm:p-8 lg:p-10">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left Column: Text + Direct Links */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-brand-ink leading-snug">
                {profile.title}
              </h2>

              <div className="text-brand-stone text-sm sm:text-[15px] leading-relaxed space-y-3">
                <p className="text-brand-ink/90 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                  {profile.leadParagraph}
                </p>
                {isExpanded && profile.expandedParagraph && (
                  <p className="whitespace-pre-line">{profile.expandedParagraph}</p>
                )}
                {profile.expandedParagraph && (
                  <div>
                    <button
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="text-brand-terracotta font-medium text-sm hover:underline underline-offset-4"
                    >
                      {isExpanded ? 'Voir moins' : 'Voir plus...'}
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {contact.linkedinUrl && (
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-sand text-brand-ink text-xs font-medium border border-brand-border hover:border-brand-terracotta hover:text-brand-terracotta transition-colors no-underline"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-sand text-brand-ink text-xs font-medium border border-brand-border hover:border-brand-terracotta hover:text-brand-terracotta transition-colors no-underline"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{contact.email}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Trophy Photo with subtle bottom award caption */}
            {awardPhotoSrc && (
              <div className="lg:col-span-5">
                <div className="relative rounded-[16px] overflow-hidden border border-brand-border bg-brand-sand aspect-[4/4.3] sm:aspect-[4/4.2] lg:aspect-[4/4.4] max-w-[360px] lg:max-w-none mx-auto">
                  <img
                    src={awardPhotoSrc}
                    alt={profile.awardCaption || 'Ndeye Awa Diop — Lauréate Com’For Change 2026'}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />

                  {profile.awardCaption && (
                    <>
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(transparent 0%, rgba(25, 22, 20, 0.72) 100%)',
                        }}
                      />
                      <div className="absolute inset-x-3 bottom-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-ink/70 backdrop-blur-md border border-white/15 text-brand-cream text-[11px] leading-snug">
                          <Award className="w-3.5 h-3.5 text-[#F4D08A] shrink-0" />
                          <span>{profile.awardCaption}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
